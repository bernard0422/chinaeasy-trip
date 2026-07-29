# Interesting Tools for Building Apps

A practical shortlist of services worth considering for future application features. Add tools only when they solve a clear product need; avoid introducing several overlapping platforms at once.

## Communication

### [Resend](https://resend.com/home)

Email API for transactional messages, onboarding, login codes, receipts, alerts, and itinerary delivery.

- Good for: sending a completed itinerary, welcome emails, and workflow failure alerts.
- Suggested pairing: React Email for reusable email templates.
- Security: keep `RESEND_API_KEY` on the server or in n8n credentials, never in frontend code.

### [React Email](https://react.email/)

Build responsive email templates with React components.

- Good for: branded itinerary emails and reusable notification layouts.
- Works well with: Resend.

## Database, Authentication, and Storage

### [Supabase](https://supabase.com/)

Hosted Postgres database with authentication, storage, realtime features, APIs, and Edge Functions.

- Good for: user accounts, saved itineraries, tenant data, favorites, and usage limits.
- Important: enable row-level security and test cross-customer access.

## Automation and AI

### [n8n](https://n8n.io/)

Visual workflow automation for connecting webhooks, AI models, APIs, databases, and notifications.

- Good for: itinerary generation, image search, email delivery, retries, and scheduled tasks.
- Important: store provider credentials in n8n credentials rather than workflow JSON.

### [OpenRouter](https://openrouter.ai/)

One API for accessing and switching between multiple AI model providers.

- Good for: structured itinerary generation, model fallback, and cost experimentation.
- Important: validate every model response before returning it to the frontend.

## Payments and Plans

### [Stripe](https://stripe.com/)

Payments, subscriptions, checkout, billing portal, invoices, and webhook-driven plan management.

- Good for: free versus premium plans and paid itinerary features.
- Important: verify webhook signatures and enforce entitlements on the server.

## Analytics and Product Improvement

### [PostHog](https://posthog.com/)

Product analytics, funnels, feature flags, experiments, and session replay.

- Good for: measuring itinerary completion, failed searches, gallery usage, and upgrade conversion.
- Privacy: avoid recording sensitive form values or generated private content.

## Monitoring and Reliability

### [Sentry](https://sentry.io/)

Frontend and backend error monitoring, performance tracing, releases, and alerts.

- Good for: detecting failed webhook calls, JavaScript errors, and slow itinerary generation.
- Recommended first events: API failures, unexpected response formats, and image-loading failures.

## Images and Maps

### [Pexels API](https://www.pexels.com/api/)

Free stock-photo search API with photographer attribution requirements.

- Good for: scenic destination galleries.
- Important: use destination-specific landmark profiles and curated fallbacks.

### [Google Maps Platform](https://mapsplatform.google.com/)

Places, maps, routes, geocoding, and location details.

- Good for: attraction links, hotel locations, travel-time estimates, and route visualization.
- Lower-cost starting point: regular Google Maps search links before enabling paid APIs.

## Security and Abuse Prevention

### [Cloudflare Turnstile](https://www.cloudflare.com/application-services/products/turnstile/)

Privacy-focused bot protection for public forms and API-triggering actions.

- Good for: protecting expensive AI and n8n webhook requests from automated abuse.
- Important: verify tokens on the server or workflow, not only in the browser.

## Suggested Adoption Order for ChinaEasy Trip

1. **Sentry** — see real frontend and webhook failures.
2. **PostHog** — understand how visitors use the planner.
3. **Resend** — email and share completed itineraries.
4. **Supabase** — add accounts and saved trips.
5. **Stripe** — introduce paid plans after usage patterns are understood.
6. **Turnstile** — protect public AI generation as traffic grows.
