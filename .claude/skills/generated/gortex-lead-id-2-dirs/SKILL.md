---
name: gortex-lead-id-2-dirs
description: "Work in the lead/[id] +2 dirs area — 36 symbols across 3 files (83% cohesion)"
---

# lead/[id] +2 dirs

36 symbols | 3 files | 83% cohesion

## When to Use

Use this skill when working on files in:

- `src/app/api/lead/[id]/route.ts`
- `src/lib/db/schemas/lead.schema.ts`
- `src/lib/services/lead.services.ts`

## Key Files

| File                                | Symbols                                 |
| ----------------------------------- | --------------------------------------- |
| `src/app/api/lead/[id]/route.ts`    | PATCH, id, request, body                |
| `src/lib/db/schemas/lead.schema.ts` | company, tags, city, createdAt, id, ... |
| `src/lib/services/lead.services.ts` | repo, merged, input, saveLead, id, ...  |

## Connected Communities

- **services +2 dirs** (3 cross-edges)
- **. +12 dirs** (1 cross-edges)
- **api/lead +1 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-22")
explore(operation:"context", task:"understand lead/[id] +2 dirs", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
