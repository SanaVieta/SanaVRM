---
name: gortex-src-lib-1-dirs
description: "Work in the src/lib +1 dirs area — 18 symbols across 3 files (83% cohesion)"
---

# src/lib +1 dirs

18 symbols | 3 files | 83% cohesion

## When to Use

Use this skill when working on files in:

- `src/components/crm/lead-dialogs.tsx`
- `src/lib/crm-api.ts`
- `src/lib/import-leads.ts`

## Key Files

| File                                  | Symbols                                           |
| ------------------------------------- | ------------------------------------------------- |
| `src/components/crm/lead-dialogs.tsx` | importRows, cause, response                       |
| `src/lib/crm-api.ts`                  | response, onBatch, totals, chunks, duplicate, ... |
| `src/lib/import-leads.ts`             | chunkImportRows, T, chunks, batchSize, i, ...     |

## Entry Points

- `src/components/crm/lead-dialogs.tsx::importRows`

## Connected Communities

- **components/crm +4 dirs · LeadDetail** (1 cross-edges)
- **components/crm +11 dirs** (1 cross-edges)
- **src/lib +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-20")
explore(operation:"context", task:"understand src/lib +1 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/crm/lead-dialogs.tsx::importRows"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
