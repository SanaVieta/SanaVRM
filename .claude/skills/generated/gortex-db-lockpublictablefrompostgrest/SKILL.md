---
name: gortex-db-lockpublictablefrompostgrest
description: "Work in the db · lockPublicTableFromPostgrest area — 12 symbols across 2 files (100% cohesion)"
---

# db · lockPublicTableFromPostgrest

12 symbols | 2 files | 100% cohesion

## When to Use

Use this skill when working on files in:

- `src/lib/db/migration-utils.ts`
- `src/lib/db/migrations/1794360000000-MigrationsTableRls.ts`

## Key Files

| File                                                        | Symbols                                                                                               |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `src/lib/db/migration-utils.ts`                             | lockPublicTableFromPostgrest, queryRunner, unlockPublicTableForPostgrest, queryRunner, tableName, ... |
| `src/lib/db/migrations/1794360000000-MigrationsTableRls.ts` | name, up, queryRunner, queryRunner, MigrationsTableRls1794360000000, ...                              |

## How to Explore

```
analyze(operation:"communities", id:"community-11")
explore(operation:"context", task:"understand db · lockPublicTableFromPostgrest", format:"gcx")
```

_`format: "gcx"` returns the
[GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27%
fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or
the Go `github.com/gortexhq/gcx-go` package decode either._
