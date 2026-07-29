# ChinaEasy Trip Explorer — Rebuild Plan

## Purpose

Rebuild ChinaEasy Trip as a scalable, reliable travel-planning product without
interrupting either of the existing live applications.

The rebuilt product will help a traveller:

1. discover a destination in China;
2. choose a date range;
3. enter traveller, room, budget, and preference details;
4. generate a dated itinerary;
5. review trip details before accommodation;
6. receive relevant hotel suggestions;
7. save, reopen, share, and export the trip.

## Isolation and Working Names

| Resource | Proposed isolated value |
|---|---|
| Product name | ChinaEasy Trip Explorer |
| Git branch | `feature/chinaeasy-trip-explorer` |
| Vercel project | `chinaeasy-trip-explorer` |
| Preferred URL | `https://chinaeasy-trip-explorer.vercel.app` |
| n8n workflow | China Itinerary Explorer V3 |
| n8n production path | `/webhook/china-itinerary-v3` |
| n8n test path | `/webhook-test/china-itinerary-v3` |

The Vercel project name is a preference and remains subject to availability.
Vercel may assign a suffixed URL if the preferred name is unavailable.

### Protected Existing Resources

The rebuild must not modify, relink, or redeploy:

- `https://chinaeasy-trip.vercel.app`;
- `https://chinaeasy-trip-hotels.vercel.app`;
- `/webhook/china-itinerary`;
- `/webhook/china-itinerary-v2`;
- their existing Vercel project settings or n8n workflows.

No production promotion is permitted without separate approval.

## Audience and Product Outcome

### Primary Audience

Independent travellers, couples, and families who want an easy first draft of
a China itinerary without researching every day manually.

### Primary Outcome

A user should be able to create a useful, dated trip plan with accommodation
suggestions in under three minutes.

### Initial Success Measures

- at least 80% of started planner forms reach a generated result;
- generation errors remain below 5%;
- the first useful result appears within 30 seconds under normal conditions;
- at least 20% of generated trips are saved, shared, or exported;
- no unrelated destination image is displayed from a known low-confidence result;
- no customer can access another customer's saved trips.

### MVP Boundary

The MVP includes destination discovery, date-based planning, structured
itineraries, hotel suggestions, saved trips, basic accounts, sharing, and
responsive layouts.

The MVP does not include live hotel booking, payments, flight booking,
real-time transport inventory, visa advice, or guaranteed pricing.

## Multi-Design: Three Directions

Only concepts are created initially. One direction is selected before material
UI implementation.

### Direction A — Quick Planner

- **Hook:** Create a practical China itinerary in one short form.
- **User moment:** The traveller already knows the destination and dates.
- **Structure:** Compact form followed by a complete result page.
- **Primary action:** Generate my itinerary.
- **Tone:** Efficient, dependable, calm.
- **Strongest advantage:** Fastest path to value.
- **Largest risk:** Limited inspiration and destination discovery.
- **Complexity:** Low.

### Direction B — Guided Trip Builder

- **Hook:** Build the trip through a friendly sequence of simple decisions.
- **User moment:** The traveller needs help translating preferences into a plan.
- **Structure:** Step-by-step planner with a persistent trip summary.
- **Primary action:** Continue planning.
- **Tone:** Supportive, personal, reassuring.
- **Strongest advantage:** Reduces cognitive load for new travellers.
- **Largest risk:** More steps can reduce completion.
- **Complexity:** Medium.

### Direction C — Visual China Explorer

- **Hook:** Discover China visually, then turn inspiration into a complete trip.
- **User moment:** The traveller is deciding where to go or wants visual
  confirmation of a destination.
- **Structure:** Scenic destination discovery, planner drawer, itinerary
  timeline, hotel cards, and map context.
- **Primary action:** Explore this destination.
- **Tone:** Inspiring, premium, adventurous.
- **Strongest advantage:** Strong discovery experience and visual appeal.
- **Largest risk:** Image relevance and heavier interface complexity.
- **Complexity:** High.

### Concept Scorecard

Scores range from 1 (weak) to 5 (strong). For delivery risk, 5 means safer and
easier to deliver.

| Direction | Clarity | Conversion | Accessibility | Extensibility | Delivery safety | Total |
|---|---:|---:|---:|---:|---:|---:|
| Quick Planner | 5 | 4 | 5 | 3 | 5 | 22 |
| Guided Trip Builder | 5 | 5 | 4 | 5 | 4 | 23 |
| Visual China Explorer | 4 | 5 | 3 | 5 | 2 | 19 |

