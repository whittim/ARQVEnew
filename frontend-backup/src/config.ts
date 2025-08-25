// ARQVE App Configuration
export const config = {
  // OpenAI Configuration
  openai: {
    apiUrl: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-4o-mini',
    temperature: 0.7,
  },
  
  // Weather API Configuration  
  weather: {
    geocodingUrl: 'https://geocoding-api.open-meteo.com/v1/search',
    forecastUrl: 'https://api.open-meteo.com/v1/forecast',
  },
  
  // Emergent Universal LLM Key for local testing
  // NOTE: This should NOT be used in production - only for local development
  emergentLlmKey: 'sk-emergent-a927c53C3Cb74E9C88',
};