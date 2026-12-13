---
name: gortex-db-schemas-1-dirs-product
description: "Work in the db/schemas +1 dirs · Product area — 34 symbols across 3 files (87% cohesion)"
---

# db/schemas +1 dirs · Product

34 symbols | 3 files | 87% cohesion

## When to Use

Use this skill when working on files in:

- `src/lib/db/schemas/inventory-level.schema.ts`
- `src/lib/db/schemas/product.schema.ts`
- `src/lib/services/product.services.ts`

## Key Files

| File                                           | Symbols                                                      |
| ---------------------------------------------- | ------------------------------------------------------------ |
| `src/lib/db/schemas/inventory-level.schema.ts` | onHand, syncedAt, locationName, committed, createdAt, ...    |
| `src/lib/db/schemas/product.schema.ts`         | tracksInventory, vendor, productType, status, createdAt, ... |
| `src/lib/services/product.services.ts`         | CreateProductInput, UpdateProductInput                       |

## How to Explore

```
analyze(operation:"communities", id:"community-15")
explore(operation:"context", task:"understand db/schemas +1 dirs · Product", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
