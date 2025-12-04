# Suggested files to review/remove

Edit this list to reflect files you consider unnecessary before running scripts/cleanup-unused.js.

Recommended candidates (examples):
- src/views/tables/data-tables/basic/TableWithButtons.js      -- example/demo table (client-side filtering)
- src/views/apps/products/index.js                            -- wrapper not used if Table handles stats
- src/views/apps/users/index.js                               -- lightweight wrapper possibly unused
- src/views/apps/products/old/                                -- old product examples (if present)
- src/views/apps/users/old/                                   -- old user examples (if present)

How to use:
1. Edit scripts/cleanup-unused.js `candidates` array to include paths you want removed.
2. Backup or commit changes before running.
3. Run: `node scripts/cleanup-unused.js`
4. Type `yes` to confirm deletion.

Notes:
- The script deletes files permanently (no trash). Commit or back up first.
- If your repo uses git, `git status` after running will show deletions; use `git restore` to recover.
