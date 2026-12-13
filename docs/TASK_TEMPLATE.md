# Reusable AI Task Template — One Naija

Use this template with ChatGPT, Claude Code or Copilot Chat. Give all agents the same task statement and canonical docs to reduce divergence.

```text
You are working on One Naija. Follow the repository's AGENTS.md and the relevant canonical documents in docs/.

TASK
[Describe one small, testable outcome. Avoid asking for the whole application at once.]

CONTEXT TO READ
- docs/ONE_NAIJA_CONTEXT.md
- [Add only the task-relevant docs, e.g. SECURITY_PRIVACY.md, DATA_MODEL.md, DESIGN.md]
- For public officeholder/directory/history work: docs/CIVIC_DIRECTORY.md

CONSTRAINTS
- Inspect the existing repository, package manager, framework version and implementation before proposing changes.
- Do not change architecture, schema semantics, authentication provider, data-retention policy or design tokens without explaining the conflict and proposing a decision.
- No paid services or unnecessary dependencies without approval.
- Do not use real NINs, real citizen data or production secrets.
- Do not hard-code public officeholders in UI components. Use sourced, reviewed and effective-dated directory records; never infer missing names or terms.
- Preserve strict RLS and derive user authority from the authenticated server-side profile.
- Follow the One Naija design system and WCAG 2.2 AA target.

BEFORE CODING
Return:
1. Your understanding of the outcome.
2. Files and migrations expected to change.
3. Security/privacy/data-integrity considerations.
4. Acceptance criteria and tests.
5. Any blocker or decision requiring approval.

IMPLEMENTATION
After the plan is accepted, implement the smallest complete vertical slice. Keep the diff focused. Add tests for permitted and denied behaviour. Update docs if behaviour or architecture changes.

VERIFICATION
Run the relevant checks that actually exist in the repo. Report exact commands and results. Distinguish passed, failed, skipped and not run. Do not claim a test or audit happened if it did not.

FINAL RESPONSE
Summarise what changed, important files, migrations, tests run, known limitations and any follow-up decision required.
```

## Useful review-only prompt

```text
Do not modify files yet. Review this proposed change against AGENTS.md and the relevant One Naija specifications. Identify product, security, RLS, privacy, accessibility, performance, cost and maintainability risks. Prioritise blocking issues and cite the exact file/section that conflicts. Suggest the smallest safe correction and the tests needed.
```
