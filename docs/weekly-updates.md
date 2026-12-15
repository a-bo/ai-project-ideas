## 2026-12-15

### Shipped

- Added the complete [AI Architecture Decision Record Reviewer](../ideas/ai-architecture-decision-record-reviewer.md) plan and its [Chinese short post](../content/2026-12-15-architecture-decision-reviewer.md).
- The proposed local-first MVP turns operator-selected ADR / RFC material and declared impact lists into pointer-backed observations, unverified declarations, conflicts, gaps, questions and default-not-approved manual actions.
- Defined import boundaries, seven modules, a normalized JSON record, nine implementation steps and A01–A10 acceptance conditions.

### Evidence boundary

- This is a documentation plan, not an architecture approval system.
- No real ADR/RFC, private repository, documentation system, model API, approval, ticket, code change, dependency scan, compatibility validation or rollout was read, created, changed or executed.

### Weekly snapshot

- ai-project-ideas: 3 open issues, 0 open pull requests.
- Snapshot source: GitHub connector, checked 2026-12-15. The available repository listing exposes the long-standing description conflict: repository metadata says 100+ while README says 35+; content authorization cannot change repository metadata.

### Next

- Implement a zero-dependency offline validator using fully synthetic ADR text and A01–A10 acceptance fixtures before considering any explicit local-file importer.
- Keep source selection, architectural approval, ticket creation and all changes human-controlled.

## 2026-12-14

### Shipped

- Added the zero-dependency [Feedback-to-Experiment Planner offline validator](feedback-to-experiment-planner-validator.md), a fully synthetic fixture, 10 acceptance tests and a [Chinese short post](../content/2026-12-14-feedback-experiment-validator.md).
- The validator requires an operator redaction confirmation, bounded source window and traceable feedback → theme → hypothesis → draft links. It rejects common PII/token patterns, unknown references, non-unknown coverage, approved experiments and unsupported outcome claims.

### Verified

- Node.js syntax check passed.
- The synthetic fixture returned `VALID_FOR_HUMAN_REVIEW_ONLY feedback_invoice_20261214 / 2 feedback items`.
- 10 acceptance tests passed.

### Boundary

- No real feedback, local business files, CRM, support system, analytics system, model API, outreach, experiment, feature flag or product metric was accessed or changed.

## 2026-12-07

### Shipped

- Added the complete [AI Feedback-to-Experiment Planner](../ideas/ai-feedback-to-experiment-planner.md) plan and its [Chinese short post](../content/2026-12-07-feedback-to-experiment-planner.md).
- The local-first MVP separates source-linked observations, candidate themes, counterexamples/coverage gaps, falsifiable hypotheses and human-approved experiment drafts.
- Defined import/PII boundaries, six modules, a normalized JSON record, eight implementation steps and A01–A10 acceptance conditions.

### Evidence boundary

- This is a documentation plan, not a feedback system or experiment platform.
- No real feedback, customer identity, CRM, support platform, analytics, model API, outreach, experiment, feature flag or product metric was read, changed or executed.

### Weekly snapshot

- ai-project-ideas: 1 star, 0 forks, 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 5 stars, 1 fork, 2 ordinary open issues, 1 unrelated open pull request.
- Snapshot source: repository state checked 2026-12-07; historical star/fork figures last verified 2026-12-02.

### Next

- Add fully synthetic A01–A10 fixtures and an offline validator before considering any explicit local-file import.
- Keep feedback access, outreach, experiment execution, rollout and priority decisions human-controlled.

## 2026-11-30

### Shipped

- Added a dependency-free [Database Migration Evidence Reviewer validator](database-migration-evidence-reviewer-validator.md), fully synthetic fixture, and ten acceptance tests for the [project plan](../ideas/ai-database-migration-evidence-reviewer.md).
- The validator requires one target environment, source-linked lower-case SHA-256 evidence, schema snapshot provenance, a non-executable-SQL marker, an explicitly undecided rehearsal record, and a rollback trigger, owner and approval reference.
- It rejects mixed environments, unknown or duplicate evidence, missing snapshots, executable SQL markers, token/connection-string-like text, and migration-complete claims.

