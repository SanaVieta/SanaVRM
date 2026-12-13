---
name: gortex-3-dirs-upsert
description: "Work in the . +3 dirs · upsert area — 11 symbols across 4 files (95% cohesion)"
---

# . +3 dirs · upsert

11 symbols | 4 files | 95% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `scripts/seed.ts`
- `src/lib/db/seed.ts`
- `tests/lib/db/seed.test.ts`

## Key Files

| File                        | Symbols                                          |
| --------------------------- | ------------------------------------------------ |
| ``                          | log                                              |
| `scripts/seed.ts`           | runSeed                                          |
| `src/lib/db/seed.ts`        | seedDatabase, dataSource                         |
| `tests/lib/db/seed.test.ts` | dataSource, conflict, calls, upsert, upsert, ... |

## Entry Points

- `scripts/seed.ts::runSeed`
- `src/lib/db/seed.ts::seedDatabase`

## Connected Communities

- **components/crm +4 dirs · LeadDetail** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-17")
explore(operation:"context", task:"understand . +3 dirs · upsert", format:"gcx")
relations(operation:"usages", target:{symbol:"scripts/seed.ts::runSeed"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
