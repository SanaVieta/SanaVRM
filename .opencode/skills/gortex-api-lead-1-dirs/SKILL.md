---
name: gortex-api-lead-1-dirs
description: "Work in the api/lead +1 dirs area — 8 symbols across 2 files (59% cohesion)"
---

# api/lead +1 dirs

8 symbols | 2 files | 59% cohesion

## When to Use

Use this skill when working on files in:

- `src/app/api/lead/route.ts`
- `src/lib/services/lead.services.ts`

## Key Files

| File                                | Symbols                                                   |
| ----------------------------------- | --------------------------------------------------------- |
| `src/app/api/lead/route.ts`         | req, POST                                                 |
| `src/lib/services/lead.services.ts` | createLead, repo, assertLeadLinkFields, input, input, ... |

## Connected Communities

- **services +2 dirs** (2 cross-edges)
- **lead/[id] +2 dirs** (1 cross-edges)
- **. +12 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-21")
explore(operation:"context", task:"understand api/lead +1 dirs", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
