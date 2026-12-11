# EMS-QR

Event Management Service for **Envision 2026** (TSDC) — a backend-first, deterministic QR check-in and scoring platform.

**Current target: 800 attendees.** Structural foundations are kept ready for 100K+; the scaling machinery is deliberately not deployed until a measured trigger fires.

## What's here

| Path | Contents |
|---|---|
| `docs/` | Research blueprint, PRD, specs workbook, system flow (HTML + PDF), system design, infrastructure & load plan, troubleshooting runbook, paid-services plan, 800-person event plan, scale foundations |
| `docs/src/` | Editable HTML sources and shared print stylesheet for the PDFs |
| `design/screens/` | UI reference screenshots (registration, login, dashboard, leaderboard, scanner, admin, offline states) |
| `notes/` | Project research notes, skill-routing guidance, the research summary DOCX and the original skill-pack README |

## Key documents

- `docs/01_Research_Blueprint.pdf` — manager-facing research summary and free-tier stack
- `docs/02_PRD.pdf` — product requirements with acceptance criteria
- `docs/03_Specs_Sheet.xlsx` — requirements, API, data model, security cases, test plan, load targets, capacity, free-tier budget, scale foundation
- `docs/04_System_Flow.html` / `.pdf` — end-to-end workflow web
- `docs/05_System_Design.pdf` — architecture, schema invariants, QR design, check-in transaction, threat model
- `docs/06_Infrastructure_Load.pdf` — 800-person traffic model, capacity math, k6 plan, growth path
- `docs/07_Troubleshooting_Runbook.pdf` — event-day incident playbook
- `docs/08_Paid_Services.pdf` — what needs money (baseline: ₹0)
- `docs/09_800_Person_Event_Plan.pdf` — readiness, staffing, drills, day-of operations
- `docs/10_Scale_Foundation.pdf` — 800 now, 100K-ready structure; deferred machinery and triggers

## Principles

1. QR generation, validation, revocation, authorization and check-in are deterministic application logic. No LLM in the critical path.
2. QR payloads contain no PII.
3. Check-in is idempotent, transactional and race-safe; a database unique constraint makes double awards impossible.
4. Authorization is server-side and event-scoped; client-supplied roles, event IDs and ticket state are never trusted.
5. Every check-in attempt (success or failure) is audited.
6. The optional AI operations assistant is read-mostly, allowlisted and off the critical path.

## Status

Research and planning complete; implementation and load testing pending. Capacity figures are planning estimates until measured and recorded in the specs workbook.
