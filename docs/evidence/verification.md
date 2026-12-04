# Verification ledger — make-skill

One row per shipped requirement, with the command that confirmed it and what that
command printed. A row sits at `never` until somebody has watched its check pass on the
**shipped** artifact — not on a branch, not in a plan.

This file exists because its absence read as zero exposure. `sshlg-skills` board row
**B-30** measured this repository returning 0 REQ rows and named the reading that
produces: *"an absent ledger and a clean one are indistinguishable from the number
alone."* An empty ledger and a clean one now differ.

**It starts at the shipped state, not at the repository's history.** The oldest section here
was confirmed against v0.18.1 as it stood on `main` and on npm at the time; nothing was
back-filled from a CHANGELOG entry, because a claim restated is not a claim verified. **Each
section names the artifact it was measured on, and that name is the section's date** — the
newest is v0.22.0, and `test/validate.py` refuses a ledger whose newest section is behind
the release the CHANGELOG carries (MS-03).

---

## Shipped state: v0.33.10 (candidate, 2026-12-04)

Order 72185b98, the family's English-docs row. Evidence on the candidate tree: `python3 tools/lang/cyrillic_scan.py check .`
exits 0 (fabric-workspace counted 31 living lines on 2026-12-03); 0.33.10 in every version place
(6 files); the repository's `validate` workflow runs on the release PR in Forgejo.

## Shipped state: v0.33.9 (candidate, 2026-12-02)

Source checks on branch `fix/x-profile-link`. Publication rows are added by the release receipt
in HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| XL-1 | README's link to @sshlg93 points at `https://x.com/sshlg93`, not `x.com/intent/follow`; the visible text is unchanged (owner order of 2026-12-02, relayed by the Fabric CEO) | `git grep -n 'https://x\.com/intent'` prints nothing | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state: v0.33.8 (candidate, 2026-12-02)

Source checks on branch `fix/routers-no-npx` (Fabric CEO order 698, problem register 77e4cd503bdd). 0.33.7 is held by
open PR #56, so this candidate takes 0.33.8.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| ROUTERS-1 | the routing step runs the installed launcher copy with node and never calls npx; no copy, load above the line or the opt-out print the command | `node test/offer_routers_test.js`: 5 ok, each with a recording `npx` on PATH; red on the previous main: `npx was called: --no-install sshlg-skills routers --member make-skill` | observed, source candidate |
| Gate | whole suite | `npm test` under the Studio build slot, exit 0 | observed, source candidate |

## Shipped state: v0.33.6 (candidate, 2026-11-11)

Source checks on branch `fix/audit-1111`. Publication rows are added by the release receipt
in HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| MS-1, MS-2 | SKILL.md, README and `distribution.md`'s shadow rule say a family member updates only through `npx --yes sshlg-skills@latest update`; the per-channel commands are for standalone skills | `grep -n "sshlg-skills@latest update" plugins/make-skill/skills/make-skill/SKILL.md README.md plugins/make-skill/skills/make-skill/references/distribution.md` | observed, source candidate |
| MS-3 | no live text tells anyone to create or paste an `NPM_TOKEN`; `release.yml`'s publish step carries no `NODE_AUTH_TOKEN` | `git grep -n -e NPM_TOKEN -e NODE_AUTH_TOKEN -- plugins SKILL-CARD.md CONTRIBUTING.md .github` prints only lines that say the token is gone | observed, source candidate |
| MS-7 | SKILL.md body under its working limit | `audit_skill.py --house plugins/make-skill/skills/make-skill`: 0 GAP, 19 PASS, body 4515/4750 tokens (4631 before) | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state: v0.33.5 (candidate, 2026-10-27)

Source checks on branch `waves/1027-make-skill-m`. Publication rows are added by the release
receipt in HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| B-285 head | skill-search's description names its subject within its first 57 characters, still opens with "Use when" and stays under 300 characters | `python3 plugins/make-skill/skills/make-skill/scripts/audit_skill.py --house plugins/make-skill/skills/skill-search`: 0 GAP, 18 PASS (294 characters) | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state: v0.33.4 (candidate, 2026-10-27)

Source checks on branch `waves/1027-make-skill`. Publication rows are added by the release
receipt in HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| B-211 apply_patch | an `apply_patch` that adds, updates or moves onto a broken `SKILL.md` (absolute, relative to the payload `cwd`, or with the patch in `tool_input.input`) returns advice; two broken skills in one patch are named in one message | `python3 test/hook_test.py`: 17 ok; against 0.33.3's hook, 5 of the apply_patch cases fail | observed, source candidate |
| Silent paths | a clean `SKILL.md`, an unrelated path, a deleted `SKILL.md`, malformed payloads and no python3 on PATH print nothing and exit 0 | `python3 test/hook_test.py` | observed, source candidate |
| Claude shapes | `Write`/`Edit` cases unchanged | `python3 test/hook_test.py`, and CI's "Hook is silent unless a SKILL.md was written" step | observed, source candidate |
| Trigger | `## Triggers` holds «проверь скилл по стандарту» on one line; eval q23 validates | `grep -n "проверь скилл по стандарту" plugins/make-skill/skills/make-skill/SKILL.md`; `python3 test/evals_validate.py` (23 trigger cases) | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state: v0.33.3 (candidate, 2026-10-26)

Source checks on branch `fix/description-target-300`. Publication rows are added by the release
receipt in HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| B-257 target | every live statement of the description target says 300; the soft cap 500 and spec cap 1024 are unchanged | `git grep -n "400" -- plugins cursor README.md CONTRIBUTING.md test/validate.py test/evals` prints only the 2026-10-20 history (`authoring.md` *The description budget*, one comment in `audit_skill.py`) | observed, source candidate |
| Constants agree | `DESC_TARGET` (`audit_skill.py`) and `DESC_TARGET_CHARS` (`test/validate.py`) are both 300; the parity table checks they match | `python3 test/validate.py` PASS | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state: v0.33.2 (candidate, 2026-10-25)

Source checks on branch `desc-budget`. Publication rows are added by the release receipt in
HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| B-255 (a) descriptions | both descriptions at or under 300 characters, hub measure | make-skill 470 to 290, skill-search 397 to 297; the hub's `node test/advertised_check.js --member make-skill` ok (10 routed triggers) | observed, source candidate |
| Body budget | SKILL.md body inside the 4,750-token working limit after the `## Triggers` section | `python3 test/validate.py` PASS (~4,740 estimated tokens) | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state: v0.33.1 (candidate, 2026-10-24)

Source checks on branch `release/0.33.1`. Publication rows are added by the release receipt in
HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| FG-1 member gate | `test/family_gate.py`, the hub's canonical member gate with its shared-mechanism declaration, runs in `npm test` with `--self-test` | `python3 test/family_gate.py --self-test`: 3 of 3 plants caught | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state: v0.33.0 (candidate, 2026-10-20)

