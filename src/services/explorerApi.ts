import {
  ExplorerItineraryRequest,
  ExplorerItineraryResponse,
} from '../types/explorer';

export const EXPLORER_API_PATH = '/api/itineraries/v3';

/**
 * This client calls only the application-owned V3 route. The server route will
 * authenticate, enforce limits, and forward the request to the isolated n8n
 * workflow. The browser never receives the n8n URL or provider credentials.
 */
export async function generateExplorerItinerary(
  request: ExplorerItineraryRequest,
  turnstileToken: string,
  signal?: AbortSignal,
): Promise<ExplorerItineraryResponse> {
  const response = await fetch(EXPLORER_API_PATH, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Turnstile-Token': turnstileToken,
    },
    body: JSON.stringify(request),
    credentials: 'same-origin',
    signal,
  });

  if (!response.ok) {
    const errorBody = await readError(response);
    throw new Error(
      response.status === 429
        ? 'You have reached the current itinerary limit.'
        : errorBody || 'We could not create the itinerary. Please try again.',
    );
  }

  const data: unknown = await response.json();
  if (!isExplorerResponse(data)) {
    throw new Error('The itinerary service returned an invalid V3 response.');
  }
  return data;
}

function isExplorerResponse(value: unknown): value is ExplorerItineraryResponse {
  if (!value || typeof value !== 'object') return false;
  const data = value as Partial<ExplorerItineraryResponse>;
  return data.schemaVersion === '3.0'
    && typeof data.requestId === 'string'
    && Boolean(data.destination)
    && Boolean(data.tripDetails)
    && Array.isArray(data.dailyPlan)
    && Array.isArray(data.accommodation)
    && data.accommodation.length === 5
    && Array.isArray(data.warnings);
}

async function readError(response: Response): Promise<string | null> {
  try {
    const body = await response.json() as { message?: unknown };
    return typeof body.message === 'string' ? body.message : null;
  } catch {
    return null;
  }
}
