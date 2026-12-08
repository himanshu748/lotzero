# Dependency review, 8 December 2026

Command: `npm audit` (npm 11.21.1, Node 24.22.1), then `npm audit fix` without `--force`.

| Scope | Before | After `npm audit fix` |
| --- | --- | --- |
| Production (`--omit=dev`) | 2 moderate (`glob`, `minimatch`) | 2 moderate (`glob`, `minimatch`) |
| All dependencies | 41: 6 critical, 14 high, 18 moderate, 3 low | 18: 3 critical, 5 high, 9 moderate, 1 low |

What remains, and why it was not changed:

- **`@forge/cli` and its tunnel/dev-server chain** (`@forge/tunnel`, `sockjs`, `webpack-dev-server`, `websocket-driver`): high.
  npm's suggested fix is `@forge/cli@10.13.6`, a major downgrade of the deploy tool. Development-only; not applied.
- **`vitest` / `tinypool`**: critical. npm's suggested fix is a different vitest major. Test runner only; not applied.
- **`cross-spawn`**: critical, nested in tooling, not resolved by a non-forced fix.
- **`glob` / `minimatch`** (production tree): moderate, still reported after the non-forced fix.

Only `package-lock.json` changed. After the change, these all passed: `npm run typecheck`, `vitest run` (327 passed), `npm run build`,
and `playwright test --config playwright.first-gap.config.ts` (33 passed).

The owner still decides on the remaining advisories before any production refresh ([RELEASE_CHECK.md](../RELEASE_CHECK.md)).
