---
name: gortex-src-lib-4-dirs
description: "Work in the src/lib +4 dirs area — 60 symbols across 6 files (78% cohesion)"
---

# src/lib +4 dirs

60 symbols | 6 files | 78% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/app/orders/page.tsx`
- `src/app/products/page.tsx`
- `src/components/crm/shared.tsx`
- `src/lib/crm-types.ts`
- `src/lib/import-leads.ts`

## Key Files

| File                            | Symbols                                                |
| ------------------------------- | ------------------------------------------------------ |
| ``                              | filter, reduce, toLowerCase, entries, slice, ...       |
| `src/app/orders/page.tsx`       | setPage, error, query, page, toFulfill, ...            |
| `src/app/products/page.tsx`     | matches, product, needsAttention, size, setFilter, ... |
| `src/components/crm/shared.tsx` | colors, PageHeader, Pill                               |
| `src/lib/crm-types.ts`          | value, formatMoney, OrderRecord, ProductRecord         |
| `src/lib/import-leads.ts`       | parts, name, splitName                                 |

## Entry Points

- `src/app/products/page.tsx::ProductsPage`
- `src/app/orders/page.tsx::OrdersPage`

## Connected Communities

- **. +5 dirs** (4 cross-edges)
- **. +1 dirs · useCollection** (2 cross-edges)
- **components/crm +4 dirs · LeadDetail** (1 cross-edges)
- **components/crm +4 dirs · Home** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1")
explore(operation:"context", task:"understand src/lib +4 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/products/page.tsx::ProductsPage"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