### Verification

- `node validate-migration-evidence.mjs fixtures/migration.synthetic.json`: returned `VALID_FOR_HUMAN_REVIEW_ONLY dmr_orders_status_staging_20261130 / staging / 4 evidence items`.
- `node test/test.mjs`: 10 acceptance tests passed.

### Evidence boundary

- The fixture and tests are synthetic only.
- No database, schema, SQL, backup, rehearsal, migration, rollback, production data or credentials were read, changed or executed.

### Weekly snapshot

- ai-project-ideas: 1 star, 0 forks, 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 5 stars, 0 forks, 2 open issues, 0 open pull requests.
- Snapshot source: GitHub repository API checked 2026-11-27; issue/PR state rechecked 2026-11-30.

### Next

- Add JSON Schema and time-window fixtures before considering an explicit local selected-file importer.
- Keep database access, migration execution, backup, rollback and risk acceptance human-controlled.

## 2026-11-30

### Shipped

- Added a dependency-free [Database Migration Evidence Reviewer validator](database-migration-evidence-reviewer-validator.md), fully synthetic fixture, and ten acceptance tests for the [project plan](../ideas/ai-database-migration-evidence-reviewer.md).
- The validator requires one target environment, source-linked lower-case SHA-256 evidence, schema snapshot provenance, a non-executable-SQL marker, an explicitly undecided rehearsal record, and a rollback trigger, owner and approval reference.
- It rejects mixed environments, unknown or duplicate evidence, missing snapshots, executable SQL markers, token/connection-string-like text, and migration-complete claims.

### Verification

- `node validate-migration-evidence.mjs fixtures/migration.synthetic.json`: returned `VALID_FOR_HUMAN_REVIEW_ONLY dmr_orders_status_staging_20261130 / staging / 4 evidence items`.
- `node test/test.mjs`: 10 acceptance tests passed.

### Evidence boundary

- The fixture and tests are synthetic only.
- No database, schema, SQL, backup, rehearsal, migration, rollback, production data or credentials were read, changed or executed.

### Weekly snapshot

- ai-project-ideas: 1 star, 0 forks, 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 5 stars, 0 forks, 2 open issues, 0 open pull requests.
- Snapshot source: GitHub repository API checked 2026-11-27; issue/PR state rechecked 2026-11-30.

### Next

- Add JSON Schema and time-window fixtures before considering an explicit local selected-file importer.
- Keep database access, migration execution, backup, rollback and risk acceptance human-controlled.

## 2026-11-25

### Shipped

- Added the complete [AI Database Migration Evidence Reviewer](../ideas/ai-database-migration-evidence-reviewer.md) plan and its [Chinese short post](../content/2026-11-25-database-migration-evidence-reviewer.md).
- The proposed offline MVP separates operator-imported migration intent, schema summaries, impact lists, rehearsal summaries and rollback preparation into evidence-linked facts, blockers, human-review questions and manual actions.
- Defined a normalized record shape, six MVP modules, nine implementation steps and A01–A10 acceptance conditions for a single-environment review package.

### Evidence boundary

- This is a documentation plan, not a database migration tool.
- No real schema, SQL, database, backup, rehearsal, rollout, rollback, production data or credentials were read, changed or executed.

### Weekly snapshot

- ai-project-ideas: 1 star, 0 forks, 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 5 stars, 0 forks, 2 open issues, 0 open pull requests.
- Snapshot source: GitHub repository API, checked 2026-11-23; issue/PR state rechecked 2026-11-25.

### Next

- Implement A01–A10 as fully synthetic fixtures and a dependency-free validator before considering an explicit local-file importer.
- Keep all database access, migration execution, backup, rollback and risk acceptance human-controlled.

## 2026-11-23

### Shipped

