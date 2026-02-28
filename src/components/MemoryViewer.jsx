import React, { useState } from 'react';
import { getMemories, saveMemory, clearMemories } from '../services/memory';

const MemoryViewer = () => {
  const [memories, setMemories] = useState(getMemories());

  const handleClear = () => {
    clearMemories();
    setMemories([]);
  };

  return (
    <div className="fantasy-card" style={{ marginTop: 24 }}>
      <h3 className="fantasy-title">Yui's Memories</h3>
      {memories.length === 0 ? (
        <div>No memories yet.</div>
      ) : (
        <ul style={{ maxHeight: 120, overflowY: 'auto', padding: 0 }}>
          {memories.map((m, i) => (
            <li key={i} style={{ fontSize: 14, marginBottom: 4, listStyle: 'none' }}>
              <b>{new Date(m.timestamp).toLocaleTimeString()}:</b> {m.text}
            </li>
          ))}
        </ul>
      )}
      <button onClick={handleClear} className="fantasy-btn" style={{ marginTop: 8, minWidth: 120 }}>🧚‍♂️ Clear Memories</button>
    </div>
  );
};

export default MemoryViewer;
