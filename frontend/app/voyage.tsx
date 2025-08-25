import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SectionHeader } from '../src/components/SectionHeader';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';
import { theme } from '../src/theme';
import { dailyHighLowByCity } from '../src/services/weather';
import { aiStylistChat } from '../src/services/openai';

interface WeatherData {
  tmax: number;
  tmin: number;
}

export default function VoyageScreen() {
  const [city, setCity] = useState('Tokyo');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  
  const [aiResponse, setAiResponse] = useState<string>('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Load weather for default city on mount
  useEffect(() => {
    handleGetWeather();
  }, []);

  const handleGetWeather = async () => {
    if (!city.trim()) return;

    setWeatherLoading(true);
    setWeatherError(null);
    
    try {
      const data = await dailyHighLowByCity(city.trim());
      setWeather(data);
    } catch (error) {
      console.error('Weather error:', error);
      setWeatherError(error instanceof Error ? error.message : 'Failed to fetch weather');
      setWeather(null);
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleAskAI = async () => {
    if (!weather) {
      setAiError('Please get weather data first');
      return;
    }

    setAiLoading(true);
    setAiError(null);
    setAiResponse('');

    try {
      const systemPrompt = "You are ARQVE's AI Stylist. Be concise, stylish, and specific. Always suggest full looks (layers, shoes, accessories). Offer 2–3 options when relevant.";
      
      const userPrompt = `Destination: ${city}
Weather highs/lows: ${weather.tmax}°C / ${weather.tmin}°C
Activities: nice dinners, museums, 2 nightlife events
Style: neutral palette, tailored

Task: Plan 3 looks with shoes & accessories. Include 3 quick pro tips.`;

      const response = await aiStylistChat(systemPrompt, userPrompt);
      setAiResponse(response);
    } catch (error) {
      console.error('AI error:', error);
      setAiError(error instanceof Error ? error.message : 'Failed to get AI response');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <SectionHeader title="Trip" />
          
          <Card>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Destination City</Text>
              <TextInput
                style={styles.textInput}
                value={city}
                onChangeText={setCity}
                placeholder="Enter city name"
                placeholderTextColor={theme.colors.grayText}
              />
            </View>

            <View style={styles.weatherContainer}>
              <Text style={styles.weatherLabel}>Today:</Text>
              {weatherLoading ? (
                <Text style={styles.weatherText}>Loading weather...</Text>
              ) : weather ? (
                <Text style={styles.weatherText}>
                  {Math.round(weather.tmax)}° / {Math.round(weather.tmin)}°
                </Text>
              ) : (
                <Text style={styles.weatherText}>Weather: —</Text>
              )}
            </View>
            
            {weatherError && (
              <Text style={styles.errorText}>{weatherError}</Text>
            )}

            <View style={styles.buttonContainer}>
              <Button 
                title="Get Weather" 
                onPress={handleGetWeather}
                variant="outline"
                disabled={weatherLoading || !city.trim()}
              />
            </View>
          </Card>

          <SectionHeader title="AI Stylist" />
          
          <View style={styles.buttonContainer}>
            <Button 
              title="Ask for Outfit Plan" 
              onPress={handleAskAI}
              disabled={aiLoading || !weather}
            />
          </View>

          {aiLoading && (
            <Card>
              <Text style={styles.loadingText}>AI is crafting your perfect looks...</Text>
            </Card>
          )}

          {aiError && (
            <Card>
              <Text style={styles.errorText}>{aiError}</Text>
            </Card>
          )}

          {aiResponse && (
            <Card>
              <Text style={styles.aiResponseText}>{aiResponse}</Text>
            </Card>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.sm,
    paddingBottom: theme.spacing.lg,
  },
  inputContainer: {
    marginBottom: theme.spacing.sm,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.foreground,
    marginBottom: theme.spacing.xs,
  },
  textInput: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    padding: theme.spacing.sm,
    fontSize: 16,
    color: theme.colors.foreground,
    backgroundColor: theme.colors.background,
  },
  weatherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  weatherLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.foreground,
    marginRight: theme.spacing.xs,
  },
  weatherText: {
    fontSize: 16,
    color: theme.colors.grayText,
  },
  buttonContainer: {
    marginTop: theme.spacing.sm,
  },
  loadingText: {
    fontSize: 16,
    color: theme.colors.grayText,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 14,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
  },
  aiResponseText: {
    fontSize: 16,
    color: theme.colors.foreground,
    lineHeight: 24,
  },
});