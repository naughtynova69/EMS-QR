# EMS-QR

**Event Management Service for Envision 2026 (TSDC)** — a backend-first, deterministic QR check-in and scoring platform.

> Run at **800**. Build like **100,000**.

No AI sits in the check-in path. QR generation, validation, revocation, authorization and scoring are ordinary server-side code. The optional operations assistant is read-mostly and stays off the critical path.

---

## Start here

| You are… | Read this |
|---|---|
| A manager or reviewer who needs the 10-minute version | [`docs/01_Research_Blueprint.pdf`](docs/01_Research_Blueprint.pdf) |
| A developer implementing the product | [`docs/02_PRD.pdf`](docs/02_PRD.pdf) → [`docs/05_System_Design.pdf`](docs/05_System_Design.pdf) |
| A tester or reviewer | [`docs/03_Specs_Sheet.xlsx`](docs/03_Specs_Sheet.xlsx) → [`docs/04_System_Flow.html`](docs/04_System_Flow.html) |
| The person running the event | [`docs/09_800_Person_Event_Plan.pdf`](docs/09_800_Person_Event_Plan.pdf) → [`docs/07_Troubleshooting_Runbook.pdf`](docs/07_Troubleshooting_Runbook.pdf) |
| Deciding what to pay for | [`docs/08_Paid_Services.pdf`](docs/08_Paid_Services.pdf) |
| Planning for growth | [`docs/10_Scale_Foundation.pdf`](docs/10_Scale_Foundation.pdf) |

There is also an interactive explainer of every document at [`site/index.html`](site/index.html) — open it in a browser.

---

## What it does

- **Students** register once with their college and phone, then show a QR pass on their dashboard.
- **Volunteers** scan that pass at a booth and award Visit or Win points.
- **Admins** manage colleges, booths, volunteers, scans and event state, resolve disputes, and see the only leaderboard.
- **Every award is validated server-side, recorded once, and audited** — including failed attempts.

## At a glance

| | |
|---|---|
| Current target | **800 attendees**, 3–4 colleges, ~10 booths, ~30 volunteers |
| Traffic budget | **50 req/s sustained**, 200 req/s burst, p95 < 300 ms |
| Data per event | < 100 MB, < 2 GB bandwidth |
| Required software cost | **₹0** (optional domain and $7 event-week instance) |
| Future posture | Same code structure ready for **100K+**; scaling machinery deferred until measured triggers |
| Stack | FastAPI · PostgreSQL (or existing MongoDB backend) · React PWA · Cloudflare Pages · Render · Neon · optional Upstash |

## Repository layout

```text
EMS-QR/
├── README.md
├── site/                     interactive explainer (HTML/CSS/JS)
├── docs/                     the document library
│   ├── 01_Research_Blueprint.pdf
│   ├── 02_PRD.pdf
│   ├── 03_Specs_Sheet.xlsx
│   ├── 04_System_Flow.html  /  .pdf
│   ├── 05_System_Design.pdf
│   ├── 06_Infrastructure_Load.pdf
│   ├── 07_Troubleshooting_Runbook.pdf
│   ├── 08_Paid_Services.pdf
│   ├── 09_800_Person_Event_Plan.pdf
│   ├── 10_Scale_Foundation.pdf
│   └── src/                  editable HTML sources + print stylesheet
├── design/screens/           UI reference screenshots
└── notes/                    research notes, guidance, source documents
```

## Document library

| # | Document | The question it answers |
|---|---|---|
| 1 | [Research Blueprint](docs/01_Research_Blueprint.pdf) | Why this design, what did research say, what are the risks? |
| 2 | [PRD](docs/02_PRD.pdf) | What are we building, for whom, with what acceptance criteria? |
| 3 | [Specs Sheet](docs/03_Specs_Sheet.xlsx) | What exactly must be built and tested? (requirements, API, data model, security cases, test plan, capacity, scale) |
| 4 | [System Flow](docs/04_System_Flow.html) | How does every workflow and failure branch actually flow? |
| 5 | [System Design](docs/05_System_Design.pdf) | How is it architected? Schema, QR format, API, auth, transaction, threat model |
| 6 | [Infrastructure & Load](docs/06_Infrastructure_Load.pdf) | Can 800 people run on the free tier? What is the load-test plan? |
| 7 | [Troubleshooting Runbook](docs/07_Troubleshooting_Runbook.pdf) | What do I do when the backend fails on event day? |
| 8 | [Paid Services](docs/08_Paid_Services.pdf) | What needs money, what doesn't, and what should I refuse to buy? |
| 9 | [800-Person Event Plan](docs/09_800_Person_Event_Plan.pdf) | What must be ready T-30, T-7, T-1, and on the day? |
| 10 | [Scale Foundations](docs/10_Scale_Foundation.pdf) | What do we keep now so 100K later is a deployment change, not a rewrite? |

## Core invariants

1. **Deterministic critical path.** No LLM during QR validation or check-in.
2. **No PII in QR.** Only an opaque ticket id, expiry and a keyed proof.
3. **Award once.** A partial unique index on `(ticket_id, booth_id, type) WHERE voided_at IS NULL` plus a single transaction makes double awards impossible.
4. **Server decides.** Event scope, ticket state, expiry, revocation and operator permission are derived server-side; client-supplied ids and roles are ignored.
5. **Idempotent retries.** A client idempotency key returns the original result.
6. **Audit everything.** Success, duplicate and denial are all recorded with reason, actor and request id.
7. **No PII in logs.** Redaction is tested, not assumed.
8. **Scale seams, not scale machinery.** Stateless API, event-scoped keys, cursor pagination, outbox, cache/queue interfaces. No Kubernetes/Kafka/sharding until a measured trigger fires.

## Status

Research and planning are complete. Implementation, load testing and event drills are **pending**. Capacity figures are planning estimates until measured and recorded in the specs workbook. Anything marked `UNTESTED` has no evidence yet and must not be reported as passed.

## Preview the explainer

```bash
# from the repository root
start site/index.html        # Windows
open site/index.html         # macOS
```

No build step, no dependencies, no network required.

---

Owned by TSDC for Envision 2026.
