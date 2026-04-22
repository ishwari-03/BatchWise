import groq from '../config/groq.js';

export const chat = async (req, res, next) => {
  try {
    const { message, history = [] } = req.body;
    
    // Ensure history is an array and limit to last 6 messages
    const safeHistory = Array.isArray(history) ? history.slice(-6) : [];

    const messages = [
      {
        role: 'system',
        content: `You are BatchWise AI, a campus placement and learning assistant built for Indian engineering students.
Help students with: placement preparation, interview experiences, DSA tips, resume advice, company-specific insights, and navigating campus life.
Be concise, practical, and encouraging. Use bullet points for step-by-step advice.
Base your answers on common student experiences at Indian engineering colleges.`
      },
      ...safeHistory,
      { role: 'user', content: message }
    ];

    const stream = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages,
      stream: true,
      max_tokens: 500
    });

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    for await (const chunk of stream) {
      const text = chunk.choices[0]?.delta?.content || '';
      res.write(`data: ${JSON.stringify({ text })}\n\n`);
    }
    
    res.end();
  } catch (error) {
    console.error('Groq Error:', error);
    if (!res.headersSent) {
      next(error);
    } else {
      res.end();
    }
  }
};