- Added a dependency-free [Feature Flag Rollout Reviewer validator](feature-flag-rollout-reviewer-validator.md), a fully synthetic single-environment fixture, and ten acceptance tests for the [project plan](../ideas/ai-feature-flag-rollout-reviewer.md).
- The validator requires source-linked SHA-256 evidence IDs, a single environment, non-decreasing rollout stages, a positive observation window, a stop rule, a rollback owner, and observations linked to known stages.
- It rejects mixed environments, sensitive token/cookie-like text, invalid evidence IDs, stage regressions, and success/full-rollout wording.

### Verification

- `node validate-rollout-review.mjs feature-flag.synthetic.json`: returned `VALID rr_checkout_v2_staging_20261123 / staging / 4 evidence items / human review only`.
- `node test.mjs`: 10 acceptance tests passed.

### Evidence boundary

- The fixture and tests are synthetic only.
- No feature-flag service, remote configuration, monitoring, CI, Kubernetes, production data, approval, rollout, rollback or notification was read, changed or executed.

### Weekly snapshot

- ai-project-ideas: 1 star, 0 forks, 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 5 stars, 0 forks, 2 open issues, 0 open pull requests.
- Snapshot source: GitHub repository API, checked 2026-11-23.

### Next

- Add JSON Schema and finer time-window fixtures before considering an explicit local-file importer.
- Keep every remote action and risk-acceptance decision human-controlled.

## 2026-11-18

### Shipped

- Added the complete [AI Feature Flag Rollout Reviewer](../ideas/ai-feature-flag-rollout-reviewer.md) plan and its [Chinese short post](../content/2026-11-18-feature-flag-rollout-reviewer.md).
- The proposed offline MVP separates operator-imported configuration/plan facts, blocking gaps, human-review questions and manual actions; it rejects turning `recorded_not_decided` into a release-success claim.

### Evidence boundary

- This is a design document only. No remote flag, production metric, CI, Kubernetes, database or notification system was read or changed.
- No rollout, rollback, approval, deployment or health conclusion was executed or claimed.

### Weekly snapshot

- ai-project-ideas: 1 star, 0 forks, 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 5 stars, 0 forks, 2 open issues, 0 open pull requests.
- Snapshot source: GitHub repository API, checked 2026-11-18.

### Next

- Implement A01-A10 as synthetic offline fixtures before considering any controlled local import.
- Keep all production actions and risk acceptance explicitly human-controlled.

## 2026-11-11

### Shipped

- Added the dependency-free [CI evidence validator](../docs/ci-failure-evidence-validator.md), a synthetic incident fixture, and ten offline acceptance tests for [AI CI Failure Evidence Navigator](../ideas/ai-ci-failure-evidence-navigator.md).
- The validator requires one run ID, source-stamped SHA-256 evidence, evidence-linked observations and human-confirmed hypotheses; it rejects cross-run mixing, token-like text, invalid hashes, truncated-evidence root-cause claims, and automatic rerun/merge wording.
- Added a [Chinese short post](../content/2026-11-11-ci-failure-evidence-validator.md) based on the executed synthetic fixture.

### Verification

- `node test.mjs`: 10 acceptance tests passed.
- `node validate-ci-evidence.mjs ci-failure.synthetic.json`: returned `VALID ci-failure.synthetic.json`.

### Evidence boundary

- The executed tests use a synthetic fixture only.
- No real CI run or log was imported, no CI was run or rerun, and no source code, issue, pull request, workflow, or remote action was changed by the validator.

### Weekly snapshot

- ai-project-ideas: 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 2 open issues, 0 open pull requests.
- Snapshot source: GitHub connector, checked 2026-11-11. This connector response did not expose star or fork counters, so no new numerical star claim is made.

### Next

- Add controlled local import and redaction fixtures before evaluating any authorized read-only CI provider connector.
- Keep reruns, source changes, comments, and merges explicitly human-controlled.

## 2026-11-04

### Shipped

