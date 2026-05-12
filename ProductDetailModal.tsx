import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Product, Category } from '../../types';

interface ProductFormProps {
  product: Product | null;
  categories: Category[];
  onCancel: () => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
  onUpdateState: (p: Product) => void;
}

export const ProductForm = ({ product, categories, onCancel, onSave, onUpdateState }: ProductFormProps) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-dark/40 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-xl bg-white rounded-[3rem] p-12 shadow-2xl overflow-y-auto max-h-[90vh] custom-scrollbar"
          >
            <h3 className="text-3xl font-serif text-dark mb-10">{product.id ? 'Editar Produto' : 'Novo Produto'}</h3>
            <form onSubmit={onSave} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Nome do Produto</label>
                <input name="name" defaultValue={product.name} required className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Preço (R$)</label>
                  <input name="price" type="number" step="0.01" defaultValue={product.price} required className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Categoria</label>
                  <select name="category" defaultValue={product.category} className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none appearance-none transition-all font-medium">
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Link do Vídeo (Opcional)</label>
                <input name="videoUrl" defaultValue={product.videoUrl} placeholder="Ex: https://..." className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Fotos Principais (Até 6)</label>
                <div className="space-y-4 p-6 bg-gray/5 rounded-[2rem]">
                  {product.images && product.images.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                      {product.images.map((img, i) => (
                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden group border-2 border-white shadow-sm">
                          <img src={img} className="w-full h-full object-cover" loading="lazy" />
                          <button 
                            type="button"
                            onClick={() => {
                              const newImages = product.images?.filter((_, idx) => idx !== i);
                              onUpdateState({...product, images: newImages});
                            }}
                            className="absolute inset-0 bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <input name="mainImages" type="file" accept="image/*" multiple className="w-full text-xs file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer transition-all" />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Variações Visualizadas (Até 6)</label>
                <div className="space-y-4 p-6 bg-gray/5 rounded-[2rem]">
                  {product.variations && product.variations.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                      {product.variations.map((v, i) => (
                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden group border-2 border-white shadow-sm">
                          <img src={v} className="w-full h-full object-cover" loading="lazy" />
                          <button 
                            type="button"
                            onClick={() => {
                              const newVariations = product.variations?.filter((_, idx) => idx !== i);
                              onUpdateState({...product, variations: newVariations});
                            }}
                            className="absolute inset-0 bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <input name="variationFiles" type="file" accept="image/*" multiple className="w-full text-xs file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer transition-all" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Tamanhos Disponíveis</label>
                <input name="sizes" defaultValue={product.sizes?.join(', ')} placeholder="P, M, G, GG (separe por vírgula)" className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium uppercase placeholder:lowercase placeholder:font-normal" />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-dark/40 ml-4">Descrição</label>
                <textarea name="description" defaultValue={product.description} className="w-full p-5 bg-gray/5 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none h-32 resize-none transition-all font-medium leading-relaxed" />
              </div>

              <div className="flex gap-4 pt-6">
                <button type="button" onClick={onCancel} className="flex-1 py-5 text-[10px] uppercase font-bold tracking-widest text-dark/40 hover:text-dark transition-colors">Cancelar</button>
                <button type="submit" className="flex-[2] py-5 bg-primary text-white rounded-[1.25rem] text-[10px] uppercase font-bold tracking-widest shadow-xl shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all">Salvar Produto</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
