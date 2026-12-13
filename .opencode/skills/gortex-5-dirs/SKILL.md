---
name: gortex-5-dirs
description: "Work in the . +5 dirs area — 25 symbols across 8 files (74% cohesion)"
---

# . +5 dirs

25 symbols | 8 files | 74% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `external-call::stdlib:papaparse`
- `src/app/api/lead/[id]/notes/route.ts`
- `src/components/crm/lead-dialogs.tsx`
- `src/lib/crm-types.ts`
- `src/lib/db/data-source.ts`
- `src/lib/import-leads.ts`
- `tests/lib/crm-api-import.test.ts`

## Key Files

| File                                   | Symbols                                                          |
| -------------------------------------- | ---------------------------------------------------------------- |
| ``                                     | replace, isNaN, trim, includes                                   |
| `external-call::stdlib:papaparse`      | papaparse                                                        |
| `src/app/api/lead/[id]/notes/route.ts` | request, POST, body, id                                          |
| `src/components/crm/lead-dialogs.tsx`  | file, selectFile, cause                                          |
| `src/lib/crm-types.ts`                 | LeadStatus, LeadRecord                                           |
| `src/lib/db/data-source.ts`            | postgresUsesSsl                                                  |
| `src/lib/import-leads.ts`              | firstError, text, parsed.transformHeader, parsed, ImportRow, ... |
| `tests/lib/crm-api-import.test.ts`     | row, index                                                       |

## Entry Points

- `src/app/api/lead/[id]/notes/route.ts::POST`
- `src/components/crm/lead-dialogs.tsx::selectFile`

## Connected Communities

- **src/lib +4 dirs** (3 cross-edges)
- **services +2 dirs** (2 cross-edges)
- **components/crm +4 dirs · Home** (1 cross-edges)
- **. +12 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-19")
explore(operation:"context", task:"understand . +5 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/api/lead/[id]/notes/route.ts::POST"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