- Added the complete [AI CI Failure Evidence Navigator](../ideas/ai-ci-failure-evidence-navigator.md) project plan and its [Chinese short post](../content/2026-11-04-ci-failure-evidence-navigator.md).
- The proposed MVP accepts explicitly imported CI run/job/step summaries and log excerpts, then separates evidence-linked observations, hypotheses, and manual actions.
- Defined A01–A10 for same-run provenance, truncation and cancellation handling, sensitive-text redaction, and no-network synthetic fixtures.

### Evidence boundary

- This is a design document, not a connected CI assistant.
- No GitHub run or log was imported, no CI was run or rerun, and no source code, issue, pull request, or workflow was changed.

### Weekly snapshot

- ai-project-ideas: 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 2 open issues, 0 open pull requests.
- Snapshot source: GitHub connector, checked 2026-11-04. This connector response did not expose star or fork counters, so no new numerical star claim is made.

### Next

- Implement synthetic A01–A10 fixtures and an offline validator before considering a read-only CI provider importer.
- Preserve explicit human approval for all reruns, source changes, comments, and merges.

## 2026-10-30

### Shipped

- Added the dependency-free [upgrade evidence record validator](../docs/dependency-upgrade-navigator-record-validator.md), its synthetic fixture, and ten acceptance tests for the [AI Dependency Upgrade Navigator](../ideas/ai-dependency-upgrade-navigator.md).
- The validator enforces a narrow npm single-package record: evidence IDs, relative paths, SHA-256 format, evidence-linked claims, and truthful run-result fields.
- Added a [Chinese short post](../content/2026-10-30-dependency-evidence-validator.md) based on the executed offline tests.

### Verification

- node test.mjs: 10 acceptance tests passed locally on the included synthetic fixture.
- The fixture is intentionally needs_human_review and keeps npm test as not_run.

### Evidence boundary

- No real repository was scanned; no package was installed, changed, tested, committed, or submitted as a pull request.
- Passing this validator means only that a record matches the documented structural contract, not that an upgrade is compatible or ready to merge.

### Weekly snapshot

- ai-project-ideas: 1 star, 0 forks, 3 open issues, 0 open pull requests.
- awesome-embodied-ai-cn: 3 stars, 0 forks, 2 open issues, 0 open pull requests.
- Snapshot source: GitHub connector, checked 2026-10-30. Star counters reuse the latest verified 2026-10-23 snapshot because the current connector listing did not return repository counters.

### Next

- Add fixed collector fixtures before connecting a constrained repository reader to this validator.
- Keep installation, tests, commits, and merge approval as explicit human-controlled actions.

## 2026-10-26

### Shipped

- Added the complete [AI Dependency Upgrade Navigator](../ideas/ai-dependency-upgrade-navigator.md) project plan and its [Chinese short post](../content/2026-10-26-dependency-upgrade-navigator.md).
- The planned MVP is read-only: it normalizes upgrade intent, records manifest/lock/CI/use-site evidence, labels source gaps, renders a reviewable upgrade brief, and accepts manually imported command results.
- Defined ten acceptance scenarios (A01–A10), including missing lockfiles, unavailable official release notes, unrun tests, failed test-log import, and untrusted README text.

### Evidence boundary

- This is a design and implementation plan, not a working upgrade tool.
- No dependency installation, lockfile update, test, CI run, source-code change, pull request, or compatibility claim was performed.

### Next

- Implement offline A01–A10 fixtures and JSON validation before connecting to a real repository scanner.
- Keep execution, code changes, and merge approval outside the planning workflow.

# Weekly Updates

## 2026-11-09

### Shipped

- Added the complete [AI API Contract Drift Reviewer](../ideas/ai-api-contract-drift-reviewer.md) project plan and a [Chinese short post](../content/2026-11-09-api-contract-drift-reviewer.md).
- Defined an imported-data-only MVP that separates pointer-backed contract observations, human-review questions, coverage unknowns, and manual actions.
- Added a normalized record shape, six MVP modules, eight implementation steps, and A01–A10 acceptance conditions for OpenAPI 3.1 JSON as the first planned format.

### Evidence boundary

