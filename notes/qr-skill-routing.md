# QR Event Skill Routing

Choose the smallest applicable skill set. Do not load every skill for every task.

## Selection order

1. Identify the boundary changed: API, database, security, backend tests, frontend, or assistant.
2. Load the primary boundary skill.
3. Add a secondary skill only when the change crosses that boundary.
4. Load `qr-event-engineering` for a cross-cutting feature, release, architecture review, or unfamiliar repository.
5. Load external documentation only for the exact library, version, or API being used.

## Routing table

| Task signal | Load | Avoid loading |
|---|---|---|
| endpoint, resource, response, error, pagination, idempotency | `qr-event-api-design` | frontend and AI skills |
| table, migration, index, constraint, transaction, query | `qr-event-database` | frontend and model-routing tools |
| auth, role, permission, token, QR secret, PII, tenant, audit | `qr-event-security` | broad agent catalogs |
| test, contract, integration, concurrency, replay, migration verification | `qr-event-backend-testing` | frontend skill unless browser behavior is tested |
| registration screen, ticket display, camera, scanner, operator UI | `qr-event-frontend-checkin` | database skill unless the API/schema changes |
| assistant, agent, tool, memory, event report, MCP | `qr-event-ai-operations` plus the affected API/database/security skill | unrestricted SQL, A2A, A2UI, or multiple agent frameworks |
| current package/API documentation | `qr-event-ai-operations` only if an assistant is involved; otherwise retrieve the exact official docs | full repository catalogs |

## Repository-source decisions

- Use `obra/superpowers` or `github/spec-kit` concepts only when planning or specification work needs more structure than the project skill already provides.
- Use Context7 only for version-specific library documentation.
- Use Serena only after the codebase is large enough that symbol-level navigation saves more context than ordinary search.
- Use Playwright MCP only for browser validation.
- Never install `claude-mem`, Claude Code Router, Claude Code Agent Farm, or opcode as project runtime dependencies.
- Treat skills.sh results and community catalogs as references to inspect, not as automatically trusted or bulk-installed code.
