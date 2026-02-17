import axios from 'axios';
import { GEOCODING_URL, API_KEY } from './weatherApi';

export async function fetchLocationSuggestions(q, limit = 5) {
  if (!q) return [];
  try {
    const response = await axios.get(GEOCODING_URL, {
      params: { q, limit, appid: API_KEY },
    });

    return response.data;
  } catch (err) {
    console.error('Geocoding error', err);
    return [];
  }
}