### Selected Direction

**Approved on 29 July 2026: B+C hybrid.**

Use **Guided Trip Builder** as the primary planning journey, with the strongest
parts of **Visual China Explorer** used for destination discovery. The selected
experience begins with curated scenic destination choices and then transitions
into a clear, four-step planner with a persistent trip summary.

Concept A remains a useful reference for compact forms but is not the selected
product direction.

## Multi-App Customer Journey

Build this as a modular monolith: one product and deployment, separated into
clear feature modules with shared contracts.

| Module | Route | Job to be done | Input | Output |
|---|---|---|---|---|
| Discover | `/` | Find a suitable China destination | Search or destination selection | Selected destination |
| Plan | `/plan` | Define dates and trip preferences | Destination, dates, travellers, rooms, budget, interests | Validated trip request |
| Generate | `/trips/new` | Create a structured trip | Validated trip request | Itinerary job and result |
| Review | `/trips/:id` | Understand and adjust the plan | Itinerary and user edits | Accepted trip |
| Accommodation | `/trips/:id/hotels` | Compare suggested places to stay | Destination, dates, rooms, budget | Ranked hotel suggestions |
| Share/Export | `/trips/:id/share` | Deliver the plan to others | Saved trip | Share link or PDF |
| Account | `/account` | Manage profile and saved trips | Authenticated user | Profile and trip library |
| Billing | `/account/billing` | View plan and limits | Tenant entitlements | Subscription state |

All modules must define loading, empty, error, permission, and offline-friendly
states. Shared navigation, typography, destination data, validation schemas,
API contracts, and analytics events belong to the application shell.

## Primary Journey

```text
Discover destination
        ↓
Select check-in and check-out dates
        ↓
Enter travellers, rooms, budget, and interests
        ↓
Validate and calculate itinerary duration
        ↓
Generate dated itinerary
        ↓
Show trip details and daily plan
        ↓
Show accommodation recommendations
        ↓
Save, share, export, or revise
```

The itinerary duration is always derived from the selected dates. The browser
must not send an independently editable duration that can conflict with them.

## API Contract

The frontend calls an application-controlled API. That API validates the
request, applies authentication and limits, and then invokes n8n. Provider
credentials must never be placed in browser code.

```text
Browser → application API → n8n V3 → OpenRouter / image / hotel providers
```

### Example Request

```json
{
  "destination": {
    "id": "dalian-ln-cn",
    "name": "Dalian",
    "province": "Liaoning",
    "country": "China"
  },
  "checkIn": "2026-10-10",
  "checkOut": "2026-10-14",
  "adults": 2,
  "children": 0,
  "rooms": 1,
  "budget": "mid-range",
  "currency": "MYR",
  "interests": ["food", "culture", "scenery"]
}
```

### Required Response Sections

```json
{
  "requestId": "unique-request-id",
  "destination": {},
  "tripDetails": {},
  "dailyPlan": [],
  "accommodation": [],
  "media": [],
  "warnings": [],
  "generatedAt": "ISO-8601 timestamp"
}
```

The response schema must be versioned and validated before it reaches the
rendering components. Optional sections remain backward-compatible.

## Destination Image Strategy

Live image search alone is not reliable enough for destination identity.

1. Maintain a supported destination catalogue with city, province, country,
   local spelling, landmark names, and approved search phrases.
2. Prefer manually approved hero images for primary destinations.
3. Use landmark-specific queries for additional gallery images.
4. Reject results that do not contain sufficient location evidence.
5. De-duplicate images and avoid repeating one photographer or scene.
6. Store provider attribution with every image.
7. Show a curated China fallback when confidence is low.
8. Record rejected searches so the catalogue can improve over time.

## Multi-Tenant Model

Persistent customer data requires explicit ownership.

```text
User
Tenant
Membership(user_id, tenant_id, role)
Trip(tenant_id, ...)
TripVersion(tenant_id, trip_id, ...)
ShareLink(tenant_id, trip_id, ...)
UsageEvent(tenant_id, ...)
Subscription(tenant_id, ...)
```

### Isolation Rules

- Resolve the active tenant from authenticated membership.
- Never authorize access from a browser-supplied tenant identifier alone.
- Add tenant ownership to records, storage keys, jobs, caches, analytics, and
  exports.
- Enforce access in the server and database, preferably with row-level
  security.
