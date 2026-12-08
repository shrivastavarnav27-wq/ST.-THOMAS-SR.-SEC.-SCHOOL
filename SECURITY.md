# Security policy

## Project status

This repository currently contains a public-facing visual prototype only. It is not a production school information system. Do not submit real student, parent or staff information through it.

## Never publish

- Student/staff personal data, phone numbers, home addresses, dates of birth or identity documents.
- Marks, attendance, disciplinary information, health information, fee ledgers or payment references.
- Passwords, OTPs, session tokens, API keys, service-role keys or database connection strings.
- Private school documents or exports from the existing ERP.

## Authentication requirements for production

1. OTPs must be generated, delivered, rate-limited and verified by a trusted server/provider. Never generate OTPs in frontend JavaScript.
2. Student access must be bound to an approved student record and a verified, registered contact number. A typed name is not proof of identity.
3. Staff accounts must be provisioned by an authorised administrator; no public staff self-registration.
4. Principal, vice-principal and finance privileges require MFA and explicit least-privilege permissions.
5. Every protected API route and database operation must independently enforce authentication and authorisation.
6. Use secure, HttpOnly, SameSite cookies; rotate sessions and provide revocation.
7. Log sensitive administrative actions without logging passwords, OTPs, tokens or unnecessary personal data.
8. Apply rate limits, abuse detection, input validation, CSRF protections where applicable, secure headers and dependency updates.

## Reporting

Do not open public issues containing vulnerabilities or personal data. Report security concerns privately to the project maintainer and the school-authorised technical contact.

## Before production

Obtain written school approval, complete a privacy/data-protection review, threat model, access-control tests, independent security review, backup/restore test and incident-response plan.
