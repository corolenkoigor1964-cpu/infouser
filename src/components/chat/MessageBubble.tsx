import React from 'react';
import { Bot, User, Clock } from 'lucide-react';
import ProductCard from './ProductCard';
import { Message } from '../../types/chat';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isBot = message.sender === 'bot';
  
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ru-RU', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (message.type === 'product' && message.data) {
    return (
      <div className={`flex gap-3 ${isBot ? '' : 'flex-row-reverse'}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isBot ? 'bg-blue-600' : 'bg-gray-600'
        }`}>
          {isBot ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
        </div>
        <div className={`max-w-sm ${isBot ? 'mr-auto' : 'ml-auto'}`}>
          <div className={`rounded-2xl px-4 py-3 mb-2 ${
            isBot ? 'bg-white shadow-sm' : 'bg-blue-600 text-white'
          }`}>
            <p className={`text-sm ${isBot ? 'text-gray-900' : 'text-white'}`}>
              {message.text}
            </p>
          </div>
          <div className="grid gap-3">
            {message.data.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className={`text-xs text-gray-500 mt-2 ${isBot ? 'text-left' : 'text-right'} flex items-center gap-1`}>
            <Clock className="w-3 h-3" />
            {formatTime(message.timestamp)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex gap-3 ${isBot ? '' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isBot ? 'bg-blue-600' : 'bg-gray-600'
      }`}>
        {isBot ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
      </div>
      <div className={`max-w-sm ${isBot ? 'mr-auto' : 'ml-auto'}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          isBot ? 'bg-white shadow-sm' : 'bg-blue-600 text-white'
        }`}>
          <p className={`text-sm leading-relaxed whitespace-pre-line ${
            isBot ? 'text-gray-900' : 'text-white'
          }`}>
            {message.text}
          </p>
        </div>
        <p className={`text-xs text-gray-500 mt-2 ${isBot ? 'text-left' : 'text-right'} flex items-center gap-1 ${
          isBot ? '' : 'flex-row-reverse'
        }`}>
          <Clock className="w-3 h-3" />
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}