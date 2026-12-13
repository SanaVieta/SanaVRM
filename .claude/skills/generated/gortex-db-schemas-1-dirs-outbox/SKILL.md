---
name: gortex-db-schemas-1-dirs-outbox
description: "Work in the db/schemas +1 dirs · Outbox area — 14 symbols across 2 files (84% cohesion)"
---

# db/schemas +1 dirs · Outbox

14 symbols | 2 files | 84% cohesion

## When to Use

Use this skill when working on files in:

- `src/lib/db/schemas/outbox.schema.ts`
- `src/lib/services/outbox.services.ts`

## Key Files

| File                                  | Symbols                                                            |
| ------------------------------------- | ------------------------------------------------------------------ |
| `src/lib/db/schemas/outbox.schema.ts` | shopifyId, idempotencyKey, OutboxEntityName, entityId, Outbox, ... |
| `src/lib/services/outbox.services.ts` | CreateOutboxInput, UpdateOutboxInput                               |

## How to Explore

```
analyze(operation:"communities", id:"community-14")
explore(operation:"context", task:"understand db/schemas +1 dirs · Outbox", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
