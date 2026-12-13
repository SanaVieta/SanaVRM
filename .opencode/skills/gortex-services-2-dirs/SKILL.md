---
name: gortex-services-2-dirs
description: "Work in the services +2 dirs area — 158 symbols across 11 files (84% cohesion)"
---

# services +2 dirs

158 symbols | 11 files | 84% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/lib/services/customer.services.ts`
- `src/lib/services/inventory-level.services.ts`
- `src/lib/services/lead.services.ts`
- `src/lib/services/note.services.ts`
- `src/lib/services/order-item.services.ts`
- `src/lib/services/order.services.ts`
- `src/lib/services/outbox.services.ts`
- `src/lib/services/product.services.ts`
- `src/lib/services/service-utils.ts`
- `src/lib/validation/pagination.validation.ts`

## Key Files

| File                                           | Symbols                                                                                                |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| ``                                             | create                                                                                                 |
| `src/lib/services/customer.services.ts`        | repo, id, getCustomerById, existing, input, ...                                                        |
| `src/lib/services/inventory-level.services.ts` | CreateInventoryLevelInput, getInventoryLevelById, repo, inventoryLevel, UpdateInventoryLevelInput, ... |
| `src/lib/services/lead.services.ts`            | listLeads, pagination, lead, repo, getLeadById, ...                                                    |
| `src/lib/services/note.services.ts`            | input, UpdateNoteInput, listNotes, note, assertNoteTarget, ...                                         |
| `src/lib/services/order-item.services.ts`      | listOrderItems, repo, id, getOrderItemById, orderItem, ...                                             |
| `src/lib/services/order.services.ts`           | repo, getOrderById, existing, repo, listOrders, ...                                                    |
| `src/lib/services/outbox.services.ts`          | pagination, input, id, updateOutboxEntry, repo, ...                                                    |
| `src/lib/services/product.services.ts`         | updateProduct, repo, pagination, id, id, ...                                                           |
| `src/lib/services/service-utils.ts`            | uniqueMessages, PaginationParams, offset, T, entity, ...                                               |
| `src/lib/validation/pagination.validation.ts`  | CreatedAtSort                                                                                          |

## Entry Points

- `src/lib/services/order-item.services.ts::updateOrderItem`
- `src/lib/services/order-item.services.ts::createOrderItem`
- `src/lib/services/note.services.ts::listNotes`
- `src/lib/services/order-item.services.ts::listOrderItems`
- `src/lib/services/note.services.ts::updateNote`

## Connected Communities

- **src/lib +4 dirs** (1 cross-edges)
- **services** (1 cross-edges)
- **. +3 dirs · getDb** (1 cross-edges)
- **. +2 dirs · rethrowQueryError** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-25")
explore(operation:"context", task:"understand services +2 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/lib/services/order-item.services.ts::updateOrderItem"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
