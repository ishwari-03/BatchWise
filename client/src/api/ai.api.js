const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const streamChat = async (message, history, onChunk, onDone, onError) => {
  try {
    const token = localStorage.getItem('batchwise_token');
    
    // We use standard fetch for streaming
    const response = await fetch(`${API_URL}/ai/chat`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ message, history })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n\n');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const dataStr = line.replace('data: ', '');
            if (dataStr.trim() === '[DONE]') continue; // Groq/OpenAI specific if used
            
            const p = JSON.parse(dataStr);
            if (p.text) {
              onChunk(p.text);
            }
          } catch (e) {
            console.error('JSON parse error', e, line);
          }
        }
      }
    }
    
    onDone();
  } catch (error) {
    onError(error);
  }
};
