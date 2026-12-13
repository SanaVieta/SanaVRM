---
name: gortex-db-schemas-1-dirs-orderitem
description: "Work in the db/schemas +1 dirs · OrderItem area — 18 symbols across 2 files (84% cohesion)"
---

# db/schemas +1 dirs · OrderItem

18 symbols | 2 files | 84% cohesion

## When to Use

Use this skill when working on files in:

- `src/lib/db/schemas/order-item.schema.ts`
- `src/lib/services/order-item.services.ts`

## Key Files

| File                                      | Symbols                                                             |
| ----------------------------------------- | ------------------------------------------------------------------- |
| `src/lib/db/schemas/order-item.schema.ts` | title, unitPrice, orderId, shopifyLineItemId, shopifyVariantId, ... |
| `src/lib/services/order-item.services.ts` | input, UpdateOrderItemInput, CreateOrderItemInput                   |

## How to Explore

```
analyze(operation:"communities", id:"community-23")
explore(operation:"context", task:"understand db/schemas +1 dirs · OrderItem", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
