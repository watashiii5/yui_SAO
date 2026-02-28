import React, { useState } from 'react';
import { synthesizeSpeech } from '../services/elevenlabs';
import Microphone from './Microphone.jsx';
import { saveMemory } from '../services/memory';

const Voice = () => {
  const [text, setText] = useState('Hello, I am Yui!');
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = async () => {
    setIsPlaying(true);
    try {
      const audioBuffer = await synthesizeSpeech(text);
      const blob = new Blob([audioBuffer], { type: 'audio/mpeg' });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onended = () => setIsPlaying(false);
      audio.play();
      saveMemory({ text });
    } catch (e) {
      alert('Error: ' + e.message);
      setIsPlaying(false);
    }
  };

  return (
    <div>
      <textarea value={text} onChange={e => setText(e.target.value)} rows={3} />
      <br />
      <button onClick={handleSpeak} disabled={isPlaying}>
        {isPlaying ? 'Speaking...' : 'Speak'}
      </button>
      <Microphone onResult={setText} />
    </div>
  );
};

export default Voice;