- Preserve tenant context when n8n or another background process runs.
- Use expiring, revocable share links that disclose only the intended trip.
- Keep secrets and personal trip content out of logs.

### Required Isolation Tests

- Tenant A cannot list, read, update, delete, export, or share Tenant B's trip.
- A modified trip URL does not bypass access checks.
- Background jobs cannot write results to another tenant.
- Cache keys never collide across tenants.
- Deactivated memberships lose access immediately.

## Multi-Tier Entitlements

Entitlements are centralized capabilities and enforced on the server.

| Capability | Free | Plus | Enforcement and over-limit behavior |
|---|---:|---:|---|
| Generated trips | 3/month | 30/month | API rejects excess generation but keeps saved trips readable |
| Maximum trip length | 5 days | 21 days | Date validation explains the limit before generation |
| Saved trips | 2 | Unlimited within fair use | Existing trips stay readable after downgrade |
| Hotel suggestions | Basic, clearly unverified | Enhanced/provider-backed when available | Never imply live price or availability without provider confirmation |
| Regeneration | 1 per trip | 10 per trip | API counts successful regenerations |
| PDF export | No | Yes | Export endpoint checks entitlement |
| Sharing | View-only link | View and family collaboration | Server controls permissions |
| Data retention | 30 days | While subscribed plus grace period | Warn before scheduled deletion |

Payments are outside the MVP. When introduced, subscription webhooks require
signature verification and idempotent entitlement updates.

## n8n V3 Workflow

Create a new workflow rather than modifying V1 or V2:

```text
V3 Webhook
  → Validate and normalize request
  → Resolve destination catalogue entry
  → Generate structured itinerary
  → Validate AI response schema
  → Fetch and score relevant media
  → Generate or fetch hotel suggestions
  → Normalize final response
  → Return JSON
```

### Workflow Requirements

- separate test and production webhook paths;
- explicit CORS policy for the Explorer deployment;
- request and response schema validation;
- timeouts, retries, and provider-specific error handling;
- no API keys embedded in exported workflow JSON;
- correlation ID passed through every node;
- graceful partial response when images or hotels fail;
- structured logs without personal information;
- inactive real-booking branch until provider approval and compliance are
  confirmed.

## Thin Vertical Slice

The first working slice includes:

1. an isolated Git branch and Vercel project;
2. the selected design direction;
3. destination discovery with curated fallback images;
4. synchronized date-range selection;
5. travellers, rooms, budget, and interests;
6. request validation and duration calculation;
7. a structured n8n V3 itinerary;
8. trip details displayed before accommodation;
9. five clearly labelled hotel suggestions;
10. one saved trip per authenticated test user;
11. responsive desktop and mobile states;
12. clear webhook, AI, image, and hotel failure states.

## Delivery Plan

### Phase 0 — Protect and Baseline

- document the current production URLs, branch, webhook paths, and rollback
  points;
- confirm the new project cannot call the V1 or V2 production webhook;
- capture current app behavior for comparison.

**Exit gate:** Existing production resources are unchanged and the isolation
checklist is signed off.

### Phase 1 — Concept Selection

- create the three concept screens;
- score them with the product criteria;
- test desktop and mobile composition;
- obtain explicit selection.

**Status:** Complete. The B+C hybrid was selected on 29 July 2026.

**Exit gate:** Passed. Material UI implementation may now begin on the isolated
Explorer branch.

### Phase 2 — Foundations

- create `feature/chinaeasy-trip-explorer`;
- establish shared schemas and module boundaries;
- create the separate Vercel project;
- create the disabled n8n V3 workflow;
- prepare authentication and tenant-aware database structure.

**Status:** In progress locally.

Completed:

- created the isolated local branch `feature/chinaeasy-trip-explorer`;
- implemented the B+C application shell;
- implemented destination discovery and the four-step guided planner;
- synchronized itinerary length with check-in and check-out dates;
- added travellers, rooms, interests, budget, and currency;
- added a review screen that places trip details before accommodation;
- added a typed V3 request contract and disconnected API boundary;
- created an inactive, importable n8n V3 workflow definition;
- added a typed V3 response contract and application-owned API client;
- confirmed the production bundle contains no V1 or V2 webhook URL.

Still pending:

- separate Vercel project creation and deployment approval;
- importing, credential selection, testing, and activation of n8n V3;
- authentication and tenant-aware persistence.

**Exit gate:** Not yet passed. The local shell is isolated, but deployment and
external V3 resources have not been created.

