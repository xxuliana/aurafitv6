import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone as WhatsApp } from 'lucide-react';
import { Product } from '../../types';
import { ProductImageGallery } from './ProductImageGallery';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal = ({ product, onClose }: ProductDetailModalProps) => {
  const [hoveredVariation, setHoveredVariation] = useState<number | null>(null);

  useEffect(() => {
    if (!product) setHoveredVariation(null);
  }, [product]);

  if (!product) return null;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 md:p-10 bg-dark/60 backdrop-blur-md overflow-y-auto">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-3 bg-white/80 backdrop-blur-sm text-dark hover:bg-primary hover:text-white rounded-full shadow-lg transition-all"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col md:flex-row max-h-[90vh]">
              {/* Image Section */}
              <div className="w-full md:w-3/5 bg-gray/5 aspect-[4/5] md:aspect-auto">
                <ProductImageGallery images={product.images} name={product.name} videoUrl={product.videoUrl} />
              </div>

              {/* Info Section */}
              <div className="w-full md:w-2/5 p-8 md:p-14 overflow-y-auto custom-scrollbar bg-white">
                <div className="flex flex-col gap-8">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-primary mb-2 block">{product.category}</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-dark leading-tight mb-4">{product.name}</h2>
                    <p className="text-2xl font-serif text-dark font-black tracking-tight mb-6">R$ {product.price.toFixed(2)}</p>
                    <p className="text-dark/60 text-sm leading-relaxed tracking-tight">{product.description}</p>
                  </div>

                  <div className="space-y-8">
                    {product.sizes && product.sizes.length > 0 && (
                      <div>
                        <h4 className="text-[10px] uppercase font-bold tracking-widest text-dark/40 mb-4">Selecione o Tamanho</h4>
                        <div className="flex flex-wrap gap-3">
                          {product.sizes.map(size => (
                            <span key={size} className="px-6 py-3 rounded-2xl border-2 border-gray/10 text-xs font-bold text-dark hover:border-primary hover:text-primary transition-all cursor-pointer">{size}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {product.variations && product.variations.length > 0 && (
                      <div>
                        <h4 className="text-[10px] uppercase font-bold tracking-widest text-dark/40 mb-4">Variações Visualizadas</h4>
                        <div className="flex flex-wrap gap-4">
                          {product.variations.map((v, i) => (
                            <div 
                              key={i} 
                              className="relative"
                              onMouseEnter={() => setHoveredVariation(i)}
                              onMouseLeave={() => setHoveredVariation(null)}
                            >
                              <div className="w-16 h-16 rounded-[1.25rem] overflow-hidden border border-dark/5 shadow-sm cursor-zoom-in transition-all hover:scale-110 active:scale-95">
                                <img src={v} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
                              </div>
                              <AnimatePresence>
                                {hoveredVariation === i && (
                                  <motion.div 
                                    initial={{ opacity: 0, scale: 0.5, y: 20, x: '-50%' }}
                                    animate={{ opacity: 1, scale: 1, y: -20, x: '-50%' }}
                                    exit={{ opacity: 0, scale: 0.5, y: 10, x: '-50%' }}
                                    transition={{ type: 'spring', damping: 15 }}
                                    className="absolute bottom-full left-1/2 mb-4 w-56 h-56 rounded-[3rem] overflow-hidden border-4 border-white shadow-[0_25px_60px_rgba(0,0,0,0.4)] z-[100] pointer-events-none origin-bottom"
                                  >
                                    <img src={v} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <a 
                    href={`https://wa.me/5591983770237?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre o produto: ${product.name} (R$ ${product.price.toFixed(2)})`)}`}
                    target="_blank"
                    className="mt-8 w-full py-6 bg-dark text-white rounded-[1.5rem] font-bold uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-dark/20 hover:brightness-110 hover:-translate-y-1 active:scale-95 transition-all text-center flex items-center justify-center gap-3 group"
                  >
                    Ver disponibilidade via WhatsApp
                    <WhatsApp size={18} className="group-hover:rotate-12 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
