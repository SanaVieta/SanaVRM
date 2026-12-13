---
name: gortex-3-dirs-getdb
description: "Work in the . +3 dirs · getDb area — 12 symbols across 4 files (87% cohesion)"
---

# . +3 dirs · getDb

12 symbols | 4 files | 87% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/instrumentation.ts`
- `src/lib/db/getDB.ts`
- `src/lib/services/service-utils.ts`

## Key Files

| File                                | Symbols                                 |
| ----------------------------------- | --------------------------------------- |
| ``                                  | warn, catch                             |
| `src/instrumentation.ts`            | register, getDb                         |
| `src/lib/db/getDB.ts`               | attempt, connectWithRetry, getDb, error |
| `src/lib/services/service-utils.ts` | fn, db, handleTransaction, T            |

## How to Explore

```
analyze(operation:"communities", id:"community-8")
explore(operation:"context", task:"understand . +3 dirs · getDb", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
