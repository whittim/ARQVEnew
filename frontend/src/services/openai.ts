import { OPENAI_API_KEY } from '@env';

export async function aiStylistChat(system: string, user: string): Promise<string> {
  try {
    // Use OpenAI API key if available
    if (OPENAI_API_KEY && OPENAI_API_KEY.startsWith('sk-')) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.7,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No response from AI';
    }

    // Fallback to Emergent Universal LLM Key via backend
    const backendUrl = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8001';
    const response = await fetch(`${backendUrl}/api/ai-chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        system,
        user,
      }),
    });

    if (!response.ok) {
      throw new Error(`Backend AI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.response || 'No response from AI';
  } catch (error) {
    console.error('AI Stylist Chat Error:', error);
    return 'Sorry, the AI stylist is currently unavailable. Please try again later.';
  }
}