Source checks on branch `feat/description-budget`. Publication rows are added by the
release receipt in HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| DB-1 doctrine | the description rule (router, target 400, soft cap 500, 1024 hard) is stated wherever the 970 target was | `git grep -n "970" -- plugins cursor README.md CONTRIBUTING.md` prints only mentions of the retired rule as history (`authoring.md` *The description budget*, two comments in `audit_skill.py`); `SKILL.md`, `authoring.md`, `agent-skills-spec.md`, `retrofit.md`, `claude-code-plugin.md`, the template, the Cursor rule, the command and the agent carry the new rule | read, source candidate |
| DB-2 checks | the auditor WARNs past 500 without a GAP; the validator WARNs past 500 for every shipped skill and fails only past 1024 | `python3 test/checker_parity_test.py`: six new `ok` cases, `PASS: checker parity`; the local run of every `validate` job step from `validate.yml` prints PASS for all 18 | observed, source candidate |
| DB-3 own descriptions | `make-skill` 943 to 470 chars, `skill-search` 540 to 397; routed triggers kept | `audit_skill.py --house` on each: `DESC_BUDGET ... 470/500` and `397/500`, `0 GAP`; `node <hub>/test/advertised_check.js --member make-skill --root <checkout>` prints `ok: make-skill advertises all 10 routed trigger(s)` | observed, source candidate |
| Body budget | the rule fits the body working limit | `audit_skill.py --house`: `body is 4610/4750 tokens (tiktoken:cl100k_base)`; `test/validate.py` estimate under 4750 | observed, source candidate |
| Plugin gate | both strict validations | `claude plugin validate ./plugins/make-skill --strict` and `claude plugin validate . --strict` print `Validation passed` on Claude Code 2.1.299 | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |
| Publication, live | merged, tagged, released, on npm | PR #42 squash `7745e2c`; PR validate run 39368685229 success; annotated tag `v0.33.0`; release run 39368764122 success; `npm view @ssheleg/make-skill version` prints `0.33.0`, gitHead `7745e2c` | observed 2026-10-20 |

## Shipped state — v0.32.0 (candidate, 2026-10-19)

Source checks on branch `feat/feed-1019`. Publication rows are added by the release
receipt in HANDOFF once the tag, run and registry are read back.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| SC-1..SC-5 | `audit_skill.py --supply-chain` names each shape with file:line; near-misses stay clean; off by default | `python3 test/audit_regressions/sc-supply-chain.py` prints 14 `ok` and `all green`; the same file against the 0.31.2 auditor stops with `TypeError: audit() got an unexpected keyword argument 'supply_chain'` | observed, source candidate |
| plugin eval note | `claude plugin eval` behaviour on the installed host | `claude --version` prints `2.1.299 (Claude Code)`; `claude plugin eval --help` prints usage, exit 0; `claude plugin eval init --bare probe --eval-dir evals` in a scratch directory prints `Created evals/probe/prompt.md and evals/probe/graders/criteria.md`, exit 0 | observed 2026-10-19; no scored run |
| Codex chain | this repository's AGENTS.md chain is under 32 KiB, and the chain arithmetic has a self-test | `python3 test/validate.py` exit 0 with the new check and its self-test | observed, source candidate |
| Gate | whole suite | `npm test`, exit 0 | observed, source candidate |

## Shipped state — v0.31.2 (candidate, 2026-10-13; publication pending)

This section records candidate source checks only. The version heading is the
ledger's required namespace, not proof of an npm publication.

| REQ | What is checked | Evidence | Confirmed |
|---|---|---|---|
| FW01 source | Repository scan and exact residue-ledger exception | [FW01 receipt](runs/2026-10-13-fw01-temp-guard.md); independent review of eb978ea; merged PR35 at 712d960; genuine run 38335197073 at 9326341 | observed on source candidate, not a new model result |
| Packaging | Metadata/card/CHANGELOG agree on 0.31.2 | `python3 test/validate.py` → `PASS: make-skill structure valid (2 cursor rule(s))`, exit 0 | observed, source candidate |
| Publication | Annotated tag, release run, npm registry readback and umbrella pins | not performed in this preparation | pending |

## Shipped state — v0.31.1 (candidate, 2026-10-12)

Patch on top of the published v0.31.0. Measured on the branch `fix/0311` before the tag.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| Back-link message | `backlink_failure()` in `test/validate.py`: *no back-link to `<name>` — creating-fabric-agents routes packaging here; this skill names all three builders and handling-secrets in return*; an in-gate self-test asserts the parsed message names the missing skill, says `creating-fabric-agents routes packaging here` and does not say `the adapter skills route` | Self-test written first, run against the old wording → `FAIL … R25 self-test: the missing-back-link message misstates who routes to whom: mcp.md: no back-link to \`observatory-log:handling-secrets\` — the adapter skills route authors here …`. After the reword, planted: `fabric-agent-adapter:building-fabric-services` stripped to `building-fabric-services` in `references/mcp.md` → `references/mcp.md: no back-link to \`fabric-agent-adapter:building-fabric-services\` — creating-fabric-agents routes packaging here; this skill names all three builders and handling-secrets in return`; restored → `PASS` | **watched failing**, planted, then passed |
| MS-05 wording | CHANGELOG v0.31.1 corrects v0.31.0's "any receiver" | `temp_maker_hit()` extracted from `test/validate.py` and run on nine inputs: one receiver, none, one-line `as` import → hit; chained receiver, function reference, `getattr`, parenthesised multi-line import → `None`; `'''` block and trailing `#` comment → hit (read as code) | **observed**, local |
| Gate | All of the above | `npm test` → exit 0: `PASS: make-skill structure valid (2 cursor rule(s))`, evals `OK` x4, `PASS: plant_guard — 9 cases`, `PASS: checker parity — 20 cases`, `PASS: residue — 11 cases`, `PASS: installer — 11 case(s)`, `0 regression group(s) failed`; `claude plugin validate ./plugins/make-skill --strict` → `Validation passed` | **observed**, local |

## Shipped state — v0.31.0 (candidate, 2026-10-12)

Hub integration wave 4, packet W4-B (REQ R25, R27 authoring part, R28, R29). Measured on
the branch `w4/residue-evals` before the tag; nothing below is a published-artifact claim.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| MS-05 / R28 check | `check_temp_trees_go_through_the_residue_ledger(root)` in `test/validate.py`: refuses a bare `mkdtemp` or `TemporaryDirectory` call in any `test/**/*.py` except `residue.py` (and `test/evals/fixtures`), comments and docstrings not read; pattern assembled from parts; three in-gate negative controls run on every gate | Written BEFORE the fix and run on the unmodified tree: `python3 test/validate.py` → `FAIL`, six real bypasses named: `test/audit_regressions/adopt-m-01.01.py` line 69 (`tempfile.mkdtemp(`), `fix-ed-01.02.py` line 92, `fix-hk-04.py` line 75 (`tempfile.TemporaryDirectory(`), `fix-ms-01.01.py` line 47, `fix-ms-02.01.py` line 47, `fix-ms-02.02.py` line 52. All six now use `residue.workspace()`; `python3 test/validate.py` → `PASS: make-skill structure valid` | **watched failing**, then passed |
| MS-05 plant | A bare call planted in a test file is refused, by parsed line | `printf 'import tempfile\nd = tempfile.mkdtemp()\n' > test/zz_plant_test.py; python3 test/validate.py` → `test/zz_plant_test.py: creates a temp tree outside the residue ledger — 'tempfile.mkdtemp(' at line 2` (the asserted value is the match and line, not the exit code); plant removed, gate back to `PASS` | **planted**, then passed |
| MS-05 accounting | The six migrated files now report to the ledger | `npm run test:audit` prints `residue: this run left nothing — N temp tree(s) created, N removed` lines with N > 0 for the migrated files (for example 7, 5 and 39 created and removed), where those trees were invisible to the ledger before | **observed**, local |
| REQ-025 (v0.22.0 row 025) | The `never` row is closed for the property it named: this repository now has the check | the two rows above; the v0.22.0 row is history and stays as written | **observed**, local; `never` ends when v0.31.0 ships |
| R25 back-links | `references/mcp.md` § *When the skill's subject is a Fabric agent or service* names `fabric-agent-adapter:creating-fabric-agents`, `:adapting-projects-to-fabric`, `:building-fabric-services` and `observatory-log:handling-secrets`, each described from the target's own `SKILL.md` front matter (read against fabric-agent-adapter 0.20.0, the newest in `~/.claude/plugins/cache/passioncode/fabric-agent-adapter/`, 2026-10-12; only `creating-fabric-agents/SKILL.md:39` routes back to make-skill); `SKILL.md`'s protocol section points at it. No description grew | `check_backlinks_to_routed_skills` in `test/validate.py`. Planted: the `observatory-log:handling-secrets` reference removed from `mcp.md` → `references/mcp.md: no back-link to \`observatory-log:handling-secrets\``; restored → `PASS`. The first draft of the pointer pushed the `SKILL.md` body to ~4785 tokens against the 4750 working limit and the gate refused it; shortened to fit | **planted**, then passed |
| B-147 / R27 evals | `test/evals/skill-search/triggers.json`: 20 queries (10 should-trigger, 10 should-not), English and Russian in each class, a fixed 12/8 split with both classes and both languages in each half | `python3 test/evals_validate.py` → `OK: 22 trigger cases and 4 scenarios validate; 20 skill-search trigger cases validate (authored, not yet model-run)`; `--self-test` → `OK: negative self-test refused skill-search evals with no Russian positive`. That plant was first written too destructive (it dropped below the 16-query floor and was refused for the wrong reason) and failed the self-test; it now relabels the Russian positives instead | **authored, validated structurally, NOT model-run**: no model has been asked any of the 20 queries; the run is packet W4-C |
| Gate | All of the above together | `npm test` (now also runs `evals_validate.py` and its self-test) → exit 0: `PASS: make-skill structure valid`, evals `OK` x4, plant_guard 9, checker parity 20, residue 11, installer 11, audit regressions `0 regression group(s) failed`; `claude plugin validate ./plugins/make-skill --strict` → `Validation passed` | **observed**, local |
| Publication, live | v0.31.0 as published | read 2026-10-12 after release: `git cat-file -t v0.31.0` → `tag`, peeled to `5556e8877233b1f0b92ee4e0b69533358cfc0047`; release run [38241946211](https://github.com/ssheleg/make-skill/actions/runs/38241946211) created `2026-10-12T11:19:49Z`, conclusion `success`, head `5556e88`; `npm view @ssheleg/make-skill version` → `0.31.0` (`latest`); hub ssheleg/sshlg-skills `origin/main` tree pins `skills/make-skill` at `5556e88` since release 1.57.0 (`36a5b23`) | **observed**, published; REQ-025's `never` ends here |

## Shipped state — v0.30.1 (candidate, 2026-10-11)

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| FIX-family-update | `references/distribution.md` step 6 sends a family member through its launcher, a non-family plugin through `<plugin>@<marketplace>`, and keeps update-plus-prune for standalone skills | the step read after the edit; `npm test` | **observed** |

## Shipped state — v0.30.0 (2026-10-10)

Family round `FAMILY-ROUND-1010` (hub brief `docs/evidence/briefs/2026-10-10-family-round.md`
in ssheleg/sshlg-skills, REQ-4, REQ-6, REQ-9). Rows below were measured on the branch
`fix/family-round-1010` before the tag; the publication rows at the end were read after
release from the run, the tag and the registry.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| REQ-4 skill | `skill-search` skill: restate → decide → concepts → `toolkit --find` → open SKILL.md; `find`/`grep` fallback | `python3 plugins/make-skill/skills/make-skill/scripts/audit_skill.py plugins/make-skill/skills/skill-search --house` → `0 GAP, 18 PASS` (body 565/4750 tokens, description 540/970 chars, tiktoken cl100k) | **observed**, local |
| REQ-4 channels | Both installers install `skill-search`; Cursor rule `cursor/rules/skill-search.mdc`; the release smoke test asserts it lands | `node test/installer_test.js` → 11 cases PASS; planted (node installer writing elsewhere, `install.sh` copying make-skill only) → `skill-search/SKILL.md did not travel` in both channels | **planted**, then passed |
| REQ-4 version | Every shipped skill's `metadata.version` equals the release | `test/validate.py` sibling rule; planted `0.0.1` in skill-search → `version mismatch: plugins/make-skill/skills/skill-search/SKILL.md metadata.version='0.0.1'`; CI case `sibver` | **planted**, then passed |
| REQ-4 discovery | skills-CLI job compares the served set with the default branch's `plugins/*/skills/*/` | Not runnable locally (reads the published default branch); first exercised by the PR and post-merge push runs | NOT_RUN locally |
| REQ-9 reference | `references/claude-code-plugin.md` verified against Claude Code 2.1.296: *Changes through 2.1.296* table and *The skill listing budget* | Each row read 2026-10-10 from the CHANGELOG (raw `main`), release dates from `npm view @anthropic-ai/claude-code time`; skills/settings/hooks/plugins/mods pages fetched as Markdown; `claude plugin install --help` shows `--marketplace`; `claude plugin validate --json` prints `gatingHooks` and `advice` | **observed**, against source |
| Gate | All of the above together | `npm test` → exit 0 (validate, plant_guard 9, checker parity 20, residue 11, installer 11, audit regressions 0 failed); `claude plugin validate ./plugins/make-skill --strict` and `claude plugin validate . --strict` on 2.1.296 → `Validation passed`; `npm pack --dry-run` → 34 files incl. both new ones | **observed**, local |
| REQ-9 command | `/skill-audit` with no argument states its default in prose; `$ARGUMENTS` on its own line | Validator refuses a backticked `$ARGUMENTS` in `commands/*.md`; planted → `` `$ARGUMENTS` in backticks renders as an empty pair of quotes ``; CI case `cmdargs` | **planted**, then passed |
| REQ-6 tag | `release.yml` refuses a lightweight tag before publishing | Step present after `actions/checkout` in the `release` job; both workflows parse (`yaml.safe_load`); the step's logic run on a scratch repository: lightweight `v9.9.9` → `is a commit, not an annotated tag object`, exit 1; annotated `v9.9.8` → exit 0 | **planted**; first live run is this release's tag |
| REQ-4 discovery, live | The skills CLI serves both skills from the merged default branch | Release run 38076672521, job `validate / skills-cli-discovery` → `OK: skills-CLI discovery serves exactly the 2 shipped skill(s): make-skill skill-search`; the PR run before the merge read the old default branch → `1 shipped skill(s): make-skill` | **observed**, CI |
| REQ-6 tag, live | v0.30.0 is an annotated tag and the gate passed it | `git cat-file -t v0.30.0` → `tag`, peeled to `22be26d8d1f5594b23a897caecd5ad7cfda7a86e` (squash of #29); release job step → `v0.30.0 is annotated` | **observed** |
| Release | All six jobs of the tag's release run green | Run 38076672521 (selected by `headBranch == v0.30.0`): validate ×4, release, publish → `success`, head `22be26d8…`; smoke → `OK: released v0.30.0 installs cleanly via npx` | **observed**, published |
| Registry | npm serves 0.30.0 with the tag's bytes | `npm view @ssheleg/make-skill@0.30.0 version` → `0.30.0`; [registry receipt](releases/2026-10-10-make-skill-0.30.0/registry.json): `gitHead` = tag commit, downloaded tarball SHA-512 = registry integrity, all 33 non-manifest files byte-identical to `git show v0.30.0:<file>` (package.json compared by name+version — npm normalises it) | **observed**, canonical tarball |
| Installed | This machine's installed payload | Owned by the hub (re-pin, `npx --yes sshlg-skills@latest update`, payload comparison) | NOT_RUN here |

## Shipped state — v0.29.2 (candidate, 2026-10-09)

NOT_RELEASED. This section records candidate verification, not publication or
runtime acceptance. See [HC-4 evidence](host-compat/README.md).

| REQ | Prepared behavior | Evidence | Status |
|---|---|---|---|
| HC-capabilities | Capability detection replaces blanket Claude-only claims | Shipped `references/host-capabilities.md` and `agent-skills-spec.md`, dated primary sources | Independent review ACCEPT; see HC-4 evidence |
| HC-validator | Strict validation coverage is bounded by actual CLI behavior | `host-compat/claude-validation-probe.json`, Claude Code 2.1.296: valid 0, missing description 1, invented field 0 | Observed, local fixture |
| HC-gate | Structural and audit checks remain passing | Full `npm test` exited 0 on final candidate payload | PASS, local |
| HC-release | Source and registry | [Published receipt](host-compat/README.md#published-receipt--2026-10-10), exact commit and all 32 file hashes | Published; installed/model checks owned by hub |

## Shipped state — v0.29.1 (2026-10-09)

The initial rows below were measured on the release-candidate branch. The
parent subsequently released `2f5a1ad24c2145bcb72c601b3bd899f942a3acca`;
the appended post-release rows keep source, publication and installation
evidence separate.
The [SC-3 handoff](handoffs/2026-10-09-multiline-plain-yaml.md) records scope,
the exact parser commit and the independent reviewer receipt.

| REQ | Prepared behavior | How it was confirmed | Confirmed |
|---|---|---|---|
| SC3-Y1 | Plain descriptions may start on the next indented line and retain their full folded value | `python3 test/audit_regressions/sc3-multiline-plain.py` → zero failed groups; old parser failed the positive and full-length cases | **planted**, then passed |
| SC3-Y2 | Missing, empty, non-string and oversized descriptions still fail; maps and duplicate keys remain checked | Same regression's invalid-value and metadata/length groups | **planted**, then passed |
| SC3-Y3 | Unsupported forms report a parser limitation without false missing-field findings; no hard parser dependency | `python3 -S test/audit_regressions/sc3-multiline-plain.py` → exit 0; optional PyYAML oracle explicitly NOT_RUN | **observed** |
| SC3-Y4 | Existing checks remain green on parser commit `dfa8d06759455d2b384cefe5a1e186df9338f8ea` | `npm test` → exit 0; both `claude plugin validate … --strict` commands → `Validation passed`; parent `/root` independently reran the eight regression groups and three real reproductions | **observed**, locally |
| SC3-Y5 | Synchronized 0.29.1 metadata reached parent merge/tag review | Package, marketplace, plugin, skill metadata, skill card and top changelog; this row records the pre-release check | **prepared**, then released below |
| SC3-release | Release/tag and hosted release validation match the merged SHA | [Release receipt](releases/2026-10-09-make-skill-0.29.1/release.json): workflow 37939691841, six successful jobs, exact head `2f5a1ad24c2145bcb72c601b3bd899f942a3acca`; tag resolves to the same SHA | **observed**, published |
| SC3-registry | The exact published npm version carries the release bytes | [Registry receipt](releases/2026-10-09-make-skill-0.29.1/registry.json): exact `gitHead`, SHA-512 integrity and all 32 tarball files match the release commit; canonical URL became readable after initial 404s | **observed**, canonical tarball |
| SC3-native | Native Codex plugin files match the release source | [Native receipt](releases/2026-10-09-make-skill-0.29.1/native-codex.json): all 25 file hashes independently rechecked; post-upgrade model execution NOT_RUN | **observed**, filesystem equality only |

## Shipped state — v0.29.0 (2026-09-14)

Measured on the release-candidate tree before the tag exists. Source: the 2026-09-13
family audit — one hook key, ignored by the host in two repositories for six weeks.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| HK-schema | The auditor refuses a `hooks.json` key outside the set its level accepts | `test/audit_regressions/fix-hk-04.py`: a filter beside `matcher` is refused by name; the same filter on the handler passes; an invented handler key is refused; a manifest that does not parse is a GAP rather than a silence | **planted** — the fixture builds the exact shape that shipped in agent-sync 0.1.0–1.20.0 |
| HK-sets | Both key sets come from the host, not from prose | read out of `~/.local/share/claude/versions/2.1.270`: `Rt()` is `{matcher, hooks}`; the command handler is `{type, command, args, if, shell, timeout, statusMessage, once, async, asyncRewake}` plus `rewakeMessage`/`rewakeSummary`/`cloud` marked `@internal`; `references/host-capabilities.md` states both, and the regression asserts it states them | **observed** |
| HK-unchecked | What the check did NOT read is declared | a `prompt`/`agent`/`http`/`mcp_tool` handler passes with `handler type(s) … not checked` in the message — only the command handler's set was measured | **planted** — the fixture asserts the disclosure appears |
| HK-pycache | `BUNDLE_NESTED` stops reporting a byte-compile cache | `__pycache__` appears whenever a test imports a shipped module and is gitignored and npm-excluded in every member; three of them carried the gap | **planted** — the fixture creates one and requires no BUNDLE_NESTED |
| HK-family | The check is clean across everything it now covers | all 28 shipped skills in the nine members audited with this version: `0 GAP` each, `19 PASS` | **observed** |
| Gate | The whole suite on this tree | `npm test` EXIT=0 | **observed** |

## Shipped state — v0.28.0 (2026-09-10)

Measured on the release-candidate tree before the tag exists. Source: sherlock
external-v3 (13 findings), the enterprise handoff (PR #18), and the CI correction
the audit forced across the family.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| SH-regressions | Every sherlock finding assigned here closes with an executable regression | `test/audit_regressions/` holds 13 suites; `npm test` runs all of them and exits 0 | **observed** |
| SH-measure | The auditor no longer issues a token verdict from an ESTIMATE, and every member's CI measures | with no tokenizer the script falls back to chars/3.9, which overshoots prose carrying Russian and code: it gapped seven family skills — sheleg-design, seo-aeo-audit, task-pipeline, agent-evals, ux-flows, agent-sync, agent-orchestrator — every one of which is inside 4750 when measured (4730, 4685, 4691, 4374, 4607, 4693, 4309). The nine members now pin this version and `pip install tiktoken` before the audit step | **observed** — the estimate and the measurement disagreed on seven skills in CI, and the failing run printed `~4944` where the passing one printed `4830 tokens (tiktoken:cl100k_base)` |
| SH-enterprise | `references/enterprise.md` carries the dependency-closure and provenance material for adapting someone else's skill | the handoff branch merged clean; `audit_skill.py --house` → 0 GAP on this skill | **observed** |
| SH-budget | The row that points at it does not spend the budget it documents | the reworded row put the body at exactly ~4750 — the working limit this repo's OWN validator refuses ("a body at 99% of budget cannot absorb a correction") — and was tightened to ~4747 rather than waived | **planted** — the validator refused the tree at 4750 |
| Gate | The whole suite on this tree | `npm test` EXIT=0 | **observed** |

## Shipped state — v0.27.1 (2026-09-06)

Measured on the release-candidate tree before the tag exists. Source: family audit
2026-09-06, wave AUDIT-WAVE-0906 — two findings, the packed bytecode and the audit
vocabulary the umbrella's routing block promised but the description never advertised.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| AW-1 | The npm tarball excludes compiled Python: `"!**/__pycache__"` and `"!**/*.pyc"` in `files` — the shape `seo-aeo-audit`'s package.json already ships | confirmed against the residue rather than its absence: `python3 -c "import audit_skill"` regenerated `scripts/__pycache__/audit_skill.cpython-314.pyc` first, then `npm pack --dry-run 2>&1 \| grep -c pyc` → **0** and `… \| grep -c __pycache__` → **0** | **observed** |
| AW-2 | The description advertises "skill audit" / «аудит скилов» in its trigger enumeration, after the "сделай скилл" pair | auditor: `DESC_LENGTH … 943/1024`, `DESC_HEADROOM … 943/970`, `DESC_USEWHEN`, `DESC_RU` all PASS; both phrases checked as verbatim substrings of the front-matter description | **observed** |
| AW-3 | Every previously advertised trigger phrase survives verbatim — the umbrella's soundness fixture refuses a pin whose triggers lost their words | all fourteen quoted phrases of the v0.27.0 description asserted as substrings of the new one in a loop before the edit landed; the **54** trimmed characters came only from the prose tail (`Encodes …` onward) | **observed** |
| AW-4 | The auditor's `BUNDLE_NESTED` gap is gone and the body is untouched | `audit_skill.py --house` → **0 GAP, 15 PASS**; `BODY_HEADROOM` unchanged at ~4677/4750; `DESC_WHAT` at **582** chars beyond the triggers, still above the 60 floor | **observed** |
| AW-5 | The gate is green with the version moved on every surface that carries it | `npm test` → rc=0; 0.27.1 in `package.json`, `plugin.json`, `marketplace.json`, SKILL.md `metadata.version` and SKILL-CARD.md's Version row | **observed** |

## Shipped state — v0.27.0 (2026-09-05)

Measured on the release-candidate tree before the tag exists. One finding: the family's
standard-keeper asked WHEN nine times and WHAT never, which is the half of Anthropic's
guidance `B-76` quoted and nobody enforced.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| WH-1 | `DESC_WHAT` refuses a description that is an opener plus a trigger list | `Use when the user asks. Triggers - "делай" / "do it".` leaves **13** characters against a floor of 60, and the gap message states both numbers | **observed** |
| WH-2 | It is built on the PARSED description, which is why the refused prototype's failure does not return | that prototype read raw front matter, reported a **0-character** WHAT half for six skills and missed the opening clause of twenty, because several descriptions are `>-` block scalars a raw-text regex reads past | **observed** |
| WH-3 | The floor's margin is measured, not chosen | smallest honest WHAT half across the 28 shipped skills is **149** (`ux-audit`), largest **949** (`seo-aeo-audit`); a case asserts `DESC_WHAT_MIN * 2 < 149`, so raising the floor without re-measuring fails | **observed** |
| WH-4 | The rule finds no gap today, and that is stated rather than hidden | 28 of 28 pass; its worth is what the plants prove — watched refusing a WHEN-only description and watched going silent when the branch is disabled | **observed** |
| WH-5 | A case was reworded after being caught claiming another guard's work | it asserted the parsed-not-raw property, whose plant is caught by the existing `parse_frontmatter` folding case one layer up; it now claims only that both spellings reach the same verdict, that neither passes vacuously, and that the parsed value carries no newline | **observed** |
| WH-6 | The gate is green | `npm test` → rc=0, checker parity **17 cases** | **observed** |

## Shipped state — v0.26.0 (2026-09-01)

Measured on the release-candidate tree before the tag exists. Two harvest findings about
delivery rather than content: where a rule has to sit to exist, and what the negative half
of a trigger corpus is worth.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| HS-1 | `authoring.md` states the hard/soft channel split with both named failure modes | new section *Where a rule lives decides whether it exists*, listing the four soft channels that failed and the four hard ones that worked, plus the two specific failures — dependency-directory files rarely opened, and warning fields parsed past inside a payload whose data was used | **observed** |
| HS-2 | The consequence is stated as a placement rule an author can apply | *a rule that matters belongs in `SKILL.md` or a reference the body links* — **proximity is not loading** — and an error message named as a steering surface rather than an apology | **observed** |
| HS-3 | Progressive disclosure gains its performance half beside its budget half | ~**10%** better performance at lower token cost; **30–35%** CLI-login conversion to install; **18.1%** time-to-first-token reduction from moving templates inside the skill | **observed** |
| HS-4 | The trigger corpus's negatives carry the cost of deleting them | the *Trigger eval loop* step 1 now names the **~20%** triggering drop that preceded adding negatives back, and the **73% → 85%** routing accuracy with them — the argument that stops an author trimming the half with no visible payoff | **observed** |
| HS-5 | The body was untouched and the gate is green | auditor body **4677/4750**, unchanged from v0.25.2's displacement; `npm test` → rc=0. The one GAP reported locally is `scripts/__pycache__`, gitignored build residue from running the suite, absent on CI's clean checkout | **observed** |

---

## Shipped state — v0.25.3 (2026-08-31)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-50 | `references/authoring.md` no longer claims no eval runner exists: it names `claude plugin eval`, its case format, `--ablation with-without`, and the `--no-publish` default that otherwise pushes the report to claude.ai | `grep -c "there is no built-in runner" plugins/make-skill/skills/make-skill/references/authoring.md` → **0**; the same file carries `claude plugin eval <target>` and the case-format sentence | **observed** |
| R-51 | The replacement is a dated measurement rather than a second absence-claim: Claude Code 2.1.236, every `claude plugin eval` path prints ``plugin eval` is currently in early access`, writes nothing, exits 1 | measured this session — `claude plugin eval`, `claude plugin eval init --bare smoke`, `claude plugin eval . --no-publish --max-cost-usd 0.05` each printed that line with `rc=1` (checked with `>/dev/null 2>&1; echo $?`, **not** through a pipe, after a first reading through `head` mis-reported rc=0); `claude plugin eval init --bare` wrote no file into a scratch dir holding only `plugin.json`; no `eval`/early-access key in `settings.json`, `~/.claude.json` `cachedGrowthBookFeatures`, or the environment | **observed** |
| R-52 | The two derived statements are corrected: `distribution.md`'s layout comment no longer reads *"run by a human"*, and `retrofit.md` item 8 now demands evaluations have been **executed**, not merely exist | `grep -c "run by a human" plugins/make-skill/skills/make-skill/references/distribution.md` → **0**; `retrofit.md` item 8 reads "exist and have been executed" and points at the gated runner first | **observed** |
| R-53 | `THIRD_PARTY_CLAIMS` refuses a registered third-party claim that has lost its date, its re-check command, or itself | `python3 test/validate.py` → PASS on the real tree; three plants into copies (strip the date / reword the claim / remove the command) each refused, and each **for its own reason** — `no ISO date within 8 lines`, `no longer carries it`, ``without naming `claude plugin eval --help``` | **watched failing** |
| R-54 | Those three plants are in CI inside the existing *claims, budgets and runnable commands* step, so the documented group count is unchanged | `grep -c 'name: Negative self-test' .github/workflows/validate.yml` → **9**, keeping `CONTRIBUTING.md`'s "9 negative self-test groups" true; `python3 -c "import yaml; yaml.safe_load(open('.github/workflows/validate.yml'))"` parses; the three cases were run locally exactly as the step runs them, each asserting its expected substring | **watched green in CI** — run 33381218189 printed `OK: validator rejects 'tpcdate' with the right message`, and the same line for `tpcclaim` and `tpcproof`; the job's own greenness was not taken as the evidence, the three case lines were |
| R-55 | The generic detector was measured before being rejected, and the number is in the code | the rejected pattern flagged **10** lines across the shipped doctrine with roughly half legitimate (`host-capabilities.md` fallback rows); the count and the reasoning sit in the comment above `THIRD_PARTY_CLAIMS` in `test/validate.py` | **observed** |
| R-56 | The full gate is green and the **body** of `SKILL.md` is untouched, so the 73-token headroom MSK-04 bought is not spent — only its front-matter `metadata.version` moves, which the validator demanded and which costs no body budget | `npm test` → `rc=0`, 16 PASS/ok lines, residue lines all `nothing`; `git diff -- .../SKILL.md` shows one changed line, the version; the auditor's `BODY_HEADROOM` is unchanged from v0.25.2's ~4677/4750 | **observed** |

## Shipped state — v0.25.2 (2026-08-31)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-46 | The eval suite has a dated executed run: 22 trigger probes per model (haiku, sonnet) plus all 4 scenarios scored per line, with a Method section stating the harness, the one-probe limit, the routing-map contamination and the two non-compliant probes | `test/evals/RESULTS.md` carries the 2026-08-31 rows (haiku 22/22; sonnet 20/22 with q01/q10 named; scenario lines 24/35 and 31/35 with every missed line listed); `python3 test/evals_validate.py` → `OK: 22 trigger cases and 4 scenarios validate` — the stated counts are compared, not typed; the s01 artifacts were re-audited with `scripts/audit_skill.py` (sonnet repo: 10/10 lines, both `--strict` outputs quoted; haiku repo: `DESC_RU` GAP and missing marketplace-entry version found by inspection, not taken from the agent's report) | **observed** |
| R-47 | The discovery check SKILL.md demands runs in CI: `skills-cli-discovery` job asserts the skills-CLI listing for `ssheleg/make-skill` serves exactly one skill named make-skill | `.github/workflows/validate.yml` — its own job beside `claude-plugin-validate`; ANSI stripped before asserting; both failure branches print a remedy line. Not runnable on this machine (the umbrella's hygiene guard refuses the bare skills CLI on family members — the reason MSK-03 existed), so the confirming run is the PR's own CI, gated before merge | **planted in CI; watched green on the release PR** |
| R-48 | Body headroom restored by displacement: ~4742/4750 → ~4677/4750 tokens with the displaced material landing in `authoring.md` (Cyrillic budget measurement), `distribution.md` (six skeleton filenames in the layout tree), and pointers to the checklists that already carried the five-facts and machine-refresh sequences | `python3 plugins/make-skill/skills/make-skill/scripts/audit_skill.py plugins/make-skill/skills/make-skill --house` → `PASS BODY_HEADROOM … ~4677/4750`, 0 GAP; `grep -n "3408" plugins/make-skill/skills/make-skill/references/authoring.md` → one hit (the measurement lives there now); `python3 test/validate.py` → PASS | **observed** |
| R-49 | The MCP/A2A carve-out is stated at the References-table layer in both directions: the `mcp.md` and `a2a.md` rows name `agent-interop` (agent-stack) as the wire's home; the description is untouched (965/970) | `grep -c "agent-interop" plugins/make-skill/skills/make-skill/SKILL.md` → table rows plus the Protocol-connected section; auditor → `DESC_LENGTH 965/1024`, `DESC_HEADROOM 965/970` both PASS | **read** + **observed** |

## Shipped state — v0.25.1 (2026-08-30)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-43 | The same-name command rule keeps its default and enumerates the recorded family exception — dated 2026-08-30, listed member by member, with the accepted cost stated (the skill wins the trigger; the command is always-on token cost, possibly unreachable in the picker) | `grep -n "operator decision" plugins/make-skill/skills/make-skill/references/host-capabilities.md plugins/make-skill/skills/make-skill/references/retrofit.md cursor/rules/make-skill.mdc` → one hit in each: the rule itself, auditor checklist item 14, and the Cursor rule all carry the exception and its remedy path (*deliberate, recorded — no change needed*) | **read** |
| R-44 | Eval counts are compared, not typed: `RESULTS.md` and `SKILL-CARD.md` both say 22 where `triggers.json` holds 22, and two validators keep it that way | `python3 test/evals_validate.py` → `OK: 22 trigger cases and 4 scenarios validate`; `python3 test/evals_validate.py --self-test` → `OK: negative self-test caught a planted off-by-one count and refused a claim-free RESULTS.md` | **planted** + **observed** |
| R-45 | Both new guards were watched failing against the real defect before the numbers were corrected — not only against a plant | with the old prose still in place: `python3 test/evals_validate.py` → `GAP: RESULTS.md: claims 20 queries in triggers.json where the artifact holds 22` (exit 1); `python3 test/validate.py` → `FAIL … SKILL-CARD.md: claims 20 where the repo has 22 (queries in test/evals/triggers.json)` | **planted** |

## Shipped state — v0.25.0 (2026-08-29)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-40 | Both installers refuse to write a plain copy over an installed plugin, reading `installed_plugins.json` from the target home, with a non-zero exit and the remedy naming the spec from the JSON | `node test/installer_test.js` → `PASS: installer — 11 case(s)` with `residue: this run left nothing — 11 temp home(s) created, 11 removed`; the plugin-present cases assert exit `3`, the `claude plugin update make-skill@<marketplace>` line, and that `~/.claude/skills/make-skill` was not created | **planted** + **observed** |
| R-41 | The suite fails against the pre-fix installers, so the guard has been watched failing | `git stash push bin/make-skill.js install.sh` → `node test/installer_test.js` → `FAIL: installer — 6 case(s) red` (every plugin-present and exit-code case, and the update-line case) → `git stash pop` → green again | **planted** |
| R-42 | The canon names the fail-open class it replaces | `references/distribution.md`, "The installer must refuse the shadow it documents": a presence check keyed on the `marketplaces/` dir alone that exits 0 — this repository's own shipped behaviour until this release — plus the 2026-08-29 telegram-dev reproduction as the incident line | **read** |

## Shipped state — v0.24.0 (2026-08-28)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-38 | The plugin reference describes the sources Claude Code actually supports | re-read against 2.1.236; `archive`, `command`, entry-level `headersHelper`, `metadata.pluginRoot` and `"skills": ["."]` were absent and are now present, each with the version that introduced it | **observed** |
| R-39 | An installer states how the next version arrives | `known_marketplaces.json` read on one machine: 2 of 20 marketplaces carry `autoUpdate`, and both were installed by a third-party tool rather than by `claude plugin marketplace add` | **observed** |

## Shipped state — v0.23.5 (2026-08-27)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-37 | The `skills.sh` badge and the canonical `homepage` reach the package page, not only `main` | npm serves README and metadata from the last **publish**; both landed on `main` in the previous cycle and the published package still showed a badge-less README and a GitHub homepage. Re-read from the registry after this release | **observed** |

## Shipped state — v0.23.4 (2026-08-26)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-36 | Both shared validator headers explicitly state that this repository has no divergence from the umbrella mechanism | the umbrella structural validator requires `# diverges:` beside every `# shared-mechanism:` declaration | **observed** |

## Shipped state — v0.23.3 (2026-08-26)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-35 | Both copied public-contract validators name their umbrella-owned shared mechanism | the umbrella structural validator refuses the nine-file family when the header is absent | **observed** |

## Shipped state — v0.23.2 (2026-08-26)

Measured on the release-candidate tree before the tag exists.

| REQ | What ships | How it was confirmed | Confirmed |
|---|---|---|---|
| R-33 | The public contract, eval fixtures, and social-preview dimensions are checked in the same gate as the skill | `SKILL-CARD.md`; `python3 test/evals_validate.py`; `python3 test/evals_validate.py --self-test`; `python3 test/social_preview.py` | **planted** + **observed** |
| R-34 | Downstream repositories can pin the house auditor to an immutable revision | all member workflows use commit `991cbb415be3e856f05c974e631423df552883e3` and invoke `audit_skill.py --house` | **read** |

## Shipped state — v0.23.1 (2026-08-25)

Measured on the tree this release tags, at `44c22f5`, before the tag existed — which is the
only order available, since the tag cannot precede the commit that bumps to it.

| REQ | What shipped | How it was confirmed | Confirmed |
|---|---|---|---|
| R-31 | `test/residue.py` tags each workspace with the process group that made it, so the gate-wide scan answers for ONE run | the scan read the shared `$TMPDIR` by prefix and failed on two things that are not this run's leak: another session's trees, and a tree a FAILING case kept on purpose. Demonstrated on identical state — a planted foreign tree makes the old logic FAIL and the new suite pass while printing what it excluded | **planted** + **observed** |
| R-32 | The split is a pure function with fixtures in both directions | `strays_for_run()` — a foreign tree is not reported, a tree tagged with this run and unaccounted for still is, and `workspace()` is asserted to embed the tag so the two fixtures cannot pass against a tag no directory carries | **planted** |

## Shipped state — v0.23.0 (2026-08-20)

Measured on the tree this release tags, at `34d35ab`, before the tag existed — which is the
only order available, since the tag cannot precede the commit that bumps to it.

| REQ | What shipped | How it was confirmed | Confirmed |
|---|---|---|---|
| REQ-026 | The ledger can no longer say *unshipped* over a release commit | `check_the_ledger_matches_what_shipped` + four plants, each watched at **exit 1**; it refused the row documenting itself once, because only `*"…"*` counts as a citation to it | **planted** + **observed** |
| REQ-027 | The pile figure carries its measurement date and its split | recounted **2688 directories, 83.6 MB**, and split at the fix's commit time: **0** `planted/` and **0** `repo/` trees after it against **784 of 2592** plant-guard trees, so the scoped claim holds by timestamp rather than by two samples a minute apart | **observed** |
| REQ-028 | The MS-01 referral is discharged, and recorded as observed rather than claimed | `grep -c 'tempfile.mkdtemp()'` → **0** in all four repositories that shipped the identical fixture (`sshlg-skills` `b371301`, `seo-aeo-audit` `c859cba`, `agent-stack` porting `test/residue.py` from here) | **observed** |
| REQ-025 | *Not shipped.* `residue.report()` sees only what `workspace()` handed out, so a re-introduced bare `mkdtemp` prints *left nothing* over a live leak — watched happening in `agent-stack` before its port | the closing mechanism exists in `agent-stack`; bringing it back here is a code change this release did not make | **never** |

## Shipped state — v0.22.0 (MS-01, re-confirmed on the released artifact 2026-08-20)

**Shipped.** `@ssheleg/make-skill@0.22.0` on npm, tag `v0.22.0` released
2026-08-19T19:27:15Z, and `fc25f4a` — the release commit — is `HEAD`. Every row below was
**re-run against that artifact** on 2026-08-20, not promoted on the strength of having been
green on a working tree: `git archive v0.22.0` into a clean tree, then all four gate
commands —

| command | printed | exit |
|---|---|---|
| `python3 test/validate.py` | `PASS: make-skill structure valid (1 cursor rule(s))` · `residue: this run left nothing — 0 temp tree(s) created, 0 removed` | **0** |
| `python3 test/plant_guard_test.py` | `PASS: plant_guard — 9 cases` · `residue: … 8 created, 8 removed` | **0** |
| `python3 test/checker_parity_test.py` | `PASS: checker parity — 14 cases` · `residue: … 8 created, 8 removed` | **0** |
| `python3 test/residue_test.py` | `PASS: residue — 8 cases` · `residue: … 2 created, 2 removed` | **0** |

and the three `find` counts taken before and after that run were **identical**, with `0`
directories matching `make-skill-test-*` left behind. The shipped artifact leaks nothing.

**MS-03: until 2026-08-20 this section was headed *"Unshipped — `main` at `16a9682`, no
release cut"* and said *"the artifact on npm is still `0.21.0` and does not contain any of
it"*.** Both were true when written and false from the moment v0.22.0 was cut — which was
before this paragraph was ever re-read. Every row below still carries the status it was
measured with; what changed is the artifact they were re-confirmed against, and that is
recorded rather than back-filled.

Closes board row **MS-01** (`docs/evidence/backlog.md`), which arrived from the
Proof-of-Done conformance audit as requirement **M-49**: *a run produces more than a
diff, and Proof of Done records what remains.*

| REQ | Requirement | Verified by | Result | Status |
|---|---|---|---|---|
| 017 | Every temp tree the suites create is gone after a passing run | `python3 test/residue_test.py` — case 1 asserts the path itself no longer exists; two more run the real suites as processes in an isolated `$TMPDIR` and read the directory afterwards | `PASS: residue — 8 cases`; both suites leave `[]` in their own `TMPDIR`, where the pre-fix code left 8 entries each | **verified on v0.22.0** |
| 018 | The new assertions fail against the pre-fix code | `git stash push test/checker_parity_test.py test/plant_guard_test.py` then `python3 test/residue_test.py` | `FAIL: 2 of 8` — *"plant_guard_test left 8 entr(y\|ies) in its TMPDIR"* and the same for `checker_parity_test`; green again after `git stash pop` | **verified on v0.22.0** |
| 019 | A failing case keeps its tree, named, with its remedy | the same red run, reading its own residue line | `residue: 2 of 2 temp tree(s) KEPT`, each path followed by the case that owns it and a `rm -rf` naming both — the failure path demonstrating itself rather than being described | **verified on v0.22.0** |
| 020 | A crash that is not an `AssertionError` still reports and still keeps | `test/residue_test.py` case 4 — a child interpreter raises `RuntimeError` after taking a workspace | non-zero exit, the tree survives, `KEPT` printed: the report is wired to `atexit`, so no exit path skips it | **verified on v0.22.0** |
| 021 | Every gate command says what it left, `nothing` included | `npm test` | four `residue:` lines — `0 created, 0 removed` (validator), `8/8`, `8/8`, `2/2` — and exit `0` with `PASS` from all four commands, 9 + 14 + 8 cases | **verified on v0.22.0** |
| 022 | The pre-existing pile was counted and left alone | the three `find` commands quoted in `test/residue.py`'s docstring, run before the fix and again after | **1888 directories, 47.3 MB as sampled 2026-08-19** (60 `planted/`, 36 `repo/`, 1792 plant-guard trees). **MS-04: that is a dated sample, not a current state, and the two halves of it behave differently — see REQ-022a.** `0` trees carrying the `make-skill-test-` prefix remain | **verified on v0.22.0** |
| 022a | Which half of the pile this repository is answerable for, split by the fix's own commit timestamp | `find "$TMPDIR" … -newermt "$(git log -1 --format=%cI 16a9682)"`, i.e. after 2026-08-19T13:55:15+02:00, when the fix landed | **Recounted 2026-08-20: 2592 plant-guard trees (30.4 MB) + 60 `planted/` (0.6 MB) + 36 `repo/` copytrees (52.6 MB) = 2688 directories, 83.6 MB.** The split is the finding: **0** `planted/` dirs and **0** `repo/` copytrees were created after the fix — both frozen at 60 and 36 across every sample since — while **784 of the 2592** plant-guard trees were, none of them this repository's. Stronger than the *two samples a minute apart* REQ-023 rested on: a timestamp comparison, and running the whole shipped gate on 2026-08-20 moved all three counts by exactly **0** | **verified on v0.22.0** |
| 023 | The plant-guard trees are ambiguously owned, so they stay | `find` for `test/plant_guard_test.py` across the family, then `grep -c 'import residue'` and `grep -c 'tempfile.mkdtemp()'` in each | Four repositories shipped the identical fixture — this one, `sshlg-skills`, `agent-stack`, `seo-aeo-audit`, each `tempfile.mkdtemp()` at line 34 — so no plain `tmpXXXXXXXX` tree can be attributed to any one of them, and `manifesto.md:366` says ambiguously owned state is reported and left alone. **MS-02 is now closed across the family, and not by this repository** — see REQ-024 | **verified on v0.22.0** |
| 024 | MS-02, the referral: which repositories still leak | the same survey re-run 2026-08-20, plus `git log -1 --format='%cI %s'` on each fixing commit | **None. All four now route every temp tree through a `residue` ledger** — `grep -c 'import residue'` → 1 and `grep -c 'tempfile.mkdtemp()'` → 0 in every copy of `test/plant_guard_test.py` in the family. Closed by three different agents, not by this one: `sshlg-skills` at `b371301` (2026-08-20T01:11:45+02:00, *"the suites left 2536 temp trees on this machine and never said so"*), `seo-aeo-audit` at `c859cba` (2026-08-20T01:31:48+02:00), and `agent-stack` in this session's own AG-06 commit — which **ported** this repository's `test/residue.py` rather than reinventing it, and then found the hole the port leaves: a bare `mkdtemp` bypass still passes and still prints *left nothing*. See REQ-025 | **verified** |
| 025 | What the referral being closed does NOT close | read `agent-stack/test/validate.py` (`check_temp_trees_go_through_the_residue_ledger`) against this repository's `test/` | **`residue.report()` accounts only for trees `workspace()` handed out, so a bare `mkdtemp` anywhere in a suite is invisible and the ledger prints `left nothing`.** `agent-stack` closed that with a source check over its own `test/*.py`; **this repository has no such check**, so the property here rests on nobody re-introducing a bare `mkdtemp`. Board row **MS-05**, open | **never** |
| 026 | MS-03 has a guard, and it was watched refusing the exact state it closes | `check_the_ledger_matches_what_shipped` in `test/validate.py`, four plants run against a copy of this tree | All **exit 1**, each for its own reason: the section headed *"no release cut"* again → *"says 'no release cut' with no version beside it, and the CHANGELOG has released v0.22.0"*; the board back to *"local, unreleased"* → the same rule naming `backlog.md`; the newest `## Shipped state` lowered to v0.19.0 → *"the newest … section is v0.19.0 while v0.22.0 has shipped"*; and a section naming v9.9.9 → *"announces a release nobody cut"*. **`docs/evidence/` is exempt from the counted-claims sweep on purpose** — a past row may quote a past count — which is exactly how MS-03 survived, so the ledger has its own rule instead of being folded into that one. A `*"…"*` quotation is stripped before the rules run, or a row citing the sentence it replaced would be refused for recording the fix | **verified** |
| 027 | The four plants are in CI, and the documented group count still computes | added as cases to the existing *claims, budgets and runnable commands* step rather than as new steps, so `grep -c 'name: Negative self-test'` stays at **9** and `CONTRIBUTING.md:58-59`'s *"9 negative self-test groups"* (the claim wraps the line break) — a claim this validator itself compares — remains true. Each case asserts its own expected message, so a plant that starts failing for a different reason is caught. `python3 -c 'import yaml; yaml.safe_load(...)'` parses | **verified** |

**12 rows: 11 verified on the shipped artifact, 1 at `never`.** The one at `never` is REQ-025, and it is at `never` because the property it names has no check in this repository — not because nobody has run one.

### What these rows do not cover

- **The three sibling repositories — closed 2026-08-20, by other agents.** They leaked
  identically and were not this repository's to change; the referral is now discharged and
  REQ-024 names each fixing commit. Recorded rather than claimed as this row's work.
- **This repository has no check that a temp tree went through the ledger.** `agent-stack`
  added one while porting `residue.py` here, after watching the ledger print *left nothing*
  over a re-planted leak. Board row **MS-05**, and REQ-025 is at `never` for it.
- **CI.** The gate was run locally; `.github/workflows/validate.yml` was not touched and
  no run exists for this commit, because nothing was pushed.
- **The validator's own plants.** `test/validate.py` gained residue accounting and
  nothing else; whether each of its rules has been watched failing is a separate row
  (deferred as MS-02) and is not claimed here.

## Shipped state — v0.20.0

Released: `@ssheleg/make-skill@0.20.0` (npm), tag `v0.20.0` (**annotated**).
CI on the tag: `validate` and `release` both `completed success`, read after the
push rather than assumed from it.

| REQ | Requirement | Verified by | Result | Status |
|---|---|---|---|---|
| 011 | Both checkers measure a multi-line YAML description at its real length | planted a description whose real length is 1392 chars as a plain multi-line scalar; ran the shipped auditor | before: `DESC_LENGTH … is 180/1024 chars` **PASS**; after: `GAP DESC_LENGTH … is 1392 chars, the maximum is 1024` | **verified** |
| 012 | An inline flow sequence fires `TOOLS_TYPE` | same fixture with `allowed-tools: [Read, Write]` | before: 0 gaps on that field; after: `GAP TOOLS_TYPE` | **verified** |
| 013 | `--house` applies the 4750 body working limit | `test/checker_parity_test.py` cases 9-11 | `BODY_HEADROOM` fires past 4750, is silent inside it, and is absent without `--house` | **verified** |
| 014 | The drift guard compares every shared rule, not one | three planted divergences: a constant deleted, a value changed, a key-set entry removed | all three refused, including the exact one that shipped (`BODY_TARGET_TOKENS not found`) | **verified** |
| 015 | No shipped skill's verdict changed | re-audited all 24 family skills before and after | identical; the one apparent difference was a `__pycache__` this run had just created | **verified** |
| 016 | The new suite fails against the pre-fix code | `git stash` the two checkers, run `test/checker_parity_test.py` | **9 of 14 red**, green again on restore | **verified** |

## Shipped state — v0.18.1, `main` at `ba01f8f`

Released: `@ssheleg/make-skill@0.18.1` (npm), tag `v0.18.1`.
CI: run `31753479647`, `validate` → `completed success`, 0 failed steps.

| REQ | Requirement | Verified by | Result | Status |
|---|---|---|---|---|
| 001 | The structural validator passes on the shipped tree | `python3 test/validate.py` | `PASS: make-skill structure valid (1 cursor rule(s))` | **verified** |
| 002 | Every guard has been watched failing against a planted defect | CI run `31753479647`, step-level conclusions of every `Negative self-test` step | **9 of 9 `success`**, 0 failed steps in the run | **verified** |
| 003 | The plant guard sees mode as well as content | `python3 test/plant_guard_test.py` | `PASS: plant_guard — 9 cases`, the first being the `chmod`-only incident that named the file | **verified** |
| 004 | The bundled auditor is clean on this repository's own skill | `python3 plugins/make-skill/skills/make-skill/scripts/audit_skill.py plugins/make-skill/skills/make-skill` | `0 GAP, 10 PASS`; body 313 lines / ~4742 tokens against a 500 / 5000 budget | **verified** |
| 005 | Version is synchronised across every surface | read back from `package.json`, `.claude-plugin/marketplace.json`, `plugins/make-skill/.claude-plugin/plugin.json`, the top `## vX.Y.Z` in `CHANGELOG.md` | all four → `0.18.1` | **verified** |
| 006 | A release cannot publish over a red suite | `grep -c workflow_call .github/workflows/validate.yml`; `grep -n` in `release.yml` | `workflow_call` 1; `uses: ./.github/workflows/validate.yml` at line 30, `needs: validate` at line 33 | **verified** |
| 007 | Both workflows are parseable by the parser GitHub uses | `yaml.safe_load` over `validate.yml` and `release.yml` | both parse | **verified** |
| 008 | The installer identifies itself and its version | `node bin/make-skill.js --help` | `make-skill installer v0.18.1` — the same number as the four surfaces above | **verified** |
| 009 | npm serves exactly the version this tree claims | `npm view @ssheleg/make-skill version` | `0.18.1` | **verified** |
| 010 | The tag exists at the released version | `git tag --sort=-v:refname \| head -2` | `v0.18.1`, `v0.18.0` — newest tag matches the shipped version | **verified** |

## What these checks do not cover

Named rather than left to be inferred, because a ledger that lists only its successes
reads as coverage it does not have.

- **The skill's advice, as advice.** Every row above is about the *artifact* — that it
  is structurally valid, budgeted, linked and released. Nothing here measures whether
  the doctrine in `SKILL.md` produces a better skill when an agent follows it. This
  bullet used to say *"The repository has no behavioural eval suite; `task-pipeline`
  has one and this does not"* — since then a suite was authored (`test/evals/`, 22
  trigger queries and 4 scenarios, shape-validated on every commit), but as of
  2026-08-30 it has **never been executed against a model** (MSK-01 on the board), so
  the coverage gap this bullet names is unchanged: still nothing behavioural.
- **The installer's effect on a real `~/.claude`.** REQ-008 reads its banner. CI runs
  the fresh / rerun-skip / `--force` paths against a fake `HOME`; that is exercised
  there and not re-confirmed here.
- **The nine negatives, one by one, locally.** REQ-002 reads their step conclusions from
  the CI run rather than re-running each. That is the honest description of what was
  looked at: a run's verdict, not nine local reproductions.
