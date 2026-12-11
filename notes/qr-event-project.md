# QR Event Management Project Guidance

## Scope
Build an event-management system with attendee registration, ticket issuance, QR display, camera scanning, check-in, revocation, audit history, and an optional event operations assistant.

## Architecture defaults
- Keep QR operations deterministic and non-LLM. The scanner and check-in API are the source of truth.
- Put only an opaque ticket identifier and short-lived proof in the QR. Never put attendee PII in the QR.
- Make check-in idempotent and transactional. Record event, ticket, scanner, operator, timestamp, result, and reason in an audit log.
- Use a relational database and explicit server-side authorization. Do not expose raw SQL or broad mutation tools to an agent.
- Treat the AI assistant as an optional read-mostly operations layer. It must call allowlisted, parameterized tools and require confirmation for mutations.

## Repository guidance
Use only the smallest relevant slice of these repositories:

- `addyosmani/agent-skills`: workflow patterns only. Prefer spec, plan, build, test, review. Do not add it as an application dependency.
- `google-gemini/gemini-skills`: use the `gemini-api-dev` skill only if the project uses Gemini. Do not load unrelated media or live-3D skills.
- `google/adk-python`: choose this as the default agent framework if an AI operations assistant is needed and the backend is Python. Choose `google/adk-go` instead for a Go backend; never use both without a clear service boundary.
- `google/adk-samples`: reference one relevant recipe at a time; copy patterns, not the repository.
- `googleapis/mcp-toolbox`: use only for narrowly defined, read-mostly event-data tools. Keep scanner/check-in traffic on normal application APIs.
- `ChromeDevTools/chrome-devtools-mcp`: use during browser QA for scanner permissions, network failures, accessibility, and performance; it is not a production runtime dependency.

Do not add these to the MVP unless a requirement demands them:

- `a2aproject/A2`: only for independently deployed agents that must communicate across teams or services.
- `a2ui-project/a2ui`: only for genuinely dynamic, agent-generated UI. Prefer ordinary typed React screens for registration, tickets, and scanning.
- `google-gemini/genai-processors`: only for live or streaming multimodal workflows.
- `google/langextract`: only for importing structured event data from unstructured documents.
- `google-gemini/gemini-fullstack-langgraph-quickstart`: reference only if LangGraph is deliberately chosen; do not mix it with ADK by default.
- `google-agentic-commerce/AP2`: only when the product includes agent-mediated payments; ordinary ticket checkout does not require it.
- `google-gemini/gemini-cli` and `google/agents-cli`: coding/deployment helpers, not application dependencies. Use one workflow tool, not both.

## Context-efficiency rules
- Keep one canonical product spec, one data-model/API contract, and one short code map. Link to them instead of pasting repository documentation into prompts.
- For each task, load only the target module, its direct interfaces, and the relevant acceptance criteria.
- Ask agents for structured outputs: assumptions, files touched, contract changes, implementation, validation, and risks.
- Do not clone or ingest all reference repositories. Read a README or one focused example only when the current task needs it.
- Prefer deterministic code and tests for QR, authorization, and check-in; use an LLM only for operator-facing assistance.
