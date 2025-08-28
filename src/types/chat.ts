export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'product' | 'booking' | 'feedback';
  data?: any;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  available: boolean;
  category: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface BotResponse {
  id: string;
  trigger: string;
  response: string;
  category: string;
}

export interface Analytics {
  totalMessages: number;
  uniqueUsers: number;
  popularQuestions: { question: string; count: number }[];
  conversionRate: number;
  averageSessionTime: number;
  platformDistribution: { platform: string; percentage: number }[];
}

export interface Feedback {
  id: string;
  rating: number;
  comment: string;
  timestamp: Date;
  userId?: string;
}