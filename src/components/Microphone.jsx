import React, { useState } from 'react';

const Microphone = ({ onResult }) => {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState(null);
  let recognition;

  const startListening = () => {
    setError(null);
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      setError('Speech Recognition not supported in this browser.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
      setListening(false);
    };
    recognition.onerror = (event) => {
      setError(event.error);
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    recognition.start();
    setListening(true);
  };

  return (
    <div style={{ marginTop: 16 }}>
      <button onClick={startListening} disabled={listening} className="fantasy-btn">
        {listening ? '✨ Listening...' : '🧚‍♀️ Speak'}
      </button>
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
};

export default Microphone;
