import React, { useState } from 'react';
import { Menu, X, Hexagon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-industrial-900/90 backdrop-blur-md border-b border-industrial-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Area */}
          <div className="flex items-center gap-2">
            <div className="text-industrial-accent">
               <Hexagon size={32} strokeWidth={2.5} />
            </div>
            <span className="text-white font-display font-bold text-2xl tracking-tighter">
              TEHNO<span className="text-industrial-accent">LIT</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-industrial-accent px-3 py-2 rounded-md text-sm font-medium">Каталог</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">О Компании</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">Проекты</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">Контакты</a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-white text-black hover:bg-gray-200 px-5 py-2 rounded-full font-medium text-sm transition-colors">
              Связаться
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-industrial-800 border-b border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="text-white block px-3 py-2 rounded-md text-base font-medium bg-industrial-900">Каталог</a>
            <a href="#" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:text-white">О Компании</a>
            <a href="#" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:text-white">Проекты</a>
            <a href="#" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:text-white">Контакты</a>
          </div>
        </div>
      )}
    </nav>
  );
};