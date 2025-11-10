import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Bot } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';

interface ChatbotProps {
  onBack: () => void;
  diseaseContext?: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function Chatbot({ onBack, diseaseContext }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    // Welcome message
    const welcomeMessage: Message = {
      id: '1',
      role: 'assistant',
      content: diseaseContext
        ? t('chatbot.welcomeWithContext', { disease: diseaseContext })
        : t('chatbot.welcome'),
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, [diseaseContext, t]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getMockResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('fungicide') || lowerMessage.includes('pesticide') || 
        lowerMessage.includes('fungisida') || lowerMessage.includes('pestisida')) {
      return t('chat.fungicide');
    }
    
    if (lowerMessage.includes('fertilizer') || lowerMessage.includes('nutrient') ||
        lowerMessage.includes('pupuk') || lowerMessage.includes('nutrisi')) {
      return t('chat.fertilizer');
    }
    
    if (lowerMessage.includes('prevention') || lowerMessage.includes('prevent') ||
        lowerMessage.includes('pencegahan') || lowerMessage.includes('cegah')) {
      return t('chat.prevention');
    }
    
    if (lowerMessage.includes('organic') || lowerMessage.includes('natural') ||
        lowerMessage.includes('organik') || lowerMessage.includes('alami')) {
      return t('chat.organic');
    }

    // Default response
    return t('chat.default');
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getMockResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-4 flex items-center gap-3 shadow-lg">
        <button onClick={onBack} className="p-1 hover:bg-emerald-700 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <Bot className="w-8 h-8 bg-white/20 p-1.5 rounded-lg" />
        <div>
          <h1>{t('chatbot.title')}</h1>
          <p className="text-sm text-emerald-100">{t('chatbot.subtitle')}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl p-4 shadow-md ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-emerald-600 to-green-600 text-white'
                  : 'bg-white text-gray-800 border border-emerald-100'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-2">
                  <Bot className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs text-emerald-600">{t('chatbot.aiLabel')}</span>
                </div>
              )}
              <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
              <p
                className={`text-xs mt-2 ${
                  message.role === 'user' ? 'text-emerald-100' : 'text-gray-400'
                }`}
              >
                {message.timestamp.toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl p-4 shadow-md border border-emerald-100">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-lime-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t-2 border-emerald-200 p-4 bg-white shadow-lg">
        <div className="max-w-4xl mx-auto flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={t('chatbot.placeholder')}
            className="flex-1 resize-none border-2 border-emerald-300 rounded-xl p-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
            rows={1}
            style={{ maxHeight: '120px' }}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-6 shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}