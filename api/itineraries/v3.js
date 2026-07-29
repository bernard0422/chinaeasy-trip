const DEFAULT_WEBHOOK_URL =
  'https://n8n.bernard-demo.com/webhook/china-itinerary-v3';

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ message: 'Method not allowed' });
  }

  const body = typeof request.body === 'string'
    ? safelyParseJson(request.body)
    : request.body;

  const validationError = validateRequest(body);
  if (validationError) {
    return response.status(400).json({ message: validationError });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120_000);
  const requestId = request.headers['x-request-id']
    || `cex-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  try {
    const webhookResponse = await fetch(
      process.env.N8N_EXPLORER_WEBHOOK_URL || DEFAULT_WEBHOOK_URL,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-Id': String(requestId),
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      },
    );

    const responseText = await webhookResponse.text();
    const data = safelyParseJson(responseText);

    if (!webhookResponse.ok) {
      console.error('Explorer V3 webhook failed', {
        requestId,
        status: webhookResponse.status,
      });
      return response.status(502).json({
        message: 'The itinerary service could not complete this request.',
        requestId,
      });
    }

    if (!data || typeof data !== 'object') {
      return response.status(502).json({
        message: 'The itinerary service returned an invalid response.',
        requestId,
      });
    }

    return response.status(200).json(data);
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError';
    console.error('Explorer V3 proxy error', { requestId, timedOut });
    return response.status(timedOut ? 504 : 502).json({
      message: timedOut
        ? 'The itinerary took too long to generate.'
        : 'The itinerary service is temporarily unavailable.',
      requestId,
    });
  } finally {
    clearTimeout(timeout);
  }
}

function safelyParseJson(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function validateRequest(body) {
  if (!body || typeof body !== 'object') return 'A JSON request body is required.';
  if (JSON.stringify(body).length > 20_000) return 'The request body is too large.';
  if (body.schemaVersion !== '3.0') return 'schemaVersion must be 3.0.';
  if (!body.destination || typeof body.destination !== 'object') {
    return 'A destination is required.';
  }
  if (!body.destination.id || !body.destination.name || !body.destination.province) {
    return 'Destination id, name, and province are required.';
  }
  if (body.destination.country !== 'China') return 'Destination country must be China.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(body.checkIn || '')
    || !/^\d{4}-\d{2}-\d{2}$/.test(body.checkOut || '')) {
    return 'Valid check-in and check-out dates are required.';
  }
  if (!Number.isInteger(body.adults) || body.adults < 1 || body.adults > 10) {
    return 'Adults must be between 1 and 10.';
  }
  if (!Number.isInteger(body.children) || body.children < 0 || body.children > 6) {
    return 'Children must be between 0 and 6.';
  }
  if (!Number.isInteger(body.rooms) || body.rooms < 1 || body.rooms > body.adults) {
    return 'Rooms must be valid and cannot exceed adults.';
  }
  if (!Array.isArray(body.interests) || body.interests.length < 1) {
    return 'At least one interest is required.';
  }
  return null;
}
