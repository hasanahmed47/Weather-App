import axios from 'axios';

export const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
export const API_KEY = 'f00c38e0279b7bc85480c3fe775d518c';
export const GEOCODING_URL = 'https://api.openweathermap.org/geo/1.0/direct';


export async function fetchWeatherByCity(city) {
  try {
    //axios
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        units: 'metric',
        appid: API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to fetch weather'
    );
  }
}

// fetch weather by coordinates
export async function fetchWeatherByCoords(lat, lon) {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        lat,
        lon,
        units: 'metric',
        appid: API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to fetch location weather'
    );
  }
}