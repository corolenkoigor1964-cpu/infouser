import React from 'react';
import { ShoppingCart, CheckCircle, XCircle } from 'lucide-react';
import { Product } from '../../types/chat';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-32 object-cover"
        />
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
          product.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {product.available ? (
            <div className="flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Доступно
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <XCircle className="w-3 h-3" />
              Недоступно
            </div>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
          <span className="text-blue-600 font-bold text-sm">{product.price.toLocaleString()} ₽</span>
        </div>
        <p className="text-gray-600 text-xs mb-3 leading-relaxed">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="inline-block bg-gray-100 text-gray-800 px-2 py-1 rounded-md text-xs">
            {product.category}
          </span>
          <button className={`
            px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 flex items-center gap-1
            ${product.available 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}>
            <ShoppingCart className="w-3 h-3" />
            Заказать
          </button>
        </div>
      </div>
    </div>
  );
}