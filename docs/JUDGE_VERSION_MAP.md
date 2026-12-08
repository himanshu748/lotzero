# Judge version map

What a judge installs, compared with `main`. Sources: [FOLLOW_UP_COMPARISON.md](FOLLOW_UP_COMPARISON.md), the scrubbed
[deployment listing](forge-production-deploys-2026-12-02.txt) and `git diff`.

| Surface | Version and source | Writes to Jira |
| --- | --- | --- |
| Signed install link (judge edition, production) | Forge reported **LotZero-Judge 2.9.0**, deployed 2026-12-02 09:16 UTC, from the verified judge-release export of `acdcc19`. The export omits `rovo:mcp`. | Only after explicit approval |
| `main` today | `acdcc19` plus 8 commits, all documentation or evidence. `git diff --stat acdcc19 HEAD -- src manifest.yml static config skills` is empty. | n/a |
| Hosted preview (`lotzero-recall.vercel.app/app/`) | Same engine, built in browser rehearsal mode with fictional data and browser storage. | Never |

## Differences a judge could notice

- **Rovo MCP tool**: declared in the working `manifest.yml`, absent from the judge edition. LotZero does not claim the MCP bonus.
- **Rovo analyst**: present in the judge edition. It needs a Rovo-enabled tenant; everything else works without Rovo.
- **Jira writes**: possible only in the installed app, after approval. The browser preview disables them.

## UNKNOWN

- The Forge listings show major version 2 only. That the link still serves 2.9.0 today is not re-verified here.
  Owner check: Developer Console → LotZero-Judge → Deployments, or install the link on a fresh Jira site and compare with the
  [judge check](../README.md#judge-check-in-90-seconds).
