# Phase 1 — repository review

## Project status
This is a student-led proposal and public demonstration prototype. It is not an official school platform and is not approved for production use.

## Current prototype
The repository includes a visual concept for a neon glassmorphism school portal. The student, staff and administration login forms are UI previews only. They do not send OTPs, authenticate users, store credentials or connect to school records.

## Security review notes
The earlier static prototype files should be treated as a UI reference only. Do not deploy them as an authentication system. The Next.js application scaffold is the intended development entry point.

## Required before production
- Written school approval and named school project sponsor.
- Agreement on data ownership, privacy notices, hosting, vendors and budget.
- Approved role/permission matrix and student identity-verification process.
- Server-side OTP provider, privileged staff MFA and tested account recovery.
- Security review, audit logging, backup/restore drills and incident response.
- Formal migration plan and rollback strategy before any ERP replacement.

## Public repository rules
Use synthetic data only. Never commit student/staff personal information, credentials, OTPs, API keys, database URLs, payment details or private school documents. Review Git history before any public release.
