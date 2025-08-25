import { OPENAI_API_KEY } from '@env';
import { config } from '../config';

export async function aiStylistChat(system: string, user: string): Promise<string> {
  try {
    // Use OpenAI API key if available (production/user provided)
    let apiKey = OPENAI_API_KEY;
    let apiUrl = config.openai.apiUrl;
    
    // Fallback to Emergent Universal LLM Key for local testing only
    if (!apiKey || !apiKey.startsWith('sk-proj-') && !apiKey.startsWith('sk-')) {
      console.log('Using Emergent Universal LLM Key for local testing');
      apiKey = config.emergentLlmKey;
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: config.openai.model,
        temperature: config.openai.temperature,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenAI API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'No response from AI';
  } catch (error) {
    console.error('AI Stylist Chat Error:', error);
    if (error instanceof Error && error.message.includes('401')) {
      return 'Please check your OpenAI API key. You can add it in your .env file or use EAS secrets for production builds.';
    }
    return 'Sorry, the AI stylist is currently unavailable. Please try again later.';
  }
}