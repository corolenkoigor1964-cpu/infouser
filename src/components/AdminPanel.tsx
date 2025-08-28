import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, MessageCircle, Bot, Star, Users, TrendingUp, Settings, Shield } from 'lucide-react';
import { FAQ, BotResponse, Feedback } from '../types/chat';

export default function AdminPanel() {
  const [activeSection, setActiveSection] = useState('faqs');
  
  const [faqs, setFaqs] = useState<FAQ[]>([
    { id: '1', question: 'Как заказать услугу?', answer: 'Выберите услугу в каталоге и нажмите "Заказать"', category: 'Заказы' },
    { id: '2', question: 'Сроки выполнения?', answer: 'От 1 дня до 4 недель в зависимости от услуги', category: 'Услуги' },
    { id: '3', question: 'Способы оплаты?', answer: 'Карты, переводы, электронные платежи', category: 'Оплата' },
    { id: '4', question: 'Гарантии качества?', answer: 'Мы предоставляем гарантию на все услуги сроком от 6 месяцев до 2 лет', category: 'Гарантии' }
  ]);

  const [responses, setResponses] = useState<BotResponse[]>([
    { id: '1', trigger: 'привет', response: 'Здравствуйте! Как дела?', category: 'Приветствие' },
    { id: '2', trigger: 'спасибо', response: 'Пожалуйста! Рад помочь!', category: 'Благодарность' },
    { id: '3', trigger: 'помощь', response: 'Чем могу помочь? Используйте быстрые команды ниже', category: 'Помощь' },
    { id: '4', trigger: 'до свидания', response: 'До встречи! Обращайтесь в любое время!', category: 'Прощание' }
  ]);

  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    { id: '1', rating: 5, comment: 'Отличный сервис! Бот очень помог с выбором услуги.', timestamp: new Date(Date.now() - 86400000) },
    { id: '2', rating: 4, comment: 'Быстро и удобно. Единственное - хотелось бы больше вариантов времени для записи.', timestamp: new Date(Date.now() - 172800000) },
    { id: '3', rating: 5, comment: 'Превосходно! Решил все мои вопросы за несколько минут.', timestamp: new Date(Date.now() - 259200000) },
    { id: '4', rating: 4, comment: 'Интуитивный интерфейс, но иногда бот не понимает сложные вопросы.', timestamp: new Date(Date.now() - 345600000) },
    { id: '5', rating: 5, comment: 'Лучший бот для бизнеса, который я использовал!', timestamp: new Date(Date.now() - 432000000) }
  ]);

  const [botSettings, setBotSettings] = useState({
    welcomeMessage: 'Добро пожаловать! Я ваш виртуальный помощник.',
    responseTime: 1500,
    workingHours: { start: '09:00', end: '18:00' },
    platforms: {
      telegram: true,
      whatsapp: true,
      facebook: true,
      webchat: true
    },
    notifications: {
      email: true,
      push: true,
      sms: false
    }
  });

  const [editingFaq, setEditingFaq] = useState<string | null>(null);
  const [editingResponse, setEditingResponse] = useState<string | null>(null);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: '' });
  const [newResponse, setNewResponse] = useState({ trigger: '', response: '', category: '' });
  const [showAddFaq, setShowAddFaq] = useState(false);
  const [showAddResponse, setShowAddResponse] = useState(false);

  const sections = [
    { id: 'faqs', label: 'FAQ', icon: MessageCircle },
    { id: 'responses', label: 'Ответы бота', icon: Bot },
    { id: 'feedback', label: 'Отзывы', icon: Star },
    { id: 'settings', label: 'Настройки', icon: Settings }
  ];

  const handleSaveFaq = (id: string, question: string, answer: string, category: string) => {
    setFaqs(prev => prev.map(faq => 
      faq.id === id ? { ...faq, question, answer, category } : faq
    ));
    setEditingFaq(null);
  };

  const handleSaveResponse = (id: string, trigger: string, response: string, category: string) => {
    setResponses(prev => prev.map(resp => 
      resp.id === id ? { ...resp, trigger, response, category } : resp
    ));
    setEditingResponse(null);
  };

  const handleAddFaq = () => {
    if (newFaq.question && newFaq.answer) {
      setFaqs(prev => [...prev, { 
        id: Date.now().toString(), 
        question: newFaq.question, 
        answer: newFaq.answer,
        category: newFaq.category || 'Общие'
      }]);
      setNewFaq({ question: '', answer: '', category: '' });
      setShowAddFaq(false);
    }
  };

  const handleAddResponse = () => {
    if (newResponse.trigger && newResponse.response) {
      setResponses(prev => [...prev, { 
        id: Date.now().toString(), 
        trigger: newResponse.trigger, 
        response: newResponse.response,
        category: newResponse.category || 'Общее'
      }]);
      setNewResponse({ trigger: '', response: '', category: '' });
      setShowAddResponse(false);
    }
  };

  const averageRating = feedbacks.reduce((sum, fb) => sum + fb.rating, 0) / feedbacks.length || 0;

  const categoryColors = [
    'bg-blue-100 text-blue-800',
    'bg-green-100 text-green-800', 
    'bg-purple-100 text-purple-800',
    'bg-orange-100 text-orange-800',
    'bg-pink-100 text-pink-800'
  ];

  const getCategoryColor = (category: string) => {
    const hash = category.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    return categoryColors[Math.abs(hash) % categoryColors.length];
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Панель администрирования</h2>
            <p className="text-gray-300 text-sm">Управление контентом и настройками чат-бота</p>
          </div>
        </div>
      </div>

      <div className="flex border-b overflow-x-auto">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex-1 min-w-max px-4 py-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                activeSection === section.id 
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {section.label}
            </button>
          );
        })}
      </div>

      <div className="p-6 max-h-[600px] overflow-y-auto">
        {activeSection === 'faqs' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Управление FAQ</h3>
                <p className="text-sm text-gray-600">Настройте ответы на часто задаваемые вопросы</p>
              </div>
              <button
                onClick={() => setShowAddFaq(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                Добавить FAQ
              </button>
            </div>

            <div className="grid gap-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                  {editingFaq === faq.id ? (
                    <EditableFaq
                      faq={faq}
                      onSave={handleSaveFaq}
                      onCancel={() => setEditingFaq(null)}
                    />
                  ) : (
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(faq.category || '')}`}>
                              {faq.category}
                            </span>
                          </div>
                          <h4 className="font-semibold text-gray-900 mb-2">{faq.question}</h4>
                          <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => setEditingFaq(faq.id)}
                            className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded transition-all"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setFaqs(prev => prev.filter(f => f.id !== faq.id))}
                            className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'responses' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Ответы бота</h3>
                <p className="text-sm text-gray-600">Настройте ключевые слова и ответы для автоматических реакций</p>
              </div>
              <button
                onClick={() => setShowAddResponse(true)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                Добавить ответ
              </button>
            </div>

            <div className="grid gap-4">
              {responses.map((response) => (
                <div key={response.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                  {editingResponse === response.id ? (
                    <EditableResponse
                      response={response}
                      onSave={handleSaveResponse}
                      onCancel={() => setEditingResponse(null)}
                    />
                  ) : (
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(response.category)}`}>
                              {response.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gray-500">Триггер:</span>
                            <code className="bg-gray-100 px-2 py-1 rounded text-xs font-mono text-gray-800">"{response.trigger}"</code>
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed">{response.response}</p>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => setEditingResponse(response.id)}
                            className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded transition-all"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setResponses(prev => prev.filter(r => r.id !== response.id))}
                            className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'feedback' && (
          <div>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Отзывы пользователей</h3>
              <p className="text-sm text-gray-600 mb-4">Мониторинг удовлетворенности клиентов</p>
              
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 mb-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600">{averageRating.toFixed(1)}</div>
                    <div className="flex justify-center mb-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${star <= averageRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <div className="text-xs text-gray-600">Средняя оценка</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{feedbacks.length}</div>
                    <div className="text-xs text-gray-600">Всего отзывов</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{feedbacks.filter(f => f.rating >= 4).length}</div>
                    <div className="text-xs text-gray-600">Положительных</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{Math.round((feedbacks.filter(f => f.rating >= 4).length / feedbacks.length) * 100)}%</div>
                    <div className="text-xs text-gray-600">Удовлетворенность</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {feedbacks.map((feedback) => (
                <div key={feedback.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${star <= feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                      <span className="text-sm font-medium text-gray-700">({feedback.rating}/5)</span>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">
                        {feedback.timestamp.toLocaleDateString('ru-RU')}
                      </div>
                      <div className="text-xs text-gray-400">
                        {feedback.timestamp.toLocaleTimeString('ru-RU')}
                      </div>
                    </div>
                  </div>
                  {feedback.comment && (
                    <p className="text-gray-700 text-sm leading-relaxed bg-gray-50 p-3 rounded-lg">
                      "{feedback.comment}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'settings' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Настройки бота</h3>
            
            <div className="space-y-8">
              {/* Общие настройки */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Bot className="w-5 h-5 text-blue-600" />
                  Общие настройки
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Приветственное сообщение</label>
                    <textarea
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                      value={botSettings.welcomeMessage}
                      onChange={(e) => setBotSettings(prev => ({ ...prev, welcomeMessage: e.target.value }))}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Время ответа (мс)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        value={botSettings.responseTime}
                        onChange={(e) => setBotSettings(prev => ({ ...prev, responseTime: parseInt(e.target.value) }))}
                        min="500"
                        max="5000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Рабочие часы</label>
                      <div className="flex gap-2">
                        <input
                          type="time"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          value={botSettings.workingHours.start}
                          onChange={(e) => setBotSettings(prev => ({ 
                            ...prev, 
                            workingHours: { ...prev.workingHours, start: e.target.value }
                          }))}
                        />
                        <input
                          type="time"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          value={botSettings.workingHours.end}
                          onChange={(e) => setBotSettings(prev => ({ 
                            ...prev, 
                            workingHours: { ...prev.workingHours, end: e.target.value }
                          }))}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Платформы */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  Активные платформы
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(botSettings.platforms).map(([platform, enabled]) => (
                    <label key={platform} className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(e) => setBotSettings(prev => ({
                          ...prev,
                          platforms: { ...prev.platforms, [platform]: e.target.checked }
                        }))}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {platform === 'webchat' ? 'Веб-чат' : platform.charAt(0).toUpperCase() + platform.slice(1)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Уведомления */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Уведомления
                </h4>
                <div className="space-y-3">
                  {Object.entries(botSettings.notifications).map(([type, enabled]) => (
                    <label key={type} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                      <span className="text-sm font-medium text-gray-700">
                        {type === 'email' && 'Email уведомления о новых заказах'}
                        {type === 'push' && 'Push уведомления в браузере'}
                        {type === 'sms' && 'SMS уведомления (дополнительная услуга)'}
                      </span>
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(e) => setBotSettings(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, [type]: e.target.checked }
                        }))}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all flex items-center gap-2 hover:scale-105">
                  <Save className="w-4 h-4" />
                  Сохранить настройки
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add FAQ Modal */}
      {showAddFaq && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold">Добавить новый FAQ</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Категория</label>
                <input
                  type="text"
                  placeholder="Например: Заказы, Оплата, Услуги"
                  value={newFaq.category}
                  onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Вопрос</label>
                <input
                  type="text"
                  placeholder="Введите вопрос клиента"
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ответ</label>
                <textarea
                  placeholder="Введите ответ бота"
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAddFaq}
                  disabled={!newFaq.question || !newFaq.answer}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all"
                >
                  Добавить
                </button>
                <button
                  onClick={() => setShowAddFaq(false)}
                  className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition-all"
                >
                  Отмена
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Response Modal */}
      {showAddResponse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold">Добавить ответ бота</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Категория</label>
                <input
                  type="text"
                  placeholder="Например: Приветствие, Помощь"
                  value={newResponse.category}
                  onChange={(e) => setNewResponse({ ...newResponse, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ключевое слово (триггер)</label>
                <input
                  type="text"
                  placeholder="Слово для активации ответа"
                  value={newResponse.trigger}
                  onChange={(e) => setNewResponse({ ...newResponse, trigger: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ответ бота</label>
                <textarea
                  placeholder="Текст ответа"
                  value={newResponse.response}
                  onChange={(e) => setNewResponse({ ...newResponse, response: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAddResponse}
                  disabled={!newResponse.trigger || !newResponse.response}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 transition-all"
                >
                  Добавить
                </button>
                <button
                  onClick={() => setShowAddResponse(false)}
                  className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition-all"
                >
                  Отмена
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EditableFaq({ faq, onSave, onCancel }: { 
  faq: FAQ; 
  onSave: (id: string, question: string, answer: string, category: string) => void;
  onCancel: () => void;
}) {
  const [question, setQuestion] = useState(faq.question);
  const [answer, setAnswer] = useState(faq.answer);
  const [category, setCategory] = useState(faq.category || '');

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Категория</label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Категория"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Вопрос</label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Ответ</label>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-20 resize-none"
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onSave(faq.id, question, answer, category)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-all"
        >
          <Save className="w-4 h-4" />
          Сохранить
        </button>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all"
        >
          <X className="w-4 h-4" />
          Отмена
        </button>
      </div>
    </div>
  );
}

function EditableResponse({ response, onSave, onCancel }: { 
  response: BotResponse; 
  onSave: (id: string, trigger: string, response: string, category: string) => void;
  onCancel: () => void;
}) {
  const [trigger, setTrigger] = useState(response.trigger);
  const [responseText, setResponseText] = useState(response.response);
  const [category, setCategory] = useState(response.category);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Категория</label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Категория"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Ключевое слово</label>
        <input
          type="text"
          value={trigger}
          onChange={(e) => setTrigger(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Ключевое слово"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Ответ бота</label>
        <textarea
          value={responseText}
          onChange={(e) => setResponseText(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-20 resize-none"
          placeholder="Ответ бота"
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onSave(response.id, trigger, responseText, category)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-all"
        >
          <Save className="w-4 h-4" />
          Сохранить
        </button>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all"
        >
          <X className="w-4 h-4" />
          Отмена
        </button>
      </div>
    </div>
  );
}