# ChinaEasy Trip Explorer

An isolated B+C rebuild of ChinaEasy Trip: visual destination discovery followed
by a guided planner, dated itinerary, and clearly labelled accommodation ideas.

## Isolation

- Branch: `feature/chinaeasy-trip-explorer`
- Preferred Vercel project: `chinaeasy-trip-explorer`
- Preferred URL: `https://chinaeasy-trip-explorer.vercel.app`
- n8n workflow: `ChinaEasy Trip Explorer V3 - Isolated`
- n8n path: `/webhook/china-itinerary-v3`

This branch must not modify or redeploy the existing ChinaEasy Trip or
ChinaEasy Trip Hotels projects.

## Request flow

```text
Browser
  -> POST /api/itineraries/v3
  -> Vercel server function
  -> n8n V3 production webhook
  -> OpenRouter
  -> validated V3 response
```

The n8n URL is referenced only by server and local-development configuration.
It is not included in the browser production bundle.

## Local development

```sh
npm install
npm run dev
```

The Vite development proxy forwards `/api/itineraries/v3` to the V3 production
webhook. The workflow must be active.

## Production configuration

The server function uses this default webhook:

```text
https://n8n.bernard-demo.com/webhook/china-itinerary-v3
```

Optionally set this Vercel server environment variable to override it:

```text
N8N_EXPLORER_WEBHOOK_URL
```

Do not prefix it with `VITE_`; it must remain server-only.

## Verification

```sh
npm run build
npm run lint
```

The result must display sections in this order:

1. trip overview;
2. dated daily itinerary;
3. five accommodation suggestions.

Accommodation remains explicitly unverified until a compliant live hotel
provider is connected.

## n8n

Import instructions and the sample request are in
`n8n/README.md`. The importable workflow is
`n8n/ChinaEasy-Trip-Explorer-V3.json`.
