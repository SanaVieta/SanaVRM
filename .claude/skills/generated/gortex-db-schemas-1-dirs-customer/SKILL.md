---
name: gortex-db-schemas-1-dirs-customer
description: "Work in the db/schemas +1 dirs · Customer area — 40 symbols across 4 files (83% cohesion)"
---

# db/schemas +1 dirs · Customer

40 symbols | 4 files | 83% cohesion

## When to Use

Use this skill when working on files in:

- `src/lib/db/schemas/customer.schema.ts`
- `src/lib/db/schemas/note.schema.ts`
- `src/lib/db/schemas/order.schema.ts`
- `src/lib/services/order.services.ts`

## Key Files

| File                                    | Symbols                                                       |
| --------------------------------------- | ------------------------------------------------------------- |
| `src/lib/db/schemas/customer.schema.ts` | lifetimeValue, firstName, orders, Customer, updatedAt, ...    |
| `src/lib/db/schemas/note.schema.ts`     | leadId, Note, inventoryId, customer, inventoryLevel, ...      |
| `src/lib/db/schemas/order.schema.ts`    | id, shopifyOrderId, customer, updatedAt, financialStatus, ... |
| `src/lib/services/order.services.ts`    | UpdateOrderInput, CreateOrderInput, input                     |

## How to Explore

```
analyze(operation:"communities", id:"community-13")
explore(operation:"context", task:"understand db/schemas +1 dirs · Customer", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
