import React from 'react';
import { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: Category;
  onSelect: (cat: Category) => void;
}

export const CategoryFilter = ({ categories, activeCategory, onSelect }: CategoryFilterProps) => {
  return (
    <section id="produtos" className="py-12 bg-white sticky top-[80px] z-40 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar -mx-2 px-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onSelect(cat)}
              className={`px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all border-2 ${
                activeCategory === cat 
                ? 'bg-dark text-white border-dark shadow-xl scale-105' 
                : 'bg-transparent text-dark/30 border-dark/5 hover:border-dark/20 hover:text-dark'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
