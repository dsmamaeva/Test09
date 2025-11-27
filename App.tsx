import React from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { PRODUCTS } from './constants';
import { Layers, Zap, ShieldCheck, Settings } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-industrial-900 text-gray-100 font-sans selection:bg-industrial-accent selection:text-white">
      <Navbar />

      {/* Hero / Header Section */}
      <header className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-industrial-accent font-semibold tracking-wider uppercase text-sm mb-4">
            Промышленные Инновации
          </h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white leading-tight mb-6">
            Термическое Оборудование <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
              Нового Поколения
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8">
            Мы предлагаем современные решения для термической обработки. 
            От лабораторных печей до промышленных комплексов.
          </p>
        </div>

        {/* Stats / Features Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 border-y border-industrial-800 py-8">
          <div className="flex flex-col items-center justify-center text-center p-4">
            <div className="bg-industrial-800 p-3 rounded-full text-industrial-accent mb-4">
              <Layers size={24} />
            </div>
            <h3 className="font-bold text-white mb-1">Широкий Ассортимент</h3>
            <p className="text-sm text-gray-500">Более 50 моделей печей</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center p-4 border-y md:border-y-0 md:border-x border-industrial-800">
            <div className="bg-industrial-800 p-3 rounded-full text-industrial-accent mb-4">
              <Zap size={24} />
            </div>
            <h3 className="font-bold text-white mb-1">Энергоэффективность</h3>
            <p className="text-sm text-gray-500">Снижение затрат до 30%</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center p-4">
            <div className="bg-industrial-800 p-3 rounded-full text-industrial-accent mb-4">
              <ShieldCheck size={24} />
            </div>
            <h3 className="font-bold text-white mb-1">Гарантия Качества</h3>
            <p className="text-sm text-gray-500">Сервис и поддержка 24/7</p>
          </div>
        </div>
      </header>

      {/* Catalog Grid Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-display font-bold text-white">
            Каталог Продукции
          </h2>
          <div className="hidden sm:flex gap-2">
            <button className="px-4 py-2 text-sm bg-industrial-800 rounded border border-industrial-700 text-white hover:border-industrial-accent transition-colors">
              Все
            </button>
            <button className="px-4 py-2 text-sm bg-transparent rounded border border-transparent text-gray-400 hover:text-white hover:bg-industrial-800 transition-colors">
              Лабораторные
            </button>
            <button className="px-4 py-2 text-sm bg-transparent rounded border border-transparent text-gray-400 hover:text-white hover:bg-industrial-800 transition-colors">
              Промышленные
            </button>
          </div>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          
          {/* "Coming Soon" or Custom Order Card to fill grid visually if needed */}
          <div className="group relative w-full h-full min-h-[400px] rounded-xl border-2 border-dashed border-industrial-700 hover:border-industrial-accent/50 hover:bg-industrial-800/30 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer p-6 text-center">
            <div className="bg-industrial-800 p-4 rounded-full text-gray-500 group-hover:text-industrial-accent mb-4 transition-colors">
              <Settings size={32} />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-2">Индивидуальный Заказ</h3>
            <p className="text-gray-500 text-sm max-w-xs">
              Нужны особые характеристики? Мы спроектируем печь под ваши задачи.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-industrial-800">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>© 2024 Tehnolit Industries. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}