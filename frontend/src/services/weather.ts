interface WeatherData {
  tmax: number;
  tmin: number;
}

export async function dailyHighLowByCity(city: string): Promise<WeatherData> {
  try {
    // Step 1: Geocode city to get lat/lon
    const geocodeResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    
    if (!geocodeResponse.ok) {
      throw new Error(`Geocoding failed: ${geocodeResponse.status}`);
    }
    
    const geocodeData = await geocodeResponse.json();
    
    if (!geocodeData.results || geocodeData.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }
    
    const { latitude, longitude } = geocodeData.results[0];
    
    // Step 2: Get weather forecast
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
    );
    
    if (!weatherResponse.ok) {
      throw new Error(`Weather API failed: ${weatherResponse.status}`);
    }
    
    const weatherData = await weatherResponse.json();
    
    // Get today's temperatures (first day in the array)
    const tmax = weatherData.daily.temperature_2m_max[0];
    const tmin = weatherData.daily.temperature_2m_min[0];
    
    return { tmax, tmin };
  } catch (error) {
    console.error('Weather API Error:', error);
    throw error;
  }
}