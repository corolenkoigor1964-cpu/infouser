import React, { useState } from 'react';
import { Star, Send, X, MessageSquare } from 'lucide-react';

interface FeedbackFormProps {
  onSubmit: (feedback: { rating: number; comment: string }) => void;
  onClose: () => void;
}

export default function FeedbackForm({ onSubmit, onClose }: FeedbackFormProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');

  const ratingLabels = {
    1: 'Очень плохо',
    2: 'Плохо', 
    3: 'Нормально',
    4: 'Хорошо',
    5: 'Отлично!'
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0) {
      onSubmit({ rating, comment });
      setRating(0);
      setComment('');
    }
  };

  const currentRating = hoveredRating || rating;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Оцените наш сервис</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-6">Как бы вы оценили качество обслуживания?</p>
            
            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-all hover:scale-110 active:scale-95 p-1"
                >
                  <Star 
                    className={`w-10 h-10 transition-colors duration-200 ${
                      star <= currentRating
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300 hover:text-yellow-300'
                    }`} 
                  />
                </button>
              ))}
            </div>

            {currentRating > 0 && (
              <p className="text-sm font-medium text-gray-700 animate-in fade-in duration-200">
                {ratingLabels[currentRating as keyof typeof ratingLabels]}
              </p>
            )}
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <MessageSquare className="w-4 h-4" />
              Комментарий (необязательно)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Расскажите о своем опыте использования бота. Что понравилось? Что можно улучшить?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none transition-all"
              maxLength={500}
            />
            <p className="text-xs text-gray-500 mt-1">{comment.length}/500 символов</p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={rating === 0}
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
            >
              <Send className="w-4 h-4" />
              Отправить отзыв
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}