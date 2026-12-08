# ST. THOMAS' SCHOOL — Digital Campus

A student-led proposal for a secure, responsive school-management platform for **ST. THOMAS' SCHOOL**.

> **Status: Phase 1 — public review prototype.** This is not an official school service and has not been approved for production use. The website is a demonstration UI only: it does not authenticate users, send OTPs, process fees, or connect to school records.

## School proposal identity

- **School:** ST. THOMAS' SCHOOL
- **Principal:** Philip Paulson
- **Coordinator:** Mrs. Kshitija Tibrewal
- **Class 7-B teacher:** Mr. Amit Pandey

School names and roles are included to identify the proposal context. Confirm permission to use official branding and staff details before any public launch.

## Phase 1 technology

- **Application:** Next.js App Router + TypeScript
- **UI:** Responsive custom CSS, neon cyan/violet palette and glassmorphism
- **Planned data layer:** PostgreSQL
- **Planned authentication:** server-side phone OTP for eligible students; MFA for privileged staff
- **Planned authorisation:** server-enforced role-based access control (RBAC)
- **CI:** GitHub Actions type-check and production build

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build check:

```bash
npm run lint
npm run build
npm start
```

The older root-level `index.html` and `css/` / `js/` files are retained as a static design reference. The Next.js application in `app/` is the intended development entry point.

## Working prototype pages\n\nThe `/portal` workspace currently includes separate pages for Overview, Academics, Attendance (interactive month selector), Timetable, Assignments (working status filter), Results, Notices (working category filter), Fees, and Administration. Navigation is responsive and uses fictional placeholder content only. The sign-in forms are not connected to authentication, and no records are persisted.\n\n## Planned modules

Academic records; attendance; homework and assignment uploads; timetable; examinations and results; notices; school calendar; leave applications; student/staff profiles; fees and receipts; admissions; messaging and notifications; staff attendance; library; transport; and administrative reporting.

## Roles and access boundaries

- **Student:** own approved profile, timetable, attendance, assignments, results, notices, leave and fee status.
- **Teacher:** assigned classes/subjects and explicitly permitted academic workflows.
- **Receptionist:** approved admissions and reception workflows.
- **Accountant:** fee ledger, reconciliation and receipts.
- **Vice Principal:** approved academic and operational oversight.
- **Principal:** school-wide oversight and explicitly authorised administration.

A role must be assigned by an authorised server-side workflow. Never trust a role or permission supplied by the browser.

## Security and privacy

- Use synthetic data only in this public repository.
- Never commit student/staff personal information, passwords, OTPs, tokens, API keys, database URLs, payment details or private ERP exports.
- A student's typed name is not identity verification. Phone ownership and the linked student record must be verified server-side.
- OTP generation, delivery and verification must happen through an approved server-side provider—not browser JavaScript.
- Privileged staff accounts need MFA, least-privilege access and audit trails.
- Do not connect real school systems or migrate records without written school approval, privacy review, security testing and a rollback plan.

Read [SECURITY.md](SECURITY.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/PHASE-1-NOTES.md](docs/PHASE-1-NOTES.md).

## Delivery roadmap

1. **Phase 1 — Review prototype:** repository, responsive UI, architecture and security baseline.
2. **Phase 2 — School approval:** requirements, data ownership, privacy, branding, role matrix, hosting and budget.
3. **Phase 3 — Secure foundation:** database, server-side authentication, RBAC, MFA, audit logging and tests.
4. **Phase 4 — Academic workflows:** attendance, timetable, assignments, examinations and notices.
5. **Phase 5 — Operations and finance:** admissions, fees, receipts, library, transport and reporting.
6. **Phase 6 — Pilot:** synthetic/test accounts, training, security review and backup/restore drills.
7. **Phase 7 — ERP transition:** only after school approval, reconciliation, migration testing and rollback readiness.

## Approval status

**Proposal only.** The school must approve the project, branding, data processing, hosting, vendors, budget and production rollout. Do not describe this repository as an official school platform until formal approval is granted.
