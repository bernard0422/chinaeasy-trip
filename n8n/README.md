# ChinaEasy Trip V2 workflow

Import `ChinaEasy-Trip-V2-Hotels.json` into n8n, select an OpenRouter credential and model in **OpenRouter Chat Model**, test the `/webhook-test/china-itinerary-v2` endpoint, then activate the workflow.

The Booking.com node is intentionally disabled. Do not enable it until Demand API access, affiliate credentials, sandbox validation and redirect compliance are complete.

## ChinaEasy Trip Explorer V3

`ChinaEasy-Trip-Explorer-V3.json` is the isolated workflow for the new Explorer
application.

### Import without affecting V1 or V2

1. Import `ChinaEasy-Trip-Explorer-V3.json` as a new workflow.
2. Keep the workflow inactive.
3. Open **OpenRouter Chat Model V3** and select your existing OpenRouter
   credential and preferred JSON-capable model.
4. Confirm the webhook path is `china-itinerary-v3`.
5. Select **Listen for test event** in the V3 webhook.
6. Send the sample request below to:
   `https://n8n.bernard-demo.com/webhook-test/china-itinerary-v3`.
7. Confirm the response contains `schemaVersion: "3.0"`, the same `requestId`,
   every dated travel day, and exactly five unverified accommodation results.
8. Only after the test succeeds, activate V3 and test:
   `https://n8n.bernard-demo.com/webhook/china-itinerary-v3`.

Do not rename, reconnect, deactivate, or replace either V1 or V2.

### Sample request

```json
{
  "schemaVersion": "3.0",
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
  "interests": [
    "Local food",
    "History & culture"
  ]
}
```

Do not send `days` or `nights`. The V3 validation node derives both from the
date range.

### Response contract

```json
{
  "schemaVersion": "3.0",
  "requestId": "cex-generated-id",
  "destination": {},
  "tripDetails": {},
  "dailyPlan": [],
  "accommodation": [],
  "media": [],
  "mediaSource": "curated-fallback",
  "warnings": [],
  "generatedAt": "2026-07-29T00:00:00.000Z"
}
```

The Pexels and Booking.com nodes are disabled and disconnected. Pexels requires
destination-relevance scoring before activation. Booking.com requires approved
credentials, sandbox validation, affiliate attribution, and redirect
compliance.

### Frontend connection

The browser calls `/api/itineraries/v3`. A future server-side route must forward
that request to the V3 production webhook. Do not expose the n8n URL or provider
credentials in browser code.