### Phase 3 — Complete Vertical Slice

- implement discovery, planner, validation, generation, review, hotels, and one
  saved trip;
- add loading, empty, error, free-limit, and unauthorized states;
- add basic monitoring and analytics events.

**Status:** In progress.

Completed:

- connected the planner to an application-owned `/api/itineraries/v3` route;
- added a server-side Vercel proxy to the confirmed V3 production webhook;
- added request validation, a body-size limit, no-store responses, correlation
  IDs, upstream error handling, and a 120-second timeout;
- implemented loading, retryable error, trip overview, dated itinerary, and
  five-accommodation result states;
- kept the n8n host out of the production browser bundle;
- verified the exact V3 response contract on desktop and 390-pixel mobile
  layouts with no error overlay, console error, or horizontal overflow.

Still pending:

- authenticated saved trips and tenant-aware persistence;
- free-limit and unauthorized states;
- monitoring and analytics events;
- verification against the deployed server proxy.

**Exit gate:** The primary journey succeeds end to end on the preview URL.

### Phase 4 — Hardening

- verify image relevance and fallback behavior;
- add server-side entitlements;
- run cross-tenant denial tests;
- test workflow timeout, malformed AI output, and provider failure;
- review accessibility and responsive layouts.

**Exit gate:** No critical or high-severity issue remains.

### Phase 5 — Acceptance and Promotion Decision

- conduct user acceptance testing on the separate Explorer URL;
- compare completion, reliability, and result quality with the existing app;
- document rollback and operational ownership;
- decide whether to keep it separate or promote it later.

**Exit gate:** Promotion requires explicit approval. Acceptance alone does not
authorize changes to an existing production domain.

## Independent Review Roles

### Product and UX Review

Review audience fit, concept consistency, planner clarity, copy, accessibility,
responsive behavior, error states, and honest upgrade messaging.

### Security and Tenant Review

Review authentication, tenant derivation, database policies, secrets, n8n
webhooks, share links, exports, logs, and cross-tenant tests.

### Architecture, Reliability, and Business Review

Review module boundaries, shared contracts, provider failure handling,
observability, entitlements, operating cost, deployment isolation, and
rollback.

Each review produces severity-ranked findings, evidence, impact, the smallest
safe correction, and a pass/fail recommendation. Critical and high findings
must be resolved before release.

## Verification Matrix

| Area | Required checks |
|---|---|
| Planner | Invalid dates, same-day range, long range, adults/rooms consistency |
| Itinerary | Correct duration, dated days, schema validation, regeneration |
| Hotels | Five results, unverified labels, missing-provider fallback |
| Images | Correct destination, fallback, attribution, no broken image |
| Accounts | Sign-in, sign-out, expired session, membership removal |
| Tenant security | Cross-tenant read/write/delete/export/share denial |
| Entitlements | Free limit, Plus limit, reset, downgrade, server enforcement |
| Reliability | n8n timeout, AI malformed JSON, image failure, partial response |
| Interface | Mobile, tablet, desktop, keyboard, screen reader, reduced motion |
| Deployment | Correct Vercel project, correct V3 webhook, rollback evidence |

## Release Gate

Release only when:

- the selected design is implemented consistently;
- the complete primary journey works on desktop and mobile;
- V1 and V2 resources remain unchanged;
- the V3 endpoint is the only itinerary endpoint used by Explorer;
- tenant isolation and entitlement tests pass;
- critical and high review findings are resolved;
- loading, empty, error, unauthorized, free-limit, and paid states work;
- monitoring, ownership, rollback, and privacy behavior are documented.

## Immediate Next Decision

Three lightweight concept screens are now available at
`concepts/index.html`. The interactive selector compares:

- Concept A: Quick Planner;
- Concept B: Guided Builder;
- Concept C: Visual Explorer.

The concepts were verified at desktop and 390-pixel mobile widths. All three
rendered, the concept selector worked, no framework error overlay appeared,
and no browser console error remained.

The selected direction is the **B+C hybrid**. The isolated local branch
`feature/chinaeasy-trip-explorer` contains the first local planner slice. It
was verified through the complete destination-to-review journey at desktop and
390-pixel mobile sizes. The production build and lint checks passed, no browser
error overlay or console error remained, mobile had no horizontal page
overflow, and the built bundle contained no V1 or V2 webhook reference.

The next implementation step is the isolated n8n V3 workflow and application
API connection. This document does not authorize deployment, creation of
external resources, or modification of any existing production resource.
