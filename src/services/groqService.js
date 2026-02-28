// groqService.js
// Service to call Groq API for chat completions

const API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export async function getGroqChatCompletion(messages) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: 'openai/gpt-oss-120b', // Use a currently supported Groq model from Groq Playground
      messages,
      max_tokens: 256,
      temperature: 0.7,
    }),
  });
  if (!response.ok) {
    let errText = await response.text();
    console.error('Groq API error:', response.status, errText);
    throw new Error('Groq API error: ' + response.status + ' ' + errText);
  }
  const data = await response.json();
  return data.choices[0].message.content;
}
