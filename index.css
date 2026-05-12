import React from 'react';
import { motion } from 'motion/react';
import { Edit3, Trash2 } from 'lucide-react';
import { Product } from '../../types';
import { ProductImageGallery } from './ProductImageGallery';

interface ProductCardProps {
  product: Product;
  isAdmin: boolean;
  onSelect: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, isAdmin, onSelect, onEdit, onDelete }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group flex flex-col"
    >
      <div 
        className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-gray/5 mb-6 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 cursor-pointer"
        onClick={() => onSelect(product)}
      >
        <ProductImageGallery images={product.images} name={product.name} videoUrl={product.videoUrl} />
        
        <div className="absolute inset-0 bg-dark/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="px-8 py-3 bg-white/90 backdrop-blur-md text-dark text-[10px] uppercase font-bold tracking-[0.2em] rounded-full shadow-2xl translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            Espiar detalhes
          </span>
        </div>
        
        {isAdmin && (
          <div className="absolute top-4 right-4 flex gap-2 z-10">
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(product); }}
              className="p-3 bg-white/90 backdrop-blur-md text-dark rounded-full shadow-lg hover:bg-dark hover:text-white transition-all active:scale-90"
            >
              <Edit3 size={14} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(product.id); }}
              className="p-3 bg-white/90 backdrop-blur-md text-red-500 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-all active:scale-90"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 px-2">
        <span className="text-[9px] uppercase tracking-[0.2em] text-primary font-bold">{product.category}</span>
        <h3 className="text-sm font-medium text-dark/80 group-hover:text-primary transition-colors">{product.name}</h3>
        <p className="text-base font-serif text-dark font-black tracking-tight">R$ {product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
};
