// ElevenLabs voice synthesis service
// Replace 'YOUR_ELEVENLABS_API_KEY' with your actual API key

const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = '1fK372NRdMvkP9l7we6q'; // Custom Yui voice
const BASE_URL = 'https://api.elevenlabs.io/v1/text-to-speech';

export async function synthesizeSpeech(text) {
  const response = await fetch(`${BASE_URL}/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Accept': 'audio/mpeg',
      'Content-Type': 'application/json',
      'xi-api-key': ELEVENLABS_API_KEY,
    },
    body: JSON.stringify({
      text,
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.5
      }
    })
  });
  if (!response.ok) throw new Error('Failed to synthesize speech');
  return response.arrayBuffer();
}
