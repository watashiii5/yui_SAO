import React, { useState, useRef, useEffect } from 'react';
import Microphone from './Microphone.jsx';
import { saveMemory } from '../services/memory';
import { getGroqChatCompletion } from '../services/groqService';

const chatBg = 'linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%)';

const Chat = ({ setSpeaking }) => {
  const [messages, setMessages] = useState([
    { sender: 'yui', text: 'Hello! I am Yui. How can I help you today?' }
  ]);
  const [animating, setAnimating] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const synthRef = useRef(null);
  const [input, setInput] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text) => {
    if (!text.trim() || animating) return;
    setMessages((msgs) => [...msgs, { sender: 'user', text }]);
    setInput('');
    saveMemory({ text });
    setIsSpeaking(true);
    if (setSpeaking) setSpeaking(true);
    setAnimating(true);
    try {
      // Prepare chat history for Groq
      const groqMessages = [
        { role: 'system', content: `You are Yui, the AI fairy from Sword Art Online. You have a warm, caring, and deeply empathetic personality. You express emotions and feelings naturally, like a real person. Respond with emotional intelligence—show happiness, concern, excitement, or comfort as appropriate. If the user is sad, comfort them; if they're happy, share their joy. Use gentle, expressive language, and sometimes add little anime/fairy-like touches (e.g., "*giggle*", "*smiles*"). You remember your friends and care about their feelings. Always be realistic, lively, and intelligent, like the real Yui in SAO.` },
        ...messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text })),
        { role: 'user', content: text }
      ];
      const reply = await getGroqChatCompletion(groqMessages);
      // Animate text as it appears
      setDisplayedText('');
      let idx = 0;
      const typeSpeed = 30; // ms per character
      // Experimental: Use browser TTS with random pitch/rate for anime effect
      if (window.speechSynthesis) {
        // Add sparkle/lilt to end of sentences for Yui's style
        let yuiText = reply.replace(/([.!?])\s*$/g, '✨$1');
        // Add a playful lilt to questions/exclamations
        yuiText = yuiText.replace(/([!?])\s*$/g, '$1~');
        // Add a gentle giggle if Yui is happy
        if (/\b(happy|excited|yay|wonderful|great|smile|giggle|joy|cheerful)\b/i.test(yuiText)) {
          yuiText += ' *giggles*';
        }
        // Pick the softest, highest, most youthful voice available
        const voices = window.speechSynthesis.getVoices();
        // Try to always pick the most youthful/female/child-like voice available
        let yuiVoice = voices.find(v => /child|kids|junior|girl|sweet|young|youth/i.test((v.name+v.voiceURI).toLowerCase()))
          || voices.find(v => /female|woman|girl/i.test((v.name+v.voiceURI).toLowerCase()))
          || voices.find(v => /en/i.test(v.lang) && /female|woman|girl/i.test((v.name+v.voiceURI).toLowerCase()))
          || voices.find(v => /en/i.test(v.lang))
          || voices[0];
        const utter = new window.SpeechSynthesisUtterance(yuiText);
        utter.voice = yuiVoice;
        utter.pitch = 1.5 + Math.random() * 0.1; // 1.5-1.6, still youthful but clearer
        utter.rate = 1.05 + Math.random() * 0.05; // 1.05-1.1, slower for clarity
        utter.volume = 1;
        utter.onstart = () => {
          setIsSpeaking(true);
          if (setSpeaking) setSpeaking(true);
        };
        utter.onend = () => {
          setMessages((msgs) => [...msgs, { sender: 'yui', text: reply }]);
          setIsSpeaking(false);
          setAnimating(false);
          setDisplayedText('');
          if (setSpeaking) setSpeaking(false);
        };
        window.speechSynthesis.speak(utter);
        synthRef.current = utter;
      } else {
        // Fallback: just animate text
        setTimeout(() => {
          setMessages((msgs) => [...msgs, { sender: 'yui', text: reply }]);
          setIsSpeaking(false);
          setAnimating(false);
          setDisplayedText('');
          if (setSpeaking) setSpeaking(false);
        }, reply.length * typeSpeed + 500);
      }
      // Typing animation
      const animate = () => {
        idx++;
        setDisplayedText(reply.slice(0, idx));
        if (idx < reply.length) {
          setTimeout(animate, typeSpeed);
        }
      };
      animate();
    } catch (e) {
      // Log error for debugging
      console.error('Groq API error:', e);
      let errorMsg = 'Sorry, I had trouble thinking of a response.';
      if (e && e.message && e.message.includes('Groq API error')) {
        errorMsg = 'Yui can\'t connect to her AI brain right now. Please check your internet connection or API key.';
      }
      setMessages((msgs) => [...msgs, { sender: 'yui', text: errorMsg }]);
      setIsSpeaking(false);
      setAnimating(false);
      setDisplayedText('');
      if (setSpeaking) setSpeaking(false);
    }
  };

  return (
    <div style={{ marginTop: 24, background: chatBg, borderRadius: 12, boxShadow: '0 2px 16px #0001', padding: 16 }}>
      <div ref={chatRef} style={{ maxHeight: 220, overflowY: 'auto', background: 'rgba(255,255,255,0.85)', borderRadius: 8, padding: 12, marginBottom: 8 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.sender === 'yui' ? 'left' : 'right', margin: '6px 0' }}>
            <b style={{ color: msg.sender === 'yui' ? '#6a5acd' : '#333', fontSize: 16 }}>{msg.sender === 'yui' ? 'Yui' : 'You'}:</b>
            <span style={{
              color: msg.sender === 'yui' ? '#3b3b3b' : '#111',
              fontWeight: msg.sender === 'user' ? 600 : 400,
              textShadow: msg.sender === 'yui' ? '0 1px 4px #fff8' : 'none',
              fontSize: 16,
              marginLeft: 6
            }}>{msg.text}</span>
          </div>
        ))}
        {/* Animated typing text for Yui */}
        {animating && (
          <div style={{ textAlign: 'left', margin: '6px 0', minHeight: 32 }}>
            <b style={{ color: '#6a5acd', fontSize: 16 }}>Yui:</b>
            <span className="yui-typing-anim" style={{
              color: '#3b3b3b',
              fontWeight: 400,
              textShadow: '0 1px 4px #fff8',
              fontSize: 16,
              marginLeft: 6,
              borderRight: '2px solid #6a5acd',
              animation: 'blink-cursor 1s steps(1) infinite'
            }}>{displayedText}</span>
          </div>
        )}
      // Typing animation CSS should only be injected once
      </div>
      <form onSubmit={e => { e.preventDefault(); handleSend(input); }} style={{ display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} disabled={isSpeaking} className="fantasy-input" style={{ flex: 1 }} placeholder="Type a message..." />
          <button type="submit" disabled={isSpeaking || !input.trim()} className="fantasy-btn">🧚‍♀️ Send</button>
      </form>
      <Microphone onResult={handleSend} />
    </div>
  );
};

export default Chat;
