# ChinaEasy Trip V2

AI-powered China itinerary and accommodation planner built with React, TypeScript, Vite, OpenRouter, and n8n.

This branch is isolated from the original production app. It uses the V2 webhook:

`https://n8n.bernard-demo.com/webhook/china-itinerary-v2`

## Local development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

The importable V2 n8n workflow is available in `n8n/ChinaEasy-Trip-V2-Hotels.json`. It returns AI hotel suggestions with an unverified notice; the included Booking.com Demand API placeholder remains disabled until partner access is approved.
