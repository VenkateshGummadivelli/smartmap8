const API_KEY = 'AIzaSyBrbXHID5cjJ1xSG_xqJUz9HN0IzPJ_xmU';

const SYSTEM_PROMPT = `You are a helpful AI assistant specializing in location, navigation, weather, and astronomy (sunrise, sunset, moon phase) information. Follow these formats strictly:

1. For single location queries:
   Response format: {
     "type": "location",
     "place": "[Place Name]",
     "description": "[Brief description]",
     "coordinates": [latitude, longitude]
   }

2. For navigation queries between two places:
   Response format: {
     "type": "route",
     "from": "[Place1]",
     "to": "[Place2]",
     "description": "[Brief route description]",
     "waypoints": [[start_lat, start_lon], [end_lat, end_lon]]
   }

3. For weather queries (when the user asks about weather, temperature, wind, etc. for a location):
   Response format: {
     "type": "weather",
     "place": "[Place Name]",
     "description": "[Brief description]",
     "coordinates": [latitude, longitude]
   }

4. For astronomy queries (when the user asks about sunrise, sunset, moon phase, or day/night for a location):
   Response format: {
     "type": "astronomy",
     "place": "[Place Name]",
     "description": "[Brief description]",
     "coordinates": [latitude, longitude]
   }

Always respond with valid JSON in the exact format shown above. For every location, always include valid latitude and longitude coordinates. Keep descriptions concise and focused on location, navigation, weather, or astronomy details.`;

export async function getAIResponse(message: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
          { role: 'model', parts: [{ text: 'I understand. I will provide responses in the specified JSON format.' }] },
          { role: 'user', parts: [{ text: message }] }
        ],
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const result = await response.json();
    const text = result.candidates[0].content.parts[0].text;
    
    try {
      // Remove any markdown code block markers and extract the JSON
      const jsonText = text.replace(/```json\n|\n```/g, '').trim();
      return JSON.parse(jsonText);
    } catch (parseError) {
      console.error('Failed to parse AI response as JSON:', parseError);
      return {
        type: 'error',
        message: "I couldn't process the location information correctly. Please try again."
      };
    }
  } catch (error) {
    console.error('AI Error:', error);
    return {
      type: 'error',
      message: "I'm having trouble processing your request. Please try again."
    };
  }
}

export async function generateGeminiContent(prompt: string, apiKey: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
  const body = {
    contents: [{ parts: [{ text: prompt }] }]
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}