---
name: gortex-services-8-dirs
description: "Work in the services +8 dirs area — 53 symbols across 17 files (81% cohesion)"
---

# services +8 dirs

53 symbols | 17 files | 81% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/app/api/customer/[id]/route.ts`
- `src/app/api/inventory/[id]/route.ts`
- `src/app/api/lead/[id]/route.ts`
- `src/app/api/order/[id]/route.ts`
- `src/app/api/outbox/[id]/route.ts`
- `src/app/api/product/[id]/route.ts`
- `src/lib/services/customer.services.ts`
- `src/lib/services/inventory-level.services.ts`
- `src/lib/services/lead.services.ts`
- `src/lib/services/note.services.ts`
- `src/lib/services/order-item.services.ts`
- `src/lib/services/order.services.ts`
- `src/lib/services/outbox.services.ts`
- `src/lib/services/product.services.ts`
- `src/lib/services/service-utils.ts`
- `tests/lib/crm-api.test.ts`

## Key Files

| File                                           | Symbols                                                  |
| ---------------------------------------------- | -------------------------------------------------------- |
| ``                                             | delete                                                   |
| `src/app/api/customer/[id]/route.ts`           | id, request, DELETE                                      |
| `src/app/api/inventory/[id]/route.ts`          | request, id, DELETE                                      |
| `src/app/api/lead/[id]/route.ts`               | DELETE, request, id                                      |
| `src/app/api/order/[id]/route.ts`              | id, request, DELETE                                      |
| `src/app/api/outbox/[id]/route.ts`             | id, DELETE, request                                      |
| `src/app/api/product/[id]/route.ts`            | request, DELETE, id                                      |
| `src/lib/services/customer.services.ts`        | id, deleteCustomer, repo                                 |
| `src/lib/services/inventory-level.services.ts` | deleteInventoryLevel, repo, id                           |
| `src/lib/services/lead.services.ts`            | id, deleteLead, repo                                     |
| `src/lib/services/note.services.ts`            | id, repo, deleteNote                                     |
| `src/lib/services/order-item.services.ts`      | id, repo, deleteOrderItem                                |
| `src/lib/services/order.services.ts`           | deleteOrder, id, repo                                    |
| `src/lib/services/outbox.services.ts`          | deleteOutboxEntry, repo, id                              |
| `src/lib/services/product.services.ts`         | deleteProduct, repo, id                                  |
| `src/lib/services/service-utils.ts`            | id, deleteByIdOrThrow, result, DeleteCapable, error, ... |
| `tests/lib/crm-api.test.ts`                    | documentStub.removeEventListener, _type, listener        |

## Entry Points

- `src/app/api/lead/[id]/route.ts::DELETE`
- `src/lib/services/note.services.ts::deleteNote`
- `src/lib/services/order-item.services.ts::deleteOrderItem`

## Connected Communities

- **services +2 dirs** (8 cross-edges)
- **. +12 dirs** (6 cross-edges)
- **. +2 dirs · rethrowQueryError** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-24")
explore(operation:"context", task:"understand services +8 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/api/lead/[id]/route.ts::DELETE"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
