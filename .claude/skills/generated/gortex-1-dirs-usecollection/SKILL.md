---
name: gortex-1-dirs-usecollection
description: "Work in the . +1 dirs · useCollection area — 22 symbols across 2 files (87% cohesion)"
---

# . +1 dirs · useCollection

22 symbols | 2 files | 87% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/lib/crm-api.ts`

## Key Files

| File                 | Symbols                                             |
| -------------------- | --------------------------------------------------- |
| ``                   | addEventListener, removeEventListener               |
| `src/lib/crm-api.ts` | loading, T, error, runIfVisible, controllerRef, ... |

## Entry Points

- `src/lib/crm-api.ts::useCollection`
- `src/lib/crm-api.ts::runIfVisible`

## Connected Communities

- **. +12 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-6")
explore(operation:"context", task:"understand . +1 dirs · useCollection", format:"gcx")
relations(operation:"usages", target:{symbol:"src/lib/crm-api.ts::useCollection"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
