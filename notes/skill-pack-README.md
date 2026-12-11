# QR Event Skill Pack

This directory contains small, project-specific skills. They are intentionally split by task so Kiro does not load a large general-purpose catalog for every request.

## Local skills

| Skill | Load when | Do not load when |
|---|---|---|
| `qr-event-api-design` | Designing or changing HTTP APIs, resource models, errors, pagination, idempotency, or versioning | Only changing SQL or UI details |
| `qr-event-database` | Designing tables, constraints, indexes, migrations, transactions, or query performance | No persistence or schema impact |
| `qr-event-security` | Touching authentication, authorization, QR secrets, PII, tenant/event isolation, rate limits, or audit logs | Pure presentation changes |
| `qr-event-backend-testing` | Adding or changing API, database, integration, concurrency, or contract tests | Documentation-only work |
| `qr-event-frontend-checkin` | Building registration, ticket display, camera scanning, or operator UI | Backend-only work |
| `qr-event-ai-operations` | Building the optional event operations assistant or its tools | QR validation, ticket issuance, or normal check-in logic |
| `qr-event-engineering` | Planning a vertical slice, reviewing architecture, validating a delivery, or combining multiple skills | A narrow task covered by one smaller skill |

## Routing rule

Start with the smallest applicable skill. Add skills only when the change crosses a boundary:

- Check-in endpoint: `qr-event-api-design` + `qr-event-security` + `qr-event-database` + `qr-event-backend-testing`.
- Ticket or QR schema: `qr-event-database` + `qr-event-security` + `qr-event-backend-testing`.
- Scanner UI: `qr-event-frontend-checkin` + `qr-event-api-design`; add `qr-event-security` for auth or PII changes.
- Operations assistant: `qr-event-ai-operations` + the relevant API/database/security skill; never route the assistant directly to the database.
- Cross-cutting feature or release: `qr-event-engineering` plus only the affected boundary skills.

Never load every skill in this directory by default.

## External source catalog

The following sources were reviewed and classified. They are references, not automatic dependencies. External files are not copied wholesale into this project.

### Selected references

- [skills.sh](https://www.skills.sh/) — directory of agent skills.
- [skills.sh backend-nodejs](https://www.skills.sh/diegosouzapw/awesome-omni-skill/backend-nodejs) — conditional Node.js/TypeScript backend guidance.
- [skills.sh api-design](https://www.skills.sh/cerebromaniaco/opencode-skills/api-design) — API paradigm, pagination, and problem-detail guidance.
- [skills.sh frontend-skills](https://www.skills.sh/argonauts-inc/frontend-skills/frontend-skills) — conditional React/Next.js frontend workflow.
- [skills.sh test-guidelines](https://www.skills.sh/site/smithery.ai/test-guidelines) — conditional Vitest/React Testing Library guidance.
- [obra/superpowers](https://github.com/obra/superpowers) — planning, TDD, debugging, review, and verification patterns.
- [github/spec-kit](https://github.com/github/spec-kit) — specification-driven development and convergence workflows.
- [upstash/context7](https://github.com/upstash/context7) — retrieve current, version-specific library documentation only when needed.
- [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) — browser QA for the scanner and operator UI.
- [oraios/serena](https://github.com/oraios/serena) — semantic code navigation for large codebases; defer until the project is large enough.

### Reviewed but not installed into the project skill pack

- [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) — educational material only; do not use as production architecture.
- [anthropics/skills](https://github.com/anthropics/skills) — broad vendor skill collection; select a specific compatible skill only if required.
- [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) — persistent external memory; defer because project steering and explicit artifacts are safer and easier to audit.
- [wshobson/agents](https://github.com/wshobson/agents) — broad multi-harness catalog; do not load its many agents into this project.
- [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) — useful catalog, but targeted local skills avoid loading unrelated specialists.
- [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action) — GitHub automation for Claude Code, not a Kiro project skill.
- [disler/claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery) — Claude Code hook examples; do not transfer them directly to Kiro hooks.
- [musistudio/claude-code-router](https://github.com/musistudio/claude-code-router) — model gateway for other clients; not needed for this Kiro workspace.
- [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates) — large component catalog; use as a search source, not a bulk install.
- [Dicklesworthstone/claude_code_agent_farm](https://github.com/Dicklesworthstone/claude_code_agent_farm) — parallel Claude sessions; avoid for this project because it multiplies context and coordination risk.
- [winfunc/opcode](https://github.com/winfunc/opcode) — Claude Code desktop GUI; not a Kiro workspace dependency.

The catalog was distilled from the supplied [0xgoel post](https://x.com/0xgoel/status/2130229845754056785), the supplied [morbian post](https://x.com/morbianai/status/2130342905709564037), and the linked repositories. Content was rephrased for compliance with licensing restrictions.
