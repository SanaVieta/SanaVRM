---
name: gortex-components-crm-4-dirs-home
description: "Work in the components/crm +4 dirs · Home area — 96 symbols across 10 files (82% cohesion)"
---

# components/crm +4 dirs · Home

96 symbols | 10 files | 82% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `src/app/error.tsx`
- `src/app/page.tsx`
- `src/components/crm/lead-dialogs.tsx`
- `src/components/crm/shared.tsx`
- `src/components/crm/shell.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/input.tsx`
- `src/lib/crm-types.ts`

## Key Files

| File                                  | Symbols                                                                   |
| ------------------------------------- | ------------------------------------------------------------------------- |
| ``                                    | map, startsWith, indexOf, from                                            |
| `src/app/error.tsx`                   | ErrorPage                                                                 |
| `src/app/page.tsx`                    | setImportOpen, loading, setQuery, editLead, addOpen, ...                  |
| `src/components/crm/lead-dialogs.tsx` | DeleteLeadDialog, setPreviewSize, busy, setBusy, setResult, ...           |
| `src/components/crm/shared.tsx`       | Pager, T, Filters, DataState, current, ...                                |
| `src/components/crm/shell.tsx`        | pathname, Shell                                                           |
| `src/components/ui/button.tsx`        | Button, buttonVariants                                                    |
| `src/components/ui/dialog.tsx`        | DialogPortal, DialogFooter, DialogContent, DialogHeader, DialogTitle, ... |
| `src/components/ui/input.tsx`         | Input                                                                     |
| `src/lib/crm-types.ts`                | leadName, lead                                                            |

## Entry Points

- `src/app/page.tsx::Home`
- `src/components/crm/lead-dialogs.tsx::ImportLeadsDialog`
- `src/components/crm/shared.tsx::Pager`
- `src/components/crm/lead-dialogs.tsx::EditLeadDialog`
- `src/components/crm/lead-dialogs.tsx::DeleteLeadDialog`

## Connected Communities

- **src/lib +4 dirs** (11 cross-edges)
- **. +5 dirs** (4 cross-edges)
- **. +1 dirs · useCollection** (1 cross-edges)
- **components/crm +4 dirs · LeadDetail** (1 cross-edges)
- **components/crm +11 dirs** (1 cross-edges)
- **src/lib +1 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-7")
explore(operation:"context", task:"understand components/crm +4 dirs · Home", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/page.tsx::Home"}, format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
