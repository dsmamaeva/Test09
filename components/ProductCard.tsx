import React from 'react';
import { ArrowRight, Thermometer, Activity, Settings } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative w-full h-full bg-industrial-800 rounded-xl overflow-hidden border border-industrial-700 hover:border-industrial-accent transition-all duration-300 shadow-lg hover:shadow-orange-500/20 flex flex-col">
      {/* Image Container with Overlay */}
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-industrial-900 to-transparent opacity-60 z-10 group-hover:opacity-40 transition-opacity duration-300" />
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Floating Category Badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase bg-black/50 backdrop-blur-md rounded-full border border-white/10">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-grow p-6 z-20 bg-industrial-800 group-hover:bg-industrial-800/80 transition-colors">
        <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2 tracking-wide group-hover:text-industrial-accent transition-colors">
          {product.title}
        </h3>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2 group-hover:text-gray-300">
          {product.description}
        </p>

        {/* Feature Tags - Optional, showing detailed improvement */}
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {product.features.map((feature, index) => (
            <span key={index} className="text-[10px] uppercase tracking-wider text-gray-500 border border-gray-700 px-2 py-1 rounded bg-industrial-900">
              {feature}
            </span>
          ))}
        </div>

        {/* Action Area */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-700 group-hover:border-gray-600 transition-colors">
          <span className="text-xs font-medium text-gray-500 group-hover:text-white transition-colors">
            Подробнее
          </span>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-industrial-700 text-white group-hover:bg-industrial-accent transition-all duration-300 transform group-hover:translate-x-1">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};