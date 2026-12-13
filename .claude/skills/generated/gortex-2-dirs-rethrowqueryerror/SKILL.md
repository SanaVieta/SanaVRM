---
name: gortex-2-dirs-rethrowqueryerror
description: "Work in the . +2 dirs · rethrowQueryError area — 11 symbols across 3 files (71% cohesion)"
---

# . +2 dirs · rethrowQueryError

11 symbols | 3 files | 71% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/app/api/lead/import/route.ts`
- `src/lib/services/service-utils.ts`

## Key Files

| File                                | Symbols                                                                |
| ----------------------------------- | ---------------------------------------------------------------------- |
| ``                                  | match                                                                  |
| `src/app/api/lead/import/route.ts`  | request, POST                                                          |
| `src/lib/services/service-utils.ts` | stillReferenced, rethrowQueryError, column, error, uniqueMessages, ... |

## Connected Communities

- **services +2 dirs** (1 cross-edges)
- **. +12 dirs** (1 cross-edges)
- **. +3 dirs · getDb** (1 cross-edges)
- **. +5 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-27")
explore(operation:"context", task:"understand . +2 dirs · rethrowQueryError", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
