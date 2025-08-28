import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Clock } from 'lucide-react';
import MessageBubble from './chat/MessageBubble';
import QuickReplies from './chat/QuickReplies';
import BookingForm from './chat/BookingForm';
import FeedbackForm from './chat/FeedbackForm';
import { Message, Product } from '../types/chat';

const products: Product[] = [
  {
    id: '1',
    name: 'Премиум консультация',
    price: 5000,
    description: 'Персональная консультация с экспертом по развитию бизнеса',
    image: 'https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg',
    available: true,
    category: 'Консультации'
  },
  {
    id: '2',
    name: 'Аудит бизнес-процессов',
    price: 15000,
    description: 'Комплексный анализ и оптимизация бизнес-процессов компании',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
    available: true,
    category: 'Аудит'
  },
  {
    id: '3',
    name: 'Стратегический план',
    price: 25000,
    description: 'Разработка стратегического плана развития на 12 месяцев',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    available: true,
    category: 'Планирование'
  },
  {
    id: '4',
    name: 'Цифровая трансформация',
    price: 35000,
    description: 'Комплексное внедрение цифровых решений для автоматизации бизнеса',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
    available: true,
    category: 'IT-решения'
  }
];

const faqData = [
  {
    keywords: ['заказать', 'купить', 'приобрести'],
    answer: 'Вы можете выбрать интересующую услугу в каталоге или написать "каталог". Затем нажмите кнопку "Заказать" и следуйте инструкциям.'
  },
  {
    keywords: ['сроки', 'время', 'выполнение'],
    answer: 'Сроки зависят от выбранной услуги:\n• Консультации: 1-2 дня\n• Аудит процессов: 1-2 недели\n• Стратегический план: 2-4 недели\n• Цифровая трансформация: 1-3 месяца'
  },
  {
    keywords: ['оплата', 'платить', 'деньги', 'способы'],
    answer: 'Мы принимаем оплату:\n• Банковскими картами (Visa, MasterCard)\n• Банковскими переводами\n• Электронными кошельками\n• Криптовалютой (по запросу)'
  },
  {
    keywords: ['отменить', 'отмена', 'вернуть'],
    answer: 'Заказ можно отменить в течение 24 часов после оформления без дополнительных комиссий. После начала работ возврат осуществляется частично согласно договору.'
  },
  {
    keywords: ['контакты', 'связь', 'телефон'],
    answer: 'Наши контакты:\n📞 +7 (495) 123-45-67\n📧 info@bizbot.ru\n🌐 www.bizbot.ru\n\nРабочие часы: Пн-Пт 9:00-18:00 МСК'
  },
  {
    keywords: ['команда', 'эксперты', 'специалисты'],
    answer: 'Наша команда включает 15+ опытных бизнес-консультантов, аналитиков и IT-специалистов с опытом работы в ведущих компаниях. Средний стаж - 8+ лет.'
  }
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Добро пожаловать! Я ваш виртуальный бизнес-помощник 🤖\n\nМогу помочь с:\n• Информацией о услугах\n• Ответами на вопросы\n• Записью на консультацию\n• Актуальными предложениями\n\nЧем могу быть полезен?',
      sender: 'bot',
      timestamp: new Date(Date.now() - 60000),
      type: 'text'
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const addMessage = (text: string, sender: 'user' | 'bot', type: 'text' | 'product' | 'booking' | 'feedback' = 'text', data?: any) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      type,
      data
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const simulateTyping = (duration?: number) => {
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), duration || (1000 + Math.random() * 1500));
  };

  const findBestResponse = (message: string) => {
    const lowerMessage = message.toLowerCase();
    
    // Найти наиболее релевантный FAQ
    for (const faq of faqData) {
      const matchCount = faq.keywords.filter(keyword => lowerMessage.includes(keyword)).length;
      if (matchCount > 0) {
        return faq.answer;
      }
    }
    
    return null;
  };

  const processUserMessage = (message: string) => {
    const lowerMessage = message.toLowerCase();
    
    simulateTyping();

    setTimeout(() => {
      // Проверка FAQ сначала
      const faqResponse = findBestResponse(message);
      if (faqResponse) {
        addMessage(faqResponse, 'bot');
        return;
      }

      // Специальные команды
      if (lowerMessage.includes('каталог') || lowerMessage.includes('продукт') || lowerMessage.includes('услуг')) {
        addMessage('Вот наш каталог услуг. Выберите интересующую позицию:', 'bot', 'product', products);
      } else if (lowerMessage.includes('запис') || lowerMessage.includes('встреч') || lowerMessage.includes('консультац')) {
        setShowBookingForm(true);
        addMessage('Отлично! Давайте запишем вас на консультацию. Заполните форму ниже:', 'bot', 'booking');
      } else if (lowerMessage.includes('цен') || lowerMessage.includes('стоимост')) {
        addMessage('📊 Наши цены:\n\n💼 Премиум консультация: 5 000 ₽\n📈 Аудит бизнес-процессов: 15 000 ₽\n🎯 Стратегический план: 25 000 ₽\n🚀 Цифровая трансформация: 35 000 ₽\n\n✅ Все цены указаны с учетом НДС\n💳 Возможна рассрочка до 12 месяцев', 'bot');
      } else if (lowerMessage.includes('отзыв') || lowerMessage.includes('оцен') || lowerMessage.includes('обратная связь')) {
        setShowFeedbackForm(true);
        addMessage('Буду рад получить ваш отзыв! Оцените наш сервис и поделитесь впечатлениями - это поможет нам стать лучше.', 'bot', 'feedback');
      } else if (lowerMessage.includes('акци') || lowerMessage.includes('скидк') || lowerMessage.includes('предложен')) {
        addMessage('🔥 Актуальные предложения!\n\n📅 До 31 января:\n• Скидка 20% для новых клиентов (промокод: NEW2025)\n• Бесплатная предварительная консультация\n• Пакетные предложения со скидкой до 35%\n\n🎁 При заказе любых двух услуг - третья консультация в подарок!', 'bot');
      } else if (lowerMessage.includes('привет') || lowerMessage.includes('добрый') || lowerMessage.includes('здравств')) {
        addMessage('Приветствую! Рад видеть вас снова. Как дела? Чем могу помочь сегодня?', 'bot');
      } else if (lowerMessage.includes('спасибо') || lowerMessage.includes('благодар')) {
        addMessage('Всегда пожалуйста! Рад быть полезным. Если есть еще вопросы - обращайтесь в любое время! 😊', 'bot');
      } else if (lowerMessage.includes('помощ') || lowerMessage.includes('что умее')) {
        addMessage('Я могу помочь вам с:\n\n💬 Ответами на вопросы о наших услугах\n📋 Просмотром каталога и ценами\n📅 Записью на консультации\n🎯 Подбором подходящего решения\n📊 Информацией об акциях\n⭐ Сбором обратной связи\n\nИспользуйте кнопки быстрых команд ниже или просто напишите ваш вопрос!', 'bot');
      } else {
        // Общий ответ с предложением помощи
        const responses = [
          'Понял ваш запрос! Если нужна конкретная информация, попробуйте использовать быстрые команды ниже или спросите о:\n• Каталоге услуг и ценах\n• Записи на консультацию\n• Актуальных акциях\n• Способах оплаты',
          'Интересный вопрос! Чтобы дать максимально точный ответ, уточните, пожалуйста, что именно вас интересует? Или воспользуйтесь быстрыми командами ниже.',
          'Хорошо, постараюсь помочь! Для более точного ответа используйте ключевые слова или выберите тему из быстрых команд. Всегда готов предоставить информацию о наших услугах!'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomResponse, 'bot');
      }
    }, 1200 + Math.random() * 800);
  };

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    addMessage(inputValue, 'user');
    processUserMessage(inputValue);
    setInputValue('');
  };

  const handleQuickReply = (reply: string) => {
    addMessage(reply, 'user');
    processUserMessage(reply);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleBookingSubmit = (bookingData: any) => {
    setShowBookingForm(false);
    addMessage(`✅ Отлично! Ваша запись успешно оформлена:\n\n📅 Дата: ${new Date(bookingData.date).toLocaleDateString('ru-RU')}\n⏰ Время: ${bookingData.time}\n👤 Имя: ${bookingData.name}\n📞 Телефон: ${bookingData.phone}\n💼 Услуга: ${bookingData.service}\n\n📧 Подтверждение отправлено на ${bookingData.email || 'указанный телефон'}\n\n⚡ Мы свяжемся с вами за день до встречи для подтверждения!`, 'bot');
  };

  const handleFeedbackSubmit = (feedbackData: { rating: number; comment: string }) => {
    setShowFeedbackForm(false);
    addMessage(`⭐ Спасибо за оценку ${feedbackData.rating}/5!\n\n${feedbackData.comment ? `Ваш комментарий: "${feedbackData.comment}"\n\n` : ''}Ваша обратная связь очень важна для нас! Мы учтем ваши пожелания для улучшения сервиса.`, 'bot');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">BizBot Assistant</h2>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-blue-100 text-sm">Онлайн</span>
              </div>
              <span className="text-blue-200 text-xs">•</span>
              <span className="text-blue-200 text-xs">Обычно отвечает мгновенно</span>
            </div>
          </div>
        </div>
      </div>

      <div className="h-96 md:h-[500px] overflow-y-auto p-6 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border">
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <span>BizBot печатает</span>
                <div className="flex space-x-1 ml-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {showBookingForm && <BookingForm onSubmit={handleBookingSubmit} onClose={() => setShowBookingForm(false)} />}
      {showFeedbackForm && <FeedbackForm onSubmit={handleFeedbackSubmit} onClose={() => setShowFeedbackForm(false)} />}

      <QuickReplies onReply={handleQuickReply} />

      <div className="p-4 border-t bg-white">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Напишите ваше сообщение..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <button
            onClick={sendMessage}
            disabled={!inputValue.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 hover:scale-105 active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="text-center mt-2">
          <p className="text-xs text-gray-500">Powered by BizBot AI • Доступен 24/7</p>
        </div>
      </div>
    </div>
  );
}