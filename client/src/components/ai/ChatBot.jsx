import React, { useState, useRef, useEffect } from 'react';
import useUiStore from '../../store/uiStore';
import { streamChat } from '../../api/ai.api';
import { MessageCircle, X, Send } from 'lucide-react';
import useAuthStore from '../../store/authStore';

const ChatBot = () => {
  const { chatOpen, toggleChat } = useUiStore();
  const { isAuthenticated } = useAuthStore();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi there! I am BatchWise AI. How can I help you with your placement prep today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatOpen]);

  if (!isAuthenticated) return null;

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({ role: m.role, content: m.content }));
    
    let assistantMessage = '';
    setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

    const onChunk = (text) => {
      assistantMessage += text;
      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1].content = assistantMessage;
        return newMsgs;
      });
    };

    const onDone = () => {
      setIsLoading(false);
    };

    const onError = (error) => {
      console.error(error);
      setIsLoading(false);
      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1].content = 'Sorry, I encountered an error. Please try again.';
        return newMsgs;
      });
    };

    await streamChat(userMessage.content, history, onChunk, onDone, onError);
  };

  return (
    <>
      <button 
        onClick={toggleChat}
        className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-transform hover:scale-105 z-50 ${chatOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <MessageCircle size={28} />
      </button>

      <div className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 w-[calc(100vw-3rem)] md:w-96 h-[500px] max-h-[80vh] bg-surface border border-border shadow-2xl rounded-2xl flex flex-col z-50 transition-all origin-bottom-right ${chatOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        {/* Header */}
        <div className="bg-primary text-white p-4 rounded-t-2xl flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold">
              AI
            </div>
            <div>
              <h3 className="font-bold text-sm">BatchWise AI</h3>
              <p className="text-white/70 text-xs">Always here to help</p>
            </div>
          </div>
          <button onClick={toggleChat} className="text-white/80 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-br-sm' 
                  : 'bg-white border border-border text-text-primary rounded-bl-sm shadow-sm'
              }`}>
                {msg.role === 'assistant' && !msg.content ? (
                  <span className="flex gap-1 py-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
                  </span>
                ) : (
                  <div className="text-sm prose-sm whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={endOfMessagesRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white rounded-b-2xl border-t border-border shrink-0">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about placement prep..."
              className="w-full bg-slate-100 rounded-xl pl-4 pr-12 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50"
              disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-2 bg-primary text-white rounded-lg disabled:opacity-50 hover:bg-primary-dark transition-colors"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ChatBot;
