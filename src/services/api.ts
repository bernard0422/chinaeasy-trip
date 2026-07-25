import { ApiResponse } from '../types/itinerary';

const API_URL = import.meta.env.PROD 
  ? 'https://n8n-oilhmbcr.sg-members-1.clawcloudrun.com/webhook/china-itinerary'
  : '/api/webhook/china-itinerary';

export async function generateItinerary(city: string, days: number): Promise<ApiResponse> {
  try {
    console.log('Making request to:', API_URL);
    console.log('Request payload:', { city, days });
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ city, days }),
      mode: 'cors',
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response text:', errorText);
      throw new Error(`Failed to generate itinerary: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Full API response:', JSON.stringify(data, null, 2));
    
    // Check if response has output property directly (the actual format!)
    if (data && data.output && typeof data.output === 'object') {
      console.log('Response has direct output property');
      return data as ApiResponse;
    }
    
    // Check if response is the output directly
    if (data && typeof data === 'object' && 'city' in data && 'days' in data && 'plan' in data) {
      console.log('Response is direct output format');
      return { output: data };
    }
    
    // Check if it's wrapped in an array with output property
    if (Array.isArray(data) && data.length > 0 && data[0]?.output) {
      console.log('Response is array with output property');
      return { output: data[0].output };
    }
    
    // Check if it's just an array with the data directly
    if (Array.isArray(data) && data.length > 0) {
      console.log('Response is array with direct data');
      return { output: data[0] };
    }
    
    console.error('Unexpected response format:', data);
    throw new Error('The API returned an unexpected format. Please check the n8n webhook configuration.');
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
