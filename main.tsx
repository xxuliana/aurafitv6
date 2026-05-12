import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface AdminLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (e: React.FormEvent) => void;
  password: string;
  setPassword: (p: string) => void;
}

export const AdminLogin = ({ isOpen, onClose, onLogin, password, setPassword }: AdminLoginProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-dark/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-sm bg-white rounded-[3rem] p-12 shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 p-2 text-dark/20 hover:text-dark"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                 <h1 className="text-2xl font-serif font-black tracking-tighter text-primary">A</h1>
              </div>
              <h2 className="text-3xl font-serif text-dark italic mb-2 tracking-tight">Painel Aura</h2>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-dark/30">Acesso Restrito</p>
            </div>

            <form onSubmit={onLogin} className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-dark/40 ml-4">Sua Senha</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-8 py-5 bg-gray/5 rounded-[1.5rem] border-2 border-transparent focus:border-primary focus:bg-white focus:outline-none transition-all text-center text-2xl tracking-widest font-black text-dark"
                  autoFocus
                />
              </div>
              <button 
                type="submit"
                className="w-full py-5 bg-dark text-white rounded-[1.5rem] font-bold uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-dark/20 hover:bg-primary transition-all active:scale-[0.98]"
              >
                Entrar no Painel
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
