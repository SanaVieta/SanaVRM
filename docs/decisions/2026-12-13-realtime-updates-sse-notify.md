# Decision: Realtime CRM updates via Postgres `LISTEN/NOTIFY` and an SSE signal endpoint

**Status:** proposed **Date:** 2026-12-13

## Context

CRM screens (customers, leads, orders, inventory, notes) show data loaded when
the page renders. When another user or an inbound Shopify sync changes a row,
an open screen stays stale until a manual refresh.

We want open screens to update without a reload. The app is a Next.js App
Router server (`output: "standalone"`, see `next.config.ts`) that runs as a
long-lived Node process, shipped in Docker (`Dockerfile`, `docker-compose.yaml`).
Data access goes through TypeORM over the `pg` driver (`src/lib/db/data-source.ts`,
`src/lib/db/getDB.ts`), and the hosted database is Supabase
(`POSTGRES_HOST` containing `supabase.co` enables SSL).

The idea is a signal, not a data stream: the server tells the browser "something
changed", and the browser re-queries the database for the data it shows. The
server never pushes row payloads, so the existing services and RLS-free query
path stay the single read path.

## Decision

Use a three-part pipeline:

1. **Database trigger → `pg_notify`.** A migration adds one generic trigger
   function, `notify_row_change()`, attached `AFTER INSERT OR UPDATE OR DELETE`
   `FOR EACH ROW` to every table the CRM reads. It calls
   `pg_notify('crm_changes', json_build_object('table', TG_TABLE_NAME, 'id', <id>, 'op', TG_OP)::text)`.
   The payload is a small pointer only (table, id, op), far below the 8000-byte
   `NOTIFY` limit.
2. **One `LISTEN` connection per Node process.** A server module
   (`src/lib/realtime/change-listener.ts`) opens a dedicated `pg` `Client`,
   runs `LISTEN crm_changes`, and fans each notification out to an in-process
   subscriber set. It reconnects with backoff if the connection drops and
   re-runs `LISTEN`. It is created lazily from a Node-runtime route, never at
   import time in edge code.
3. **SSE endpoint `GET /api/changes`** (Route Handler, `runtime = "nodejs"`,
   `dynamic = "force-dynamic"`). It returns `text/event-stream`, subscribes the
   response to the listener, and writes `event: change` with the notification
   JSON. It sends a comment heartbeat (`: ping`) about every 25 seconds so
   proxies keep the stream open, and unsubscribes on `request.signal` abort.
   Response headers include `Cache-Control: no-cache, no-transform` and
   `X-Accel-Buffering: no`.

**Client:** a small client component (`"use client"`, kept isolated per
`AGENTS.md`) opens `new EventSource("/api/changes")` once per signed-in shell.
On `change`, it calls `router.refresh()` so the server components of the current
route re-run their queries. Refreshes are coalesced with a short trailing
debounce (about 300 ms) so a burst of writes causes one refetch.
On `open` after a reconnect, it also calls `router.refresh()`. This covers
events missed while disconnected, because `NOTIFY` is not persisted.
`EventSource` reconnects on its own.

Writes made by this app already go through services, so no extra call is needed
on write paths. Writes that come from outside the app (Shopify inbound sync,
SQL edits) are covered by the trigger.

## Alternatives considered

| Alternative                                                                                | Why not chosen                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Client polling** (SWR `refreshInterval` or `setInterval` refetch)                        | Simplest and needs no infrastructure. Costs a query per open client per interval, and latency equals the interval. Kept as the fallback if `LISTEN` is not available in a deployment (see Consequences).                                                                                          |
| **Supabase Realtime `postgres_changes`** (client websocket via `supabase-js`)              | Managed and needs no server listener. Adds a browser dependency and a second data channel. Its auth and RLS rules differ from the TypeORM path this app uses, so access control would be enforced in two places. Could be revisited if the project adopts `supabase-js` for reads.                 |
| **Push full row payloads** in the SSE stream                                               | Duplicates the read logic in the event path, risks sending data the viewer should not see, and can exceed the `NOTIFY` payload limit. The signal-only design avoids all three.                                                                                                                      |
| **Reuse the `outbox` table** as the change feed and stream new rows                        | `outbox` exists for Shopify-bound writes only (pending/sent/failed, consumed by `pg_cron`). Mixing "send to Shopify" with "tell the UI" would couple two lifecycles and would fire for only the entities that enqueue an outbox row. A separate notify path keeps both simple.                       |
| **Persisted events table** + cursor replay (`Last-Event-ID`)                               | Gives exact replay after disconnect. Adds a table that needs RLS (`lockPublicTableFromPostgrest`), a retention job, and cleanup. Not needed when the client refetches on reconnect, which already yields the current state. Revisit if clients need a per-event audit feed.                        |
| **Logical replication / WAL consumer** (Debezium-style)                                    | Correct and complete, but needs a replication slot, extra infrastructure, and operational care that is out of proportion for this CRM's scale.                                                                                                                                                    |

## Consequences / impact

- **Migration:** one new migration under `src/lib/db/migrations/` creates
  `notify_row_change()` and its per-table triggers. Triggers are not tables, so
  `lockPublicTableFromPostgrest` does not apply to them. Adding a new CRM table
  later must include its trigger in the same migration. `db:migration:generate`
  does not add it; add it by hand (same rule as RLS in
  `docs/decisions/2026-11-14-public-schema-rls-migrations.md`).
- **Connection budget:** each Node process holds one extra long-lived Postgres
  connection for `LISTEN`. It is separate from the TypeORM pool.
- **Connection string:** `LISTEN` does not work through Supabase's transaction
  pooler (port 6543). The listener must use the direct connection or session
  pooler (port 5432). Document this in the README next to the env vars.
- **Deployment:** requires a long-lived Node runtime. It works in the Docker
  standalone build. It does not work on serverless or edge hosts that end
  requests early, where polling is the fallback.
- **Multi-instance:** each instance listens and fans out to its own clients. Each
  browser connects to one instance, so every instance receives every
  notification. No shared broker is needed.
- **Auth:** `GET /api/changes` must check the signed-in user before subscribing.
  The stream reveals only that something changed, not the data. Still, an
  unauthenticated stream should not be available. Depends on
  `docs/decisions/2026-11-11-user-authentication.md`.
- **Load:** a burst of writes produces many notifications. The client coalesces
  them into one refresh. The server does no per-event DB work.
- **Proxies:** nginx-style buffering must be off for this route (header above).
  Verify on the deployed host.
- **Tests:** unit-test the fan-out and reconnect logic in `tests/` and the route
  headers and heartbeat with `curl -N`. UI behavior (an open list updates after a
  write from another session) needs a Playwright check with two browser contexts.

## Open questions

- Which tables get triggers at first: customers, leads, orders, order items,
  inventory levels, products, notes? (Trigger every table that a CRM page reads.)
- Should the client refresh only the affected route or always `router.refresh()`
  the whole shell? Start with the shell; narrow later if refetches are costly.
- Is the production database reached on a direct or session-pooler connection
  today? If only the transaction pooler is available, this decision falls back to
  polling until it changes.
- Acceptable staleness if the listener is down: relies on the reconnect refresh
  plus a polling fallback at a longer interval (for example 60 s). Confirm.
- Does the project want a `/api/changes` heartbeat-only mode behind a feature
  flag for rollout? Not planned unless requested.