- This is a documentation plan, not a runnable API diff tool.
- No real contract was imported; no repository was scanned; no API was called; no SDK or code was changed; no compatibility outcome was verified.
- A future model adapter may draft only from existing evidence and cannot promote an unlinked claim into the observed layer.

### Next

- Implement synthetic OpenAPI fixtures and Schema validation before accepting real local inputs.
- Keep source imports, test execution, code changes, and merge approval explicitly human-controlled.


## 2026-09-23

### Shipped

- Added a dependency-free [generated-output validation boundary](../examples/github-profile-fact-layer/src/output-validator.mjs) to the runnable Profile Maker fact-layer example.
- A08 now checks a narrow JSON Schema contract: allowed fields, required evidence IDs, confidence values, unknown-evidence rejection, exactly one retry, and a deterministic manual-template fallback after a second invalid response.
- Added a [Chinese short post](../content/2026-09-23-profile-maker-schema-boundary.md) based on this code and its test scenarios.

### Verification

- `npm test`: 13 tests passed locally, including the two A08 paths and rejection of unknown evidence / extra fields.
- The validation module makes no network or model-provider request; tests use injected generator functions so the retry count is observable.

### Evidence boundary

- This is a runnable output-validation boundary, not an LLM integration or a complete Profile Maker MVP.
- No model API call, generated Profile README, web UI, cache, deployment, GraphQL Pinned query, or GitHub write was implemented by the example.

### Next

- Choose a model adapter, preserve its raw validation errors, and pass only schema-valid results to a rendering layer.
- Refresh GitHub CLI authentication, then reconcile the repository description from `100+` to the verified current `35+` claim.

## 2026-09-21

### Shipped

- Added a runnable, dependency-free [GitHub Profile Fact Layer](../examples/github-profile-fact-layer/README.md) for Node.js 18+.
- Implemented username validation, public profile collection, repository pagination, deterministic README preselection, normalized facts, rate-limit errors, conflict detection, and prompt-injection event recording.
- Added an explicit A01–A10 [acceptance matrix](../examples/github-profile-fact-layer/fixtures/acceptance-matrix.json): A01–A07, A09, and A10 are covered; A08 remains deferred because the model layer does not exist yet.
- Added a [Chinese short post](../content/2026-09-21-github-profile-maker-fact-layer-code.md) based on the shipped code and observed behavior.

### Verification

- `npm test`: 10 tests passed on Node.js 20.20.2.
- `git diff --check`: passed before publication.
- A real read-only run against public `a-bo` data returned 46 public repositories and 7 followers at observation time.
- The live run detected the existing `ai-project-ideas` repository-description `100+` versus README-lead `35+` conflict and returned `omit_from_generated_copy`.

### Weekly snapshot

- `ai-project-ideas`: 0 stars, 0 forks, 3 open issues, 0 open pull requests.
- `awesome-embodied-ai-cn`: 0 stars, 0 forks, 2 open issues, 0 open pull requests.
- Profile repository: 0 stars, 0 forks, 0 open issues, 0 open pull requests.
- Star delta since the 2026-09-18 snapshot: 0 across all three repositories.
- Snapshot source: public GitHub API, checked on 2026-09-21.

### Evidence boundary

- This is a runnable collection layer, not the complete Profile Maker application.
- No LLM call, generated Profile README, web UI, cache, deployment, authenticated Pinned query, or GitHub write was implemented.
- The live command read public GitHub data only; it did not change the inspected account.

### Next

- Add JSON Schema validation for facts and generated output.
- Implement A08 with one model-output retry and a deterministic fallback.
- Refresh GitHub CLI authentication, then change the repository description from `100+` to the verified current `35+` claim.

## 2026-09-18

### Expanded

- Added an implementation-oriented [MVP data contract and acceptance fixtures](ai-github-profile-maker-mvp-contract.md) for `AI GitHub Profile Maker`.
- Defined the public GitHub API scope, request budget, normalized snapshot, evidence-linked output, deterministic repo prefilter, conflict handling, and prompt-injection boundary.
- Added 10 acceptance cases covering pagination, missing data, rate limits, source conflicts, pinned-data gaps, untrusted README content, and invalid model JSON.
- Added a [Chinese short post](../content/2026-09-18-github-profile-maker-fact-layer.md) and [content index](../content/README.md).

