# Devpost submission copy — LotZero

- **Category:** Apps for Specialized Industries
- **Bonus:** Best Agents (Rovo / Assignable agents)
- **Devpost URL:** https://devpost.com/software/lotzero
- **Demo video:** https://www.youtube.com/watch?v=Z7zlvTNkD2A
- **Interactive browser walkthrough:** https://lotzero-recall.vercel.app/ (workspace: https://lotzero-recall.vercel.app/app/)
- **Repository:** https://github.com/himanshu748/lotzero

## Tagline

Rehearse a mock food recall in Jira. Trace an ingredient to its shipments, find the missing destination and assign the follow-up.

## Gallery captions

1. Follow ING-A19 to SHIP-002 and inspect its supporting path. Fictional Northstar records in the actual Forge app.
2. Test the records with PASS, FAIL and UNKNOWN assertions, and inspect the counterexamples.
3. Rehearse a WH-NORTH quarantine while keeping historical SHIP-001 in the impact. Simulation only.
4. Browser rehearsal: select SHIP-002 and inspect its evidence path. Synthetic data stays local; Jira writes are disabled.
5. Interactive landing page: trace a shipment, inspect its destination gap and rehearse a hold before opening the browser workspace.
6. Browser rehearsal: search SHIP-002 and inspect its recorded path. Synthetic data; no Jira writes in this edition.

---

## Project description (paste into Devpost)

### One ingredient. Four shipments. One missing destination.

**Category:** Apps for Specialized Industries. **Bonus:** Best Agents (Rovo / Assignable agents).

In LotZero's fictional Northstar Foods rehearsal, ingredient lot `ING-A19` has already travelled through production and repackaging. Some product has shipped; some remains in stock. One shipment (`SHIP-002`) is linked to the ingredient, but its destination is missing.

For a food-manufacturing quality manager, that is the exact moment a mock recall pays off: what do the records establish, what can they not establish, and what has to be investigated next? Under the FDA Food Traceability Rule, covered firms must supply traceability records within 24 hours of a request (enforcement begins no earlier than 20 July 2028). LotZero brings that rehearsal into Jira.

### Judge check in 90 seconds

- [Try the hosted browser rehearsal](https://lotzero-recall.vercel.app/app/) (no Atlassian account needed, no Jira writes): choose **Run Northstar sample (synthetic)** once. It opens directly on **FAIL — 3 of 4 shipments pass** with `SHIP-002` selected on path `ING-A19 → BATCH-101 → FG-101 → SHIP-002`.
- [Install the judge edition on Jira Cloud](https://github.com/himanshu748/lotzero/blob/main/docs/INSTALLATION.md#install-the-judge-edition) (`LotZero-Judge 2.9.0`, deployed 2 Dec 2026 from `acdcc19`; see [judge version map](https://github.com/himanshu748/lotzero/blob/main/docs/JUDGE_VERSION_MAP.md) showing zero runtime drift on `main`).
- [Watch the demo](https://www.youtube.com/watch?v=Z7zlvTNkD2A) · [Judge proof and limits](https://github.com/himanshu748/lotzero/blob/main/PROOF.md) · [Source on GitHub](https://github.com/himanshu748/lotzero).

The core rehearsal (trace, assertions, simulated hold, approved follow-up tasks, saved report, and baseline comparison) works on any Jira Cloud site without Rovo. On a Rovo-enabled tenant, the read-only **Recall rehearsal analyst** adds citation-first explanations.

### Four screens, one case

1. **Home:** Run the Northstar sample or import JSON/CSV records; reopen saved rehearsals by revision.
2. **Rehearsal:** Failures appear first, then unknowns, with passing details collapsed. Inspect an ancestor node without losing the selected shipment path. Northstar reaches 3 product lots and 4 shipments with 9 visible evidence gaps — missing records never become a reassuring safety claim.
3. **Rehearse:** Add a hypothetical warehouse quarantine at `WH-NORTH` using the scenario clock. Future movement (`SHIP-002`) becomes potentially preventable while historical `SHIP-001` stays in the impact. Controls are simulations only.
4. **Follow-up:** Suggested Jira Tasks are grouped by failed assertion with nothing pre-selected. Inspect exact project, issue type, and wording before approving creation, reconcile uncertain writes without silent retries, post one explicitly approved deterministic evidence comment per created Task, and rerun with corrected records to compare **FAIL → PASS** against the exact saved baseline.

### Explain the rehearsal with Rovo (`Best Agents`)

The **Recall rehearsal analyst** is packaged as a reusable Rovo skill (`lotzero-recall-evidence`) backed by a single read-only GET action (`lotzero-read-saved-rehearsal`). Other agents can adopt the same skill.

- Verifies the signed-in user's Jira Browse permission, loads the exact saved revision, and recomputes deterministic findings before returning record and evidence IDs.
- In the recorded 2 Dec native Rovo check ([receipt](https://github.com/himanshu748/lotzero/blob/main/docs/evidence/native-rovo-2026-12-02.md)), the analyst cited `SHIP-002` and `EV-MASTER` for the missing destination and reported 3 of 4 shipments passing (one saved synthetic rehearsal, not a general reliability guarantee).
- Read-only by design: it cannot alter scenarios or create Jira Tasks.

Note on bonus scope: the working repository also includes an experimental `rovo:mcp` module, which `--judge-release` intentionally omits from the judge production package because Codegeist allows one bonus per entry and LotZero is submitted for **Best Agents** only.

### Built for the Jira workflow

Atlassian Forge Jira project-page app with React Custom UI (Atlassian Design System tokens), a deterministic TypeScript traceability engine, and Forge KVS storage using three minimal scopes (`read:jira-work`, `write:jira-work`, `storage:app`).

- Production receipt (`2.9.0`, 2 Dec 2026) confirms native corrected rerun (**FAIL → PASS**) and independent Jira site install/save/reload.
- CI runs TypeScript checks, unit and integration tests, production build, judge-release export, and Playwright browser tests with axe accessibility checks on every change.

### Limits

Northstar records are synthetic. A path is an association between records, not proof of contamination, and a passing check is not a safety or regulatory certification. Qualified people remain responsible for real recall decisions.

## Built With

`atlassian-forge`, `atlassian-rovo`, `atlassian-rovo-skill`, `forge-kvs`, `github-actions`, `jira`, `playwright`, `react`, `typescript`, `vite`, `vitest`, `zod`
