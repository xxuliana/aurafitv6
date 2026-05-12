import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Banner } from '../../types';

interface BannerFormProps {
  banner: Banner | null;
  onCancel: () => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
}

export const BannerForm = ({ banner, onCancel, onSave }: BannerFormProps) => {
  if (!banner) return null;

  return (
    <AnimatePresence>
      {banner && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-dark/40 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-xl bg-white rounded-[3rem] p-12 shadow-2xl overflow-y-auto max-h-[90vh] custom-scrollbar"
          >
            <h3 className="text-3xl font-serif text-dark mb-10">{banner.id ? 'Editar Banner' : 'Novo Banner'}</h3>
            <form onSubmit={onSave} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Título (Opcional)</label>
                <input name="title" defaultValue={banner.title} className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Subtítulo (Opcional)</label>
                <input name="subtitle" defaultValue={banner.subtitle} className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Link customizado (Opcional)</label>
                <input name="link" defaultValue={banner.link} placeholder="#produtos" className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
              </div>

              <div className="flex items-center gap-4 p-6 bg-gray/5 rounded-2xl border-2 border-transparent hover:border-primary/20 transition-all cursor-pointer group">
                <div className="relative">
                  <input type="checkbox" name="isFixed" id="isFixed" defaultChecked={banner.isFixed} className="w-6 h-6 rounded-lg text-primary bg-white border-2 border-dark/10 focus:ring-primary transition-all cursor-pointer" />
                </div>
                <label htmlFor="isFixed" className="text-xs font-bold text-dark/60 cursor-pointer group-hover:text-dark transition-colors uppercase tracking-widest">Fixar este banner (exibir exclusivamente)</label>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Foto do Banner</label>
                <div className="p-6 bg-gray/5 rounded-[2rem] space-y-6">
                  {banner.image && (
                    <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                      <img src={banner.image} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  )}
                  <input name="bannerImage" type="file" accept="image/*" className="w-full text-xs file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer transition-all" />
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <button type="button" onClick={onCancel} className="flex-1 py-5 text-[10px] uppercase font-bold tracking-widest text-dark/40 hover:text-dark transition-colors">Cancelar</button>
                <button type="submit" className="flex-[2] py-5 bg-primary text-white rounded-[1.25rem] text-[10px] uppercase font-bold tracking-widest shadow-xl shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all">Salvar Banner</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
