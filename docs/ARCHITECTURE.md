# Proposed production architecture

## 1. High-level design

Browser / mobile web app → Next.js server actions and route handlers → authentication and authorisation layer → PostgreSQL / private object storage → approved OTP/SMS and notification providers.

The browser is an untrusted client. It must never decide whether a user is a student, teacher, accountant, receptionist, vice principal or principal.

## 2. Proposed stack

- Next.js App Router + TypeScript.
- PostgreSQL (managed Supabase is a candidate).
- Supabase Auth or an approved server-side OTP provider for verified phone sign-in.
- Server-side RBAC checks on every protected page, route handler and data operation.
- Private storage buckets for assignment attachments and school documents.
- CI checks for linting, type checking, dependency and secret scanning.
- Separate development, staging and production projects.

Final vendors and hosting must be selected with school approval and a documented budget.

## 3. Roles and access boundaries

| Role | Intended access |
|---|---|
| Student | Own profile, timetable, attendance, homework, results, notices, leave and own fee status |
| Teacher | Assigned classes/subjects, attendance, homework, marks and assigned leave workflows |
| Receptionist | Admissions and approved reception workflows |
| Accountant | Fee ledger, payment reconciliation and receipts |
| Vice Principal | Approved academic/operational oversight |
| Principal | School-wide oversight and explicitly approved administration |
| Parent/guardian (future) | Only linked student's approved information |

A role is assigned by an authorised server-side workflow. A user cannot grant themselves a role or switch to another role by editing browser state.

## 4. Authentication flows

### Student

1. Student enters their name and registered mobile number.
2. Server normalises the number and checks for an eligible student/contact record without exposing whether arbitrary numbers are registered.
3. Server requests OTP delivery through the approved provider.
4. Provider/server verifies the OTP with attempt limits, expiry, resend cooldown and abuse protection.
5. Server creates a secure session bound to the verified student identity and limited permissions.

### Staff and administration

- Staff accounts are invited/provisioned by the school.
- Use MFA for privileged roles; no shared generic administrator password.
- Use secure passwordless or password-plus-MFA authentication based on the school's approved identity policy.
- Disable accounts promptly when staff leave or change responsibilities.

## 5. Core data domains

- People and identity links.
- Academic years, terms, classes, sections, subjects and teacher assignments.
- Attendance records and corrections.
- Homework, assignment attachments and submissions.
- Timetables, examinations and results.
- Notices, calendar events and messages.
- Leave applications and approvals.
- Fee heads, invoices, payments, refunds and receipts.
- Admissions, library inventory/loans and transport routes.
- Audit events, notification preferences and delivery logs.

Keep finance and sensitive student records behind narrower permissions. Use retention rules and data minimisation.

## 6. Security controls

- Server-side authorisation and database row-level security where supported.
- MFA for privileged accounts and re-authentication for sensitive actions.
- Short-lived signed URLs for private file downloads.
- Rate limiting for OTP, login, search, messaging and upload endpoints.
- Audit trail for fee changes, marks changes, attendance edits, exports and role changes.
- Encryption in transit and at rest; managed secrets, never committed to Git.
- Encrypted backups, restore drills, monitoring and incident response.
- Input validation, output encoding, CSRF protection, secure headers and dependency scanning.

## 7. Delivery sequence

1. Requirements workshops and written school approval.
2. Data inventory, privacy assessment, threat model and role matrix.
3. Authentication, session management, RBAC and audit log foundation.
4. Academic modules and notifications.
5. Finance and operational modules with separate review.
6. Test environment, synthetic data, security testing and user acceptance.
7. Limited pilot, training, backup/restore validation.
8. ERP migration only after reconciliation, formal sign-off and rollback planning.

## 8. Non-goals for this prototype

No real login, OTP delivery, payment processing, student record storage, live ERP connection or production deployment is implemented in Phase 1.
