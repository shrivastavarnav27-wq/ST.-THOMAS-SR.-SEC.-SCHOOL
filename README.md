# ST. THOMAS' SCHOOL — Digital Campus

A proposal and UI prototype for a secure, responsive school-management platform for **ST. THOMAS' SCHOOL**.

> **Status: Phase 1 — review prototype.** This repository is not an official school service and is not approved for real student or staff use. The current website is a front-end concept only. It does not authenticate users, send OTPs, process fees, or store school records.

## School identity

- **School:** ST. THOMAS' SCHOOL
- **Principal:** Philip Paulson
- **Coordinator:** Mrs. Kshitija Tibrewal
- **Class 7-B teacher:** Mr. Amit Pandey

## Prototype features

- Neon cyan / violet visual system with glassmorphism.
- Responsive landing page for desktop, tablet and mobile.
- Student, staff and administration sign-in concept screens.
- Role-specific sample dashboard preview with fictional/empty data.
- Clear prototype messaging: no OTP or login request is sent.

## Planned platform modules

Attendance; homework and assignment uploads; timetable; examination results; notices; fees and payment receipts; school calendar; student and staff profiles; leave applications; reports; admissions; messaging and notifications; staff attendance; library; and transport.

## Planned production architecture

The proposed production stack is:

- **Application:** Next.js + TypeScript.
- **Database and authentication:** PostgreSQL with Supabase Auth / server-side OTP provider integration.
- **Authorisation:** server-enforced role-based access control (RBAC), least privilege, and MFA for privileged staff.
- **Files:** private object storage with signed, short-lived access URLs.
- **Operations:** audit logs, rate limits, encrypted backups, monitoring and tested recovery procedures.
- **Deployment:** managed hosting with HTTPS, protected environment variables and separate development/staging/production environments.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [SECURITY.md](SECURITY.md).

## Run the visual prototype

This is a static website at this stage. Open `index.html` in a browser or use a local static server. No environment variables or real credentials are required.

## Important security rules

- Never commit student names, phone numbers, addresses, marks, attendance, fee details, passwords, OTPs, API keys or private school documents.
- Never implement authentication by generating or checking OTPs in browser JavaScript.
- Never trust a role, user ID or permission supplied by the browser.
- Do not connect real school systems or import real records before written school authorisation and a security review.
- Use synthetic data only in demonstrations.

## Project stages

1. **Phase 1 — Review prototype:** GitHub project, UI preview, requirements and architecture.
2. **Phase 2 — Approval and governance:** school approval, data ownership, privacy requirements, roles and hosting decisions.
3. **Phase 3 — Secure foundation:** database schema, OTP provider, RBAC, audit logging, tests and deployment pipeline.
4. **Phase 4 — Module development:** academics, communication, finance and school operations.
5. **Phase 5 — Controlled pilot:** test accounts, staff training, backup/restore tests and security review.
6. **Phase 6 — ERP transition:** only after school approval, reconciliation, migration planning and rollback readiness.

## Project ownership and approval

This is a student-led proposal. The school must approve the project, data processing, hosting, vendor accounts, payments and any production rollout. The prototype must not be represented as an official school platform until that approval is granted.
