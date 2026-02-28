
import './App.css';
import Chat from './components/Chat.jsx';
import Avatar from './components/Avatar.jsx';
import MemoryViewer from './components/MemoryViewer.jsx';

import React, { useState } from 'react';

function App() {
  const [speaking, setSpeaking] = useState(false);
  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', padding: 0 }}>
      <div className="fantasy-card" style={{ marginTop: 32 }}>
        <h1 className="fantasy-title">Yui Fairy Companion</h1>
        <Avatar speaking={speaking} />
      </div>
      <div className="fantasy-card">
        <Chat setSpeaking={setSpeaking} />
      </div>
      <div className="fantasy-card">
        <MemoryViewer />
      </div>
      <p style={{ marginTop: 32, color: '#2e7d32', textAlign: 'center', fontFamily: 'Cinzel Decorative, Papyrus, fantasy' }}>
        Powered by React, Vite, ElevenLabs, and Groq<br />
        <span style={{ fontSize: '1.1em', color: '#7ed957' }}>Welcome to the Fairy Forest!</span>
      </p>
    </div>
  );
}

export default App;
