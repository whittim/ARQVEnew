import { config } from '../config';

interface WeatherData {
  tmax: number;
  tmin: number;
}

export async function dailyHighLowByCity(city: string): Promise<WeatherData> {
  try {
    // Step 1: Geocode city to get lat/lon
    const geocodeUrl = `${config.weather.geocodingUrl}?name=${encodeURIComponent(city)}&count=1`;
    const geocodeResponse = await fetch(geocodeUrl);
    
    if (!geocodeResponse.ok) {
      throw new Error(`Geocoding failed: ${geocodeResponse.status}`);
    }
    
    const geocodeData = await geocodeResponse.json();
    
    if (!geocodeData.results || geocodeData.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }
    
    const { latitude, longitude } = geocodeData.results[0];
    
    // Step 2: Get weather forecast
    const weatherUrl = `${config.weather.forecastUrl}?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
    const weatherResponse = await fetch(weatherUrl);
    
    if (!weatherResponse.ok) {
      throw new Error(`Weather API failed: ${weatherResponse.status}`);
    }
    
    const weatherData = await weatherResponse.json();
    
    // Get today's temperatures (first day in the array)
    const tmax = weatherData.daily.temperature_2m_max[0];
    const tmin = weatherData.daily.temperature_2m_min[0];
    
    if (typeof tmax !== 'number' || typeof tmin !== 'number') {
      throw new Error('Invalid weather data received');
    }
    
    return { tmax, tmin };
  } catch (error) {
    console.error('Weather API Error:', error);
    throw error;
  }
}