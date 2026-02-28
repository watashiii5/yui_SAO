// memory.js
// Simple localStorage-based memory for Yui

const MEMORY_KEY = 'yui_memories';

export function saveMemory(entry) {
  const memories = getMemories();
  memories.push({ ...entry, timestamp: Date.now() });
  localStorage.setItem(MEMORY_KEY, JSON.stringify(memories));
}

export function getMemories() {
  const data = localStorage.getItem(MEMORY_KEY);
  return data ? JSON.parse(data) : [];
}

export function clearMemories() {
  localStorage.removeItem(MEMORY_KEY);
}
