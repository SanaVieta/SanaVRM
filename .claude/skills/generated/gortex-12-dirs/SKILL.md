---
name: gortex-12-dirs
description: "Work in the . +12 dirs area — 59 symbols across 13 files (70% cohesion)"
---

# . +12 dirs

59 symbols | 13 files | 70% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/app/api/customer/[id]/route.ts`
- `src/app/api/customer/route.ts`
- `src/app/api/inventory/[id]/route.ts`
- `src/app/api/inventory/route.ts`
- `src/app/api/lead/[id]/route.ts`
- `src/app/api/order/[id]/route.ts`
- `src/app/api/order/route.ts`
- `src/app/api/outbox/[id]/route.ts`
- `src/app/api/outbox/route.ts`
- `src/app/api/product/[id]/route.ts`
- `src/app/api/product/route.ts`
- `src/lib/api-utils.ts`

## Key Files

| File                                  | Symbols                                               |
| ------------------------------------- | ----------------------------------------------------- |
| ``                                    | error                                                 |
| `src/app/api/customer/[id]/route.ts`  | PATCH, body, request, GET, request, ...               |
| `src/app/api/customer/route.ts`       | POST, req                                             |
| `src/app/api/inventory/[id]/route.ts` | request, id, GET, request, body, ...                  |
| `src/app/api/inventory/route.ts`      | req, POST                                             |
| `src/app/api/lead/[id]/route.ts`      | GET, request                                          |
| `src/app/api/order/[id]/route.ts`     | id, request, request, body, PATCH, ...                |
| `src/app/api/order/route.ts`          | req, POST                                             |
| `src/app/api/outbox/[id]/route.ts`    | id, GET, request, PATCH, body, ...                    |
| `src/app/api/outbox/route.ts`         | req, POST                                             |
| `src/app/api/product/[id]/route.ts`   | id, PATCH, body, GET, request, ...                    |
| `src/app/api/product/route.ts`        | POST, req                                             |
| `src/lib/api-utils.ts`                | getHttpStatus, httpStatus, T, request, methodMap, ... |

## Connected Communities

- **services +2 dirs** (16 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-5")
explore(operation:"context", task:"understand . +12 dirs", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
