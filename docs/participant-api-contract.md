# Participant API contract

The public web app submits JSON to `POST /api/participants/enroll` at `VITE_API_BASE_URL`.

The API must normalize email addresses, treat an existing email as an update/resume request, reject the `website` honeypot when populated, rate-limit submissions, store consent separately from profile data, and send a single-use email verification link. A successful response may return `202` with a non-sensitive enrollment identifier. It must never return privileged CRM data.

Expected payload groups:

- `profile`: identity, location, baseline attributes, research preferences, and preferred contact language.
- `consent`: adult confirmation, required panel communication consent, optional marketing/WhatsApp consent, policy version, and locale.
- `acquisition`: UTM source, medium, and campaign.
- `website`: bot-detection honeypot; must be empty.

Additional planned endpoints:

- `POST /api/participants/verify-email`
- `POST /api/auth/magic-link`
- `GET /api/participants/me`
- `PATCH /api/participants/me`
- `POST /api/participants/withdraw`
- `GET /api/admin/participants`
- `GET /api/admin/participants/:id`
- `PATCH /api/admin/participants/:id`
- `POST /api/admin/participants/export`

Admin endpoints require server-enforced authentication, role-based authorization, and audit logging. The future backend and CRM should be mounted as isolated applications rather than bundled into the public Vite client.
