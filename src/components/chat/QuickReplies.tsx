import React from 'react';
import { MessageSquare, ShoppingBag, Calendar, Star, Zap, Phone, Gift, HelpCircle } from 'lucide-react';

interface QuickRepliesProps {
  onReply: (reply: string) => void;
}

const quickReplies = [
  { text: 'Каталог услуг', icon: ShoppingBag, color: 'bg-blue-500', emoji: '📋' },
  { text: 'Записаться на консультацию', icon: Calendar, color: 'bg-green-500', emoji: '📅' },
  { text: 'Цены и тарифы', icon: Zap, color: 'bg-orange-500', emoji: '💰' },
  { text: 'Актуальные акции', icon: Gift, color: 'bg-pink-500', emoji: '🎁' },
  { text: 'Оставить отзыв', icon: Star, color: 'bg-purple-500', emoji: '⭐' },
  { text: 'Контакты', icon: Phone, color: 'bg-teal-500', emoji: '📞' },
  { text: 'Помощь', icon: HelpCircle, color: 'bg-indigo-500', emoji: '❓' }
];

export default function QuickReplies({ onReply }: QuickRepliesProps) {
  return (
    <div className="p-4 border-t bg-gray-50">
      <p className="text-sm text-gray-600 mb-3 font-medium flex items-center gap-2">
        <MessageSquare className="w-4 h-4" />
        Быстрые команды:
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {quickReplies.map((reply) => {
          const Icon = reply.icon;
          return (
            <button
              key={reply.text}
              onClick={() => onReply(reply.text)}
              className={`
                ${reply.color} text-white px-3 py-2.5 rounded-lg text-xs font-medium 
                hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95
                flex items-center gap-2 justify-center text-center
                transform hover:-translate-y-0.5
              `}
            >
              <span className="text-base">{reply.emoji}</span>
              <span className="hidden sm:inline">{reply.text}</span>
              <span className="sm:hidden text-xs leading-tight">{reply.text.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 text-center">
        <p className="text-xs text-gray-500">💡 Совет: Попробуйте написать "помощь" для полного списка возможностей</p>
      </div>
    </div>
  );
}