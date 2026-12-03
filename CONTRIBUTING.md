# Contributing to make-skill

Thanks for looking. This repo is small, has zero runtime dependencies, and every
check runs offline — you can verify a change completely in under a minute.

## What belongs here

`make-skill` encodes how agent skills are built, validated and shipped. The bar
for adding something to the canon is **evidence**: a rule earns its place after it
cost a real debugging round, and the entry says what broke and how you know.
Generic advice ("write clear instructions") gets cut — an agent already knows it,
and every token in `SKILL.md` competes with the user's actual task.

Especially welcome:

- **Gotchas** from shipping skills on any agent — a concrete symptom, the cause,
  the fix.
- **Spec drift**: the [Agent Skills standard](https://agentskills.io/specification),
  [Anthropic's platform docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview),
  the Claude Code plugin reference, MCP, and A2A all move — and they sometimes
  disagree. If a limit, field, or method name in
  `plugins/make-skill/skills/make-skill/references/` no longer matches upstream,
  a correction with a link to the current source is the most valuable PR there is.
- Support for a distribution channel that behaves differently from the documented
  five.

Please open an issue first for anything that changes a workflow's shape — the
canon is opinionated on purpose, and it's cheaper to discuss the opinion than the
diff.

## Running the checks

The validator is Python **stdlib only** — no virtualenv, no install:

```bash
python3 test/validate.py
```

Exit 0 prints `PASS: …`. Every failure names the file and the rule.

System docs and code comments are English (`python3 tools/lang/cyrillic_scan.py check .`, part of `npm test`); enable the staged-files pre-commit hook once per clone with `git config core.hooksPath .githooks`.

`npm test` is the gate proper — the validator, the eval-set validator and its self-test,
the four suites, then the audit regressions, in order:

```bash
npm test        # validate.py · evals_validate.py (+ --self-test) · plant_guard_test.py · checker_parity_test.py · residue_test.py · installer_test.js · test:audit
```

`test/installer_test.js` runs both installers against throwaway HOMEs — fresh,
rerun-skip, `--force`, and above all **plugin-present**: a fake HOME whose
`installed_plugins.json` declares the make-skill plugin must produce a refusal
(exit 3, remedy named, nothing written). That case was missing from every
member's CI until 2026-08-29, which is how nine installers shipped a
shadow-writer nobody had ever run against a plugin.

**Every one of those five commands ends by saying what it left on disk**, `nothing`
included, and that line is a check rather than a courtesy: until 2026-08-19 two of the
suites abandoned a copy of this repository in `$TMPDIR` on every run — 1888 directories,
47.3 MB — and no output anywhere said so. `test/residue.py` is the ledger they go
through. Read it before adding a test that writes outside the repository.

**A case that fails keeps its temp tree, deliberately.** A planted defect is debugged by
reading the tree it landed in, so cleanup on the pass path only would delete the evidence
exactly when you want it. The report names the path, the case that owns it, and the
`rm -rf` that ends it; a case that passes loses its tree at exit.

To run the entire CI suite locally exactly as GitHub does — validator, 9
negative self-test groups, installer functional tests against a throwaway `HOME`,
and YAML parsing:

```bash
python3 - <<'PY'
import yaml, subprocess, os, tempfile
d = yaml.safe_load(open('.github/workflows/validate.yml'))
env = dict(os.environ); env['HOME'] = tempfile.mkdtemp()
for s in d['jobs']['validate']['steps']:
    if 'run' not in s: continue
    r = subprocess.run(['bash','-c',s['run']], capture_output=True, text=True, env=env)
    print(('PASS' if r.returncode==0 else 'FAIL'), s['name'])
    if r.returncode: print(r.stdout[-800:], r.stderr[-800:])
PY
```

(That snippet needs `pyyaml`, which CI installs; the validator itself does not.)

## Rules the validator enforces

Fail these and CI stops you, so check them before pushing:

- **Version sync.** `.claude-plugin/marketplace.json`, `plugins/make-skill/.claude-plugin/plugin.json`,
  `package.json` and the top `## vX.Y.Z` entry in `CHANGELOG.md` carry the same
  semver, bumped together.
- **Spec-legal front-matter, by both rulebooks.** `name` matches its directory
  and the standard's charset, carries no angle brackets and no `anthropic`/
  `claude` (Anthropic's Skills API rejects those on upload); `description`
  ≤ 1024 chars (a WARN past the 500-char house soft cap, target 300, for every
  shipped skill), third person, no angle brackets; only fields from the spec or
  the Claude Code extension set present; the `SKILL.md` **body** under 500 lines
  and under 5000 estimated tokens — and under the 4750 **working limit**, so the
  canon keeps 5% headroom and the next correction is not a fight with this
  validator. The estimate is `chars / 3.9`, measured against cl100k rather than
  assumed; `claude plugin details` uses ~2.8 and always looks worse.
- **Reference files stay navigable.** Each one is linked from `SKILL.md`, opens
  with a `**Load this when:**` condition, and — past 100 lines — a `## Contents`
  list, because a partial `head` read is what an agent often gets.
- **Manifest conformance.** Both manifests carry `$schema` and only fields Claude
  Code recognizes, component paths are `./`-relative and stay inside the plugin,
  the marketplace name is not reserved, and nothing but the manifest sits in
  `.claude-plugin/`. A second CI job runs Anthropic's own checker —
  `claude plugin validate ./plugins/make-skill --strict` and
  `claude plugin validate . --strict` — which you can run locally if you have the
  `claude` CLI.
- **No stray `SKILL.md`.** One may exist only under `plugins/*/skills/*/` — the
  skills CLI installs every other one it finds as a real skill on every agent.
  Skeletons are named `*.template.*` and live in `skills/make-skill/assets/`,
  inside the skill directory: a `templates/` at the repo root reaches no agent
  through any channel, and the validator now says so.
- **Shipped host capabilities carry their fallback.** `SKILL.md` must keep the
  degradation contract; hook commands resolve through a quoted
  `${CLAUDE_PLUGIN_ROOT}` and carry a timeout; hook scripts are executable with
  a shebang; plugin agents may not declare `hooks`, `mcpServers` or
  `permissionMode`; every shipped script compiles and is executable.
- **The bundled auditor stays honest.** CI runs it against this skill (must be
  clean, house rules included) and against the nine-defect evaluation fixture
  (must name all nine).
- **Reference files must be reachable** from `SKILL.md`, one level deep, and no
  link may escape the skill directory (packagers ship that directory alone).
- **No relative links in `cursor/rules/*.mdc`** — those files get copied into
  other people's projects, where a relative link dangles. The `.mdc` must also
  not prescribe a layout the rest of the canon rejects: it is a fourth copy of
  the doctrine, and it drifted once already.
- **Claims about the repo must match the repo.** Counts of checklist items,
  reference files and CI self-test groups are compared to the artifacts they
  describe; `SKILL-CARD.md`'s version must equal `plugin.json`'s; every shipped
  `references/*.md` must appear in the README. A number typed by hand is an
  assertion, and each of these drifted before the rule existed.
- **No runnable command built from a path variable.** `${CLAUDE_PLUGIN_ROOT}` is
  substituted into skill/command/agent text and exported to hooks, but it is
  empty in the Bash tool — so it may not appear in `SKILL.md`'s body at all, nor
  inside a fenced command block in `commands/`, `agents/` or the templates. Ship
  the executable in `plugins/<name>/bin/`, which Claude Code puts on PATH.

- **The evaluation suite stays real.** `test/evals/triggers.json` keeps ~20
  queries with at least six near-miss negatives, and `test/evals/scenarios.json`
  keeps at least three behavioral scenarios whose `files` all exist. Fixtures
  live in `test/evals/fixtures/` and are never named `SKILL.md`.

## Evaluations

`test/validate.py` proves the evaluations exist and are well-formed; it cannot
run them. They are data, and the runner is you with an agent — see
[test/evals/README.md](test/evals/README.md) for the procedure, the 0.5 trigger
threshold, and the train/validation split. Run them before any release that
touches `SKILL.md` or a reference file, on every model you claim support for.

Changing the `description` without re-running `triggers.json` is the one edit
that silently degrades the skill: it can start firing on "review my pull
request" and stealing turns from every other skill installed.

## Adding a rule to the validator

Any new rule needs a **negative test**: a deliberately broken copy that must make
the validator exit non-zero. Add it to the matching step in
`.github/workflows/validate.yml`. A validator nobody has watched fail proves
nothing — this repo shipped a vacuous self-test for three releases and only found
out when the workflow was read line by line.

## Coordinating with other agents

`docs/AGENT_SYNC.md` describes how coordination is wired in this repository and
what it does **not** guarantee. It is generated from `.claude/agent-sync.json`:
read it before editing a file that config guards, and regenerate it with
`agent_sync.py setup` in the same change that alters the config.

## Commits and releases

Conventional commits (`feat:`, `fix:`, `docs:`, `chore:`). Releases are cut from a
`v*` tag by `.github/workflows/release.yml`, which is **off unless the repo
variable `RELEASE_ENABLED` is `true`** — forks decide for themselves. **The tag
publishes to npm too**, once `PUBLISH_NPMJS` is armed; a manual `npm publish` is
the fallback for a fork that has not armed it, never the normal path (see the
family section below).

You do not need to bump the version in a PR; say what changed and the maintainer
will fold it into the next release.


### The family catalogue moves with the release

`sshlg-skills` — the launcher that installs and updates the whole ssheleg family — pins every
member's version in its own `skills.json`. **A release that does not bump that pin is invisible.**
`npx sshlg-skills list` keeps reporting the previous version, `update` keeps installing it, and
anyone comparing their install against `list` is told the wrong number with nothing to reveal it.

So a release is not finished at `npm publish`:

```bash
# in ssheleg/sshlg-skills
#   1. bump this member's "version" in skills.json
#   2. move skills/<member> to the matching tag
#   3. bump the launcher's own version and changelog, commit
git push --atomic origin main vX.Y.Z   # its own release.yml publishes it
npx --yes sshlg-skills@latest list     # the new number must appear here
```

There is no manual `npm publish` step in any repo in the family. Every one of
them carries a `release.yml` whose `publish` job runs on a `v*` tag with
`PUBLISH_NPMJS` armed, authenticating through npm trusted publishing (OIDC) with
no npm token anywhere, and skipping the version when the registry already has it.

Since `sshlg-skills` v0.20.0 the drift itself is checked: `test/check_pins.py`
compares every pin against the registry and fails the build when one is
behind, so a forgotten bump is a red CI run on the first release rather than
an archaeology exercise on the fourth.

This is not hypothetical. On 2026-07-29 `agent-sync` 1.3.4 was on npm, installed everywhere, and
`list` still said 1.3.3 — so a project whose onboarding compares the running version against `list`
told every agent to update to a version it already had.

## Merging while hosted CI is unavailable

Hosted CI (GitHub Actions) is not running for this repository at the moment, so the required status checks are
switched off. A pull request is merged only when this repository's own checks were run locally on the pull request's
head and passed. The pull request records the command, its exit code and the commit SHA, and the merge is pinned to
that SHA (`gh pr merge --match-head-commit <sha>`). A check that did not run does not count as passing. The required
checks come back when hosted CI runs again.
