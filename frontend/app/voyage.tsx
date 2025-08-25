import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

interface WeatherData {
  tmax: number;
  tmin: number;
}

export default function Voyage() {
  const [city, setCity] = useState('Tokyo');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string>('');
  const [aiLoading, setAiLoading] = useState(false);

  const handleGetWeather = async () => {
    if (!city.trim()) return;

    setWeatherLoading(true);
    
    try {
      // Call Open-Meteo Weather API
      const geocodeResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.trim())}&count=1`
      );
      
      if (!geocodeResponse.ok) throw new Error('Geocoding failed');
      
      const geocodeData = await geocodeResponse.json();
      
      if (!geocodeData.results || geocodeData.results.length === 0) {
        throw new Error(`City "${city}" not found`);
      }
      
      const { latitude, longitude } = geocodeData.results[0];
      
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      
      if (!weatherResponse.ok) throw new Error('Weather API failed');
      
      const weatherData = await weatherResponse.json();
      
      const tmax = weatherData.daily.temperature_2m_max[0];
      const tmin = weatherData.daily.temperature_2m_min[0];
      
      setWeather({ tmax, tmin });
    } catch (error) {
      Alert.alert('Weather Error', error instanceof Error ? error.message : 'Failed to fetch weather');
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleAskAI = async () => {
    if (!weather) {
      Alert.alert('Error', 'Please get weather data first');
      return;
    }

    setAiLoading(true);
    setAiResponse('');

    try {
      const backendUrl = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8001';
      const response = await fetch(`${backendUrl}/api/ai-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          system: "You are ARQVE's AI Stylist. Be concise, stylish, and specific. Always suggest full looks (layers, shoes, accessories). Offer 2–3 options when relevant.",
          user: `Destination: ${city}
Weather highs/lows: ${weather.tmax}°C / ${weather.tmin}°C
Activities: nice dinners, museums, 2 nightlife events
Style: neutral palette, tailored

Task: Plan 3 looks with shoes & accessories. Include 3 quick pro tips.`
        }),
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const data = await response.json();
      setAiResponse(data.response || 'No response from AI');
    } catch (error) {
      Alert.alert('AI Error', error instanceof Error ? error.message : 'Failed to get AI response');
    } finally {
      setAiLoading(false);
    }
  };

  // Load weather for default city on mount
  useEffect(() => {
    handleGetWeather();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.sectionHeader}>TRIP</Text>
        
        <View style={styles.card}>
          <Text style={styles.inputLabel}>Destination City</Text>
          <TextInput
            style={styles.textInput}
            value={city}
            onChangeText={setCity}
            placeholder="Enter city name"
            placeholderTextColor="#6B6B6B"
          />

          <View style={styles.weatherContainer}>
            <Text style={styles.weatherLabel}>Today:</Text>
            {weatherLoading ? (
              <Text style={styles.weatherText}>Loading...</Text>
            ) : weather ? (
              <Text style={styles.weatherText}>
                {Math.round(weather.tmax)}° / {Math.round(weather.tmin)}°
              </Text>
            ) : (
              <Text style={styles.weatherText}>Weather: —</Text>
            )}
          </View>

          <TouchableOpacity 
            style={[styles.button, styles.outlineButton]} 
            onPress={handleGetWeather}
            disabled={weatherLoading || !city.trim()}
          >
            <Text style={styles.outlineButtonText}>Get Weather</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeader}>AI STYLIST</Text>
        
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]} 
          onPress={handleAskAI}
          disabled={aiLoading || !weather}
        >
          <Text style={styles.primaryButtonText}>Ask for Outfit Plan</Text>
        </TouchableOpacity>

        {aiLoading && (
          <View style={styles.card}>
            <Text style={styles.loadingText}>AI is crafting your perfect looks...</Text>
          </View>
        )}

        {aiResponse && (
          <View style={styles.card}>
            <Text style={styles.aiResponseText}>{aiResponse}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: '#111111',
    opacity: 0.7,
    marginBottom: 16,
    marginTop: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111111',
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  weatherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  weatherLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
    marginRight: 8,
  },
  weatherText: {
    fontSize: 16,
    color: '#6B6B6B',
  },
  button: {
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  primaryButton: {
    backgroundColor: '#111111',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#111111',
  },
  outlineButtonText: {
    color: '#111111',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingText: {
    fontSize: 16,
    color: '#6B6B6B',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  aiResponseText: {
    fontSize: 16,
    color: '#111111',
    lineHeight: 24,
  },
});