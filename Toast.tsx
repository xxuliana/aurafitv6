import React from 'react';
import { Home, LayoutGrid, ShoppingBag, Menu } from 'lucide-react';

interface MobileNavProps {
  onOpenMenu: () => void;
  onScrollToProducts: () => void;
}

export const MobileNav = ({ onOpenMenu, onScrollToProducts }: MobileNavProps) => {
  return (
    <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-sm z-[200]">
      <nav className="bg-white/80 backdrop-blur-xl border border-dark/5 rounded-[2.5rem] shadow-[0_25px_60px_rgba(0,0,0,0.1)] p-3 flex justify-around items-center">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center gap-1.5 p-3 text-dark/40 hover:text-primary transition-all active:scale-90"
        >
          <Home size={20} strokeWidth={2} />
          <span className="text-[8px] font-black uppercase tracking-wider">Início</span>
        </button>

        <button 
          onClick={onScrollToProducts}
          className="flex flex-col items-center gap-1.5 p-3 text-dark/40 hover:text-primary transition-all active:scale-90"
        >
          <LayoutGrid size={20} strokeWidth={2} />
          <span className="text-[8px] font-black uppercase tracking-wider">Categorias</span>
        </button>

        <a 
          href="https://wa.me/5591983770237"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex flex-col items-center gap-1.5 p-4 bg-dark text-white rounded-[2rem] shadow-xl shadow-dark/20 -translate-y-4 active:scale-90 transition-all group"
        >
          <ShoppingBag size={22} strokeWidth={2} className="group-hover:rotate-12 transition-transform" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-dark animate-pulse"></span>
        </a>

        <button 
          onClick={onOpenMenu}
          className="flex flex-col items-center gap-1.5 p-3 text-dark/40 hover:text-primary transition-all active:scale-90"
        >
          <Menu size={20} strokeWidth={2} />
          <span className="text-[8px] font-black uppercase tracking-wider">Menu</span>
        </button>
      </nav>
    </div>
  );
};
