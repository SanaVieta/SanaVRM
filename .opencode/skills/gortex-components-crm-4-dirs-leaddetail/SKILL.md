---
name: gortex-components-crm-4-dirs-leaddetail
description: "Work in the components/crm +4 dirs · LeadDetail area — 44 symbols across 7 files (74% cohesion)"
---

# components/crm +4 dirs · LeadDetail

44 symbols | 7 files | 74% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/app/leads/[id]/page.tsx`
- `src/components/crm/lead-detail.tsx`
- `src/components/crm/shared.tsx`
- `src/components/ui/textarea.tsx`
- `src/lib/crm-api.ts`
- `src/lib/crm-types.ts`

## Key Files

| File                                 | Symbols                                                                |
| ------------------------------------ | ---------------------------------------------------------------------- |
| ``                                   | all, push                                                              |
| `src/app/leads/[id]/page.tsx`        | id, LeadPage                                                           |
| `src/components/crm/lead-detail.tsx` | actionError, setNoteText, setError, setDeleteConfirmOpen, setBusy, ... |
| `src/components/crm/shared.tsx`      | Panel                                                                  |
| `src/components/ui/textarea.tsx`     | Textarea                                                               |
| `src/lib/crm-api.ts`                 | page, signal, path, rows, readCollection, ...                          |
| `src/lib/crm-types.ts`               | formatDate, value                                                      |

## Entry Points

- `src/components/crm/lead-detail.tsx::LeadDetail`
- `src/components/crm/lead-detail.tsx::NoteItem`

## Connected Communities

- **components/crm +4 dirs · Home** (6 cross-edges)
- **components/crm +11 dirs** (2 cross-edges)
- **src/lib +4 dirs** (2 cross-edges)
- **. +5 dirs** (1 cross-edges)
- **. +12 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-2")
explore(operation:"context", task:"understand components/crm +4 dirs · LeadDetail", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/crm/lead-detail.tsx::LeadDetail"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
