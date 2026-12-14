# HOCKER TRIAD v2 — Conversion & Intelligence

## Scope and operation
The public corporate site does not depend on Hocker Hub, which is still in development. With no approved lead receiver configured, the site exposes direct email and WhatsApp with explicit user-initiated handoff. It does not claim that a lead is saved. No production credentials, DNS, CRM records or analytics accounts are provisioned by this change.

## Receiver contract (disabled by default)
Activate only after a real receiver and its data-processing controls have been verified:
- LEADS_CAPTURE_ENABLED=true
- LEADS_WEBHOOK_URL: HTTPS receiver endpoint under an approved operator.
- LEADS_WEBHOOK_TOKEN: server-only authentication secret.
- Receiver must durably commit the lead before returning a 2xx JSON object with accepted: true and requestId equal to the submitted UUID. The same UUID is sent as Idempotency-Key; the receiver must enforce uniqueness transactionally, including retries. A 2xx alone is not sufficient.
- Receiver must enforce distributed rate limits/abuse prevention, encryption, access control, retention/deletion, monitoring and retry recovery. Do not activate before that operational gate. In-memory counters are not a distributed rate limiter.
- Do not send personal data to ad platforms. UTM attribution is optional and retained only in sessionStorage after analytics consent; clear on withdrawal. Do not put names, emails or phones in URLs.
- Keep a direct channel visible when the receiver fails. Confirm the actual receipt with a controlled, explicitly authorized test before launch.
- Later Hocker Hub integration can consume the same versioned contract, after its readiness is verified. No runtime dependency on Hub now.

## Measurement
Set NEXT_PUBLIC_GA_ID and NEXT_PUBLIC_META_PIXEL_ID only with owner-approved IDs. Redeploy and verify network events after opt-in and after withdrawal. Lead events are sent only after a confirmed receiver response, WhatsApp clicks are distinct events, not sales. Real qualified-lead and revenue events require a verified pipeline, not fabricated sample data.

## Operational gates
Domain ownership and canonical migration, real receiver / CRM, meeting calendar, full WCAG 2.2 AA browser audit, field Core Web Vitals, verified case-study results, account-level analytics, legal controller identity/retention, customer onboarding and sales data remain separately gated. No invented credentials, claims or metrics. Use the existing public support channels until integrations are ready.
