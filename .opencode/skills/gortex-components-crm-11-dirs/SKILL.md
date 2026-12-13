---
name: gortex-components-crm-11-dirs
description: "Work in the components/crm +11 dirs area — 65 symbols across 15 files (90% cohesion)"
---

# components/crm +11 dirs

65 symbols | 15 files | 90% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/app/api/customer/route.ts`
- `src/app/api/inventory/route.ts`
- `src/app/api/lead/import/route.ts`
- `src/app/api/lead/route.ts`
- `src/app/api/order/route.ts`
- `src/app/api/outbox/route.ts`
- `src/app/api/product/route.ts`
- `src/components/crm/lead-detail.tsx`
- `src/components/crm/lead-dialogs.tsx`
- `src/lib/api-utils.ts`
- `src/lib/crm-api.ts`
- `tests/app/api/lead-import-route.test.ts`
- `tests/lib/api-utils.test.ts`
- `tests/lib/crm-api.test.ts`

## Key Files

| File                                      | Symbols                                         |
| ----------------------------------------- | ----------------------------------------------- |
| ``                                        | get, has, stringify                             |
| `src/app/api/customer/route.ts`           | req, body, params, GET, body                    |
| `src/app/api/inventory/route.ts`          | body, params, req, body, GET                    |
| `src/app/api/lead/import/route.ts`        | body                                            |
| `src/app/api/lead/route.ts`               | GET, req, body, body, params                    |
| `src/app/api/order/route.ts`              | params, body, GET, body, req                    |
| `src/app/api/outbox/route.ts`             | body, GET, params, body, req                    |
| `src/app/api/product/route.ts`            | GET, params, body, req, body                    |
| `src/components/crm/lead-detail.tsx`      | cause, saveNote, event                          |
| `src/components/crm/lead-dialogs.tsx`     | cause, confirmDelete, cause, values, event, ... |
| `src/lib/api-utils.ts`                    | error, request, getRequestBody, T               |
| `src/lib/crm-api.ts`                      | response, T, callApi, url, result, ...          |
| `tests/app/api/lead-import-route.test.ts` | importRequest, duplicate, rows                  |
| `tests/lib/api-utils.test.ts`             | response.body, body, createJsonRequest          |
| `tests/lib/crm-api.test.ts`               | json                                            |

## Entry Points

- `src/components/crm/lead-dialogs.tsx::saveLead`
- `src/components/crm/lead-dialogs.tsx::submitLead`
- `src/components/crm/lead-detail.tsx::saveNote`
- `src/components/crm/lead-dialogs.tsx::confirmDelete`
- `tests/lib/api-utils.test.ts::response.body@149`

## Connected Communities

- **. +12 dirs** (6 cross-edges)
- **services +2 dirs** (6 cross-edges)
- **src/lib +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-3")
explore(operation:"context", task:"understand components/crm +11 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/crm/lead-dialogs.tsx::saveLead"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
