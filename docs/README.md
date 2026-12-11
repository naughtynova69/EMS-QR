# QR Event Management - Deliverables

Built for an 800-person event. All documents are in this folder; editable HTML sources are in `src/`.

| # | File | What it is | Format |
|---|------|------------|--------|
| 1 | `01_Research_Blueprint.pdf` | Manager-facing research summary: 800-person reality check, free-tier stack, top 10 sources, risks, phases | PDF (6 pages) |
| 2 | `02_PRD.pdf` | Product requirements: personas, journeys, functional/NFR requirements with acceptance criteria, metrics, release plan | PDF (7 pages) |
| 3 | `03_Specs_Sheet.xlsx` | Working specs workbook: requirements, API, data model, security cases, test plan, load targets, capacity, free-tier budget, milestones, risks | XLSX (11 sheets) |
| 4 | `04_System_Flow.html` + `04_System_Flow.pdf` | End-to-end workflow web: student, scan decision tree, concurrency, offline queue, ticket/event lifecycles, failure branches | HTML (self-contained) + PDF |
| 5 | `05_System_Design.pdf` | Architecture, components, data model with invariants, QR design, API, auth, check-in transaction, deployment, threat model, trade-offs | PDF (9 pages) |
| 6 | `06_Infrastructure_Load.pdf` | Workload model, capacity math vs free tiers, runtime config, observability, k6 load-test plan and scaling triggers | PDF |
| 7 | `07_Troubleshooting_Runbook.pdf` | Event-day incident playbook: severity, symptom-to-action table, diagnostic SQL, fallback plan, communication templates | PDF |
| 8 | `08_Paid_Services.pdf` | What needs money and what does not; recommended spend ~₹600-1,900; what NOT to buy | PDF |
| 9 | `09_800_Person_Event_Plan.pdf` | Readiness timeline, staffing, devices/network, drills, day-of command sheet, risk register, success criteria | PDF |
| 10 | `10_Scale_Foundation.pdf` | 800-person traffic budget, 18 structural foundations to keep now, deliberately deferred machinery, growth ladder 800 → 10K → 100K, scaling triggers | PDF (6 pages) |

## Status conventions

- **PASS / FAIL / UNTESTED** are reported separately. No check is marked passed without observed evidence.
- Load-test, security-case and drill statuses are **UNTESTED** until results are recorded in the specs workbook.

## Key conclusions

- **Run at 800, build like 100K.** The code keeps scale seams (stateless API, event-scoped keys, cursor pagination, idempotency, outbox, cache/queue interfaces, partitioned-table-ready schema). The machinery (Kubernetes, Kafka, sharding, replicas, microservices) is explicitly deferred until a measured trigger fires.
- Required software cost for 800 people on the recommended stack: **₹0**.
- Optional spend: domain (~₹900-1,300/yr) and one month of Render Starter ($7, ~₹600) for the event week.
- Capacity is not the constraint at 800 attendees; **cold starts, single-instance availability and venue network** are. Each has a documented mitigation.
- The AI assistant is optional and never touches QR validation or check-in.
