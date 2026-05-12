import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ChevronDown, User, Instagram, Phone as WhatsApp } from 'lucide-react';
import { Category } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  isCategoriesExpanded: boolean;
  onToggleCategories: () => void;
  onOpenAdmin: () => void;
  isAdmin: boolean;
}

export const Sidebar = ({
  isOpen,
  onClose,
  categories,
  activeCategory,
  onSelectCategory,
  isCategoriesExpanded,
  onToggleCategories,
  onOpenAdmin,
  isAdmin
}: SidebarProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark/30 backdrop-blur-md z-[100]"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-[90%] max-w-sm bg-white z-[101] shadow-[50px_0_100px_rgba(0,0,0,0.1)] flex flex-col p-10"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex flex-col">
                <h1 className="text-3xl font-serif font-black tracking-tighter text-dark">AURA</h1>
                <span className="text-[11px] uppercase tracking-[0.4em] font-light -mt-2 text-primary">FIT</span>
              </div>
              <button 
                onClick={onClose} 
                className="p-3 bg-gray/5 text-dark/30 hover:text-dark hover:bg-gray/10 rounded-full transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-8 overflow-y-auto pr-4 custom-scrollbar">
              {['Home', 'Novidades', 'Coleções'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-2xl font-serif text-dark flex justify-between items-center group italic hover:translate-x-2 transition-transform"
                >
                  {item}
                  <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-primary" />
                </a>
              ))}

              {/* Expandable Categories */}
              <div className="flex flex-col mt-4">
                <button 
                  onClick={onToggleCategories}
                  className="text-2xl font-serif text-dark flex justify-between items-center group italic py-2"
                >
                  Categorias
                  <motion.div
                    animate={{ rotate: isCategoriesExpanded ? 180 : 0 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                  >
                    <ChevronDown size={24} className={isCategoriesExpanded ? 'text-primary' : 'text-dark/20'} />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {isCategoriesExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-gray/5 rounded-[2rem] mt-6 flex flex-col p-2"
                    >
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => onSelectCategory(cat)}
                          className={`px-8 py-5 text-left text-[10px] font-black uppercase tracking-[0.3em] transition-all rounded-2xl ${
                            activeCategory === cat ? 'text-white bg-dark shadow-xl scale-[1.02]' : 'text-dark/40 hover:text-dark hover:bg-white'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a href="#" className="text-2xl font-serif text-dark flex justify-between items-center group italic hover:translate-x-2 transition-transform">
                Sobre Nós
                <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-primary" />
              </a>
            </div>

            <div className="mt-auto pt-10 border-t border-gray/10">
              <button 
                onClick={onOpenAdmin}
                className="w-full py-5 rounded-2xl border-2 border-primary/20 text-primary font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/5 active:scale-95"
              >
                <User size={18} />
                {isAdmin ? 'Painel Administrativo' : 'Área do Administrador'}
              </button>
              
              <div className="mt-10 flex gap-8 justify-center text-dark/20">
                <a href="https://www.instagram.com/lojaaurafit?igsh=bHN0anVxYzQzNzE4" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-all hover:scale-125">
                  <Instagram size={22} />
                </a>
                <a href="https://wa.me/5591983770237" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-all hover:scale-125">
                  <WhatsApp size={22} />
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