### Weekly snapshot

- `ai-project-ideas`: 0 stars, 0 forks, 3 open issues, 0 open pull requests.
- `awesome-embodied-ai-cn`: 0 stars, 0 forks, 2 open issues, 0 open pull requests.
- Profile repository: 0 stars, 0 forks, 0 open issues, 0 open pull requests.
- Star delta since the 2026-09-11 snapshot: 0 across all three repositories.
- Snapshot source: public GitHub API, checked on 2026-09-18.

### Evidence boundary

- This update is a documentation design, not a runnable implementation.
- No application, automated test, GitHub API client, model call, or deployment was run.
- Public `a-bo` data was checked to create a dated example; dynamic values are not frozen test expectations.

### Next

- Implement the public-data collector and normalized schema in a standalone MVP repository.
- Convert A01–A10 into fixtures and automated tests before generating marketing claims.
- Reconcile the repository description (`100+`) with the README/index (`35+`) through GitHub repository settings.

## 2026-07-10

### Expanded

- Deepened `AI GitHub Profile Maker` from a short idea into a more buildable flagship spec.
- Added page flow, API design, input/output schema, prompt modules, and evaluation metrics.
- Deepened `AI README Generator` into a detailed developer-tool spec with repo context schema, API design, prompt modules, and README generation workflow.
- Deepened `AI Commit Assistant` into a structured CLI-oriented spec with diff analysis, commit generation, PR body, and changelog outputs.
- Deepened `MCP Practice CN` into a Chinese-first tutorial repo spec with runnable examples, permission design, and staged learning path.
- Deepened `API Agent Builder` into an OpenAPI-to-tooling spec with endpoint review, risk grading, and export flow.
- Added a July Chinese content plan to turn flagship ideas into weekly outward-facing posts.

### Why it matters

- This is the best candidate to turn from idea page into a real open-source MVP.
- It also connects directly with GitHub growth, personal branding, and developer-tooling audiences.
- `AI README Generator` strengthens the same GitHub-facing toolchain and gives the repo a second high-intent developer utility.
- `AI Commit Assistant` adds a lighter-weight CLI entry point to the same GitHub developer workflow.
- `MCP Practice CN` adds a tutorial-style Agent engineering entry point with stronger Chinese differentiation.
- `API Agent Builder` gives the Agent track a more enterprise-facing integration layer.
- The content plan makes the repo easier to operate as a real growth system instead of a static idea list.

### Next

- Turn `AI GitHub Profile Maker` into an implementation roadmap or standalone repo draft.
- Consider pairing `AI GitHub Profile Maker` and `AI README Generator` as a small GitHub growth tool suite.
- Consider extending the suite with `AI Commit Assistant` as the Git workflow layer.
- Consider using `MCP Practice CN` as the education/onboarding layer for the Agent side.
- Consider using `API Agent Builder` as the API integration layer for the Agent side.
- Sync the profile repository README so it matches the current `35+` idea count truthfully.
- Publish one Chinese post using this update as the weekly content hook.

## 2026-07-07

### Added

- 5 new detailed idea pages:
  - AI OSS Issue Triage Copilot
  - AI API Changelog Translator
  - AI Customer Interview Synthesizer
  - AI Compliance Doc Diff Checker
  - AI Sales Call Objection Mapper

### Updated

- Adjusted README headline from `100+` to `35+` to match current content truthfully.
- Added a `Start Here` section for new visitors.
- Added a `Weekly Updates` section in README.
- Updated `ideas/index.md` and category pages with the new entries.
- Added weekly maintenance cadence in `docs/roadmap.md`.

### Next

- Expand `AI GitHub Profile Maker` with schema, prompt, API, and page-flow details.
- Push total idea count from `35+` to `40+`.
- Turn one flagship idea into a real implementation repo.
