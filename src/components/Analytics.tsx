import React from 'react';
import { TrendingUp, Users, MessageSquare, Star, Clock, Smartphone, Monitor, Tablet, ArrowUp, ArrowDown } from 'lucide-react';
import { Analytics as AnalyticsType } from '../types/chat';

export default function Analytics() {
  const analyticsData: AnalyticsType = {
    totalMessages: 2847,
    uniqueUsers: 423,
    popularQuestions: [
      { question: 'Как заказать услугу?', count: 89 },
      { question: 'Сроки выполнения?', count: 67 },
      { question: 'Способы оплаты?', count: 54 },
      { question: 'Цены и тарифы?', count: 43 },
      { question: 'Отменить заказ?', count: 32 }
    ],
    conversionRate: 23.5,
    averageSessionTime: 3.2,
    platformDistribution: [
      { platform: 'Веб-чат', percentage: 45 },
      { platform: 'Telegram', percentage: 30 },
      { platform: 'WhatsApp', percentage: 15 },
      { platform: 'Facebook Messenger', percentage: 10 }
    ]
  };

  const recentActivity = [
    { 
      time: '14:32', 
      action: 'Новая заявка на консультацию', 
      user: 'Анна К.',
      type: 'booking',
      status: 'success'
    },
    { 
      time: '14:15', 
      action: 'Заказ услуги "Аудит процессов"', 
      user: 'Михаил С.',
      type: 'order',
      status: 'success'
    },
    { 
      time: '13:45', 
      action: 'Отзыв 5 звезд', 
      user: 'Елена В.',
      type: 'feedback',
      status: 'success'
    },
    { 
      time: '13:22', 
      action: 'Запрос каталога', 
      user: 'Дмитрий Л.',
      type: 'inquiry',
      status: 'success'
    },
    { 
      time: '12:58', 
      action: 'Вопрос о ценах', 
      user: 'Ольга М.',
      type: 'inquiry',
      status: 'success'
    },
    { 
      time: '12:30', 
      action: 'Неуспешная попытка заказа', 
      user: 'Алексей И.',
      type: 'order',
      status: 'failed'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'booking': return '📅';
      case 'order': return '🛒';
      case 'feedback': return '⭐';
      case 'inquiry': return '💬';
      default: return '📝';
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'success' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Всего сообщений"
          value={analyticsData.totalMessages.toLocaleString()}
          icon={MessageSquare}
          color="blue"
          change="+12%"
          changeType="positive"
        />
        <MetricCard
          title="Уникальные пользователи"
          value={analyticsData.uniqueUsers.toString()}
          icon={Users}
          color="green"
          change="+8%"
          changeType="positive"
        />
        <MetricCard
          title="Конверсия в заказы"
          value={`${analyticsData.conversionRate}%`}
          icon={TrendingUp}
          color="orange"
          change="+3.2%"
          changeType="positive"
        />
        <MetricCard
          title="Среднее время сессии"
          value={`${analyticsData.averageSessionTime} мин`}
          icon={Clock}
          color="purple"
          change="-0.3 мин"
          changeType="negative"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Questions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-orange-500" />
            Популярные вопросы
          </h3>
          <div className="space-y-3">
            {analyticsData.popularQuestions.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                  <span className="text-sm text-gray-700 flex-1">{item.question}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-900">{item.count}</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${(item.count / analyticsData.popularQuestions[0].count) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-blue-500" />
            Распределение по платформам
          </h3>
          <div className="space-y-4">
            {analyticsData.platformDistribution.map((item, index) => {
              const icons = {
                'Веб-чат': Monitor,
                'Telegram': MessageSquare,
                'WhatsApp': Smartphone,
                'Facebook Messenger': Tablet
              };
              const Icon = icons[item.platform as keyof typeof icons] || Monitor;

              const colors = [
                'from-blue-500 to-blue-600',
                'from-green-500 to-green-600',
                'from-purple-500 to-purple-600',
                'from-orange-500 to-orange-600'
              ];

              return (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${colors[index]} text-white`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{item.platform}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-900">{item.percentage}%</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2.5">
                      <div 
                        className={`bg-gradient-to-r ${colors[index]} h-2.5 rounded-full transition-all duration-1000`} 
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-purple-500" />
          Последняя активность
        </h3>
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-all border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="text-lg">{getActivityIcon(activity.type)}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">Пользователь: {activity.user}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${getStatusColor(activity.status)}`}>
                  {activity.status === 'success' ? '✅ Успешно' : '❌ Неудачно'}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Производительность за неделю</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Понедельник</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
                <span className="text-sm font-medium">85%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Вторник</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }} />
                </div>
                <span className="text-sm font-medium">92%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Среда</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '78%' }} />
                </div>
                <span className="text-sm font-medium">78%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ключевые показатели</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-700">Успешные запросы</span>
              <span className="text-sm font-bold text-green-600">94.2%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="text-sm text-gray-700">Время ответа</span>
              <span className="text-sm font-bold text-blue-600">1.8 сек</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
              <span className="text-sm text-gray-700">Удовлетворенность</span>
              <span className="text-sm font-bold text-purple-600">4.6/5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  change,
  changeType = 'positive'
}: { 
  title: string; 
  value: string; 
  icon: any; 
  color: string; 
  change: string;
  changeType?: 'positive' | 'negative';
}) {
  const colorClasses = {
    blue: 'text-blue-600 bg-blue-100',
    green: 'text-green-600 bg-green-100',
    orange: 'text-orange-600 bg-orange-100',
    purple: 'text-purple-600 bg-purple-100'
  };

  const changeColorClass = changeType === 'positive' ? 'text-green-600' : 'text-red-600';
  const ChangeIcon = changeType === 'positive' ? ArrowUp : ArrowDown;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${colorClasses[color as keyof typeof colorClasses]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${changeColorClass} bg-gray-50 px-2 py-1 rounded-full`}>
          <ChangeIcon className="w-3 h-3" />
          {change}
        </div>
      </div>
      <h3 className="text-3xl font-bold text-gray-900 mb-2">{value}</h3>
      <p className="text-sm text-gray-600 font-medium">{title}</p>
    </div>
  );
}