# Generations

The log of every `npm run verify` run in this app, newest last. One row per
run: when it happened, whether the gates were green, which gates failed and
which codes they reported.

A **generation** is a run of consecutive failing rows that ends at the first
green one — the rows before it are the corrections that were needed. A green
row that follows a green row is a generation that needed none.

**The north metric** is the share of generations whose *first* run was green:
the code that passed the gate with no correction at all. It is measured by
`npm run metrics`, which also prints the three failures that recurred most
often and the rule each one should belong to. That list is the loop: a code
that keeps coming back and has no rule behind it is a rule that has not been
written yet.

| When | Project | Result | Gates | Codes |
| --- | --- | --- | --- | --- |
| 2026-10-29T01:17:32.674Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T01:17:52.380Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T02:48:36.777Z | el-conductor-chile | ✗ | ui | OFF_SCALE_SPACING |
| 2026-10-29T02:51:01.845Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T03:21:50.929Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T15:29:07.114Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T15:34:24.588Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T19:24:56.552Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T19:29:33.113Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T19:55:14.282Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T20:02:05.359Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T20:40:17.189Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T21:08:04.755Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T22:27:48.428Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T22:33:24.864Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T22:35:59.706Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T22:36:04.998Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T22:49:59.346Z | el-conductor-chile | ✓ | — | — |
| 2026-10-29T23:10:07.569Z | el-conductor-chile | ✓ | — | — |
| 2026-12-19T01:31:33.279Z | el-conductor-chile | ✗ | lint, format, api, types | NO_FINAL_NL, TRAILING_WS, FORMAT_NEEDED, UNKNOWN_EXPORT, TYPE_ERROR |
| 2026-12-19T01:32:01.520Z | el-conductor-chile | ✗ | lint, format, api, types | NO_FINAL_NL, TRAILING_WS, FORMAT_NEEDED, UNKNOWN_EXPORT, TYPE_ERROR |
| 2026-12-19T01:32:25.150Z | el-conductor-chile | ✗ | types | TYPE_ERROR |
| 2026-12-19T01:32:57.891Z | el-conductor-chile | ✗ | types | TYPE_ERROR |
| 2026-12-19T01:33:16.139Z | el-conductor-chile | ✗ | types | TYPE_ERROR |
| 2026-12-19T01:33:18.231Z | el-conductor-chile | ✗ | types | TYPE_ERROR |
| 2026-12-19T01:56:46.749Z | leyes-de-transito | ✗ | types | TYPE_ERROR |
| 2026-12-19T02:37:00.706Z | leyes-de-transito | ✗ | types | TYPE_ERROR |
| 2026-12-19T02:38:08.470Z | leyes-de-transito | ✗ | types | TYPE_ERROR |
| 2026-12-19T02:38:21.750Z | leyes-de-transito | ✗ | types | TYPE_ERROR |
| 2026-12-19T02:39:00.433Z | leyes-de-transito | ✓ | — | — |
| 2026-12-19T02:43:00.784Z | leyes-de-transito | ✓ | — | — |
