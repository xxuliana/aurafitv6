import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Edit3, Trash2, X, User, Trash } from 'lucide-react';
import { Product, Banner, Category } from '../../types';

interface AdminPanelProps {
  banners: Banner[];
  products: Product[];
  categories: Category[];
  adminTab: 'banners' | 'produtos' | 'categorias';
  setAdminTab: (tab: 'banners' | 'produtos' | 'categorias') => void;
  onClose: () => void;
  onLogout: () => void;
  onEditProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
  onEditBanner: (b: Banner) => void;
  onDeleteBanner: (id: string) => void;
  onAddCategory: () => void;
  onRemoveCategory: (cat: string) => void;
  onNewProduct: () => void;
  onNewBanner: () => void;
}

export const AdminPanel = ({
  banners,
  products,
  categories,
  adminTab,
  setAdminTab,
  onClose,
  onLogout,
  onEditProduct,
  onDeleteProduct,
  onEditBanner,
  onDeleteBanner,
  onAddCategory,
  onRemoveCategory,
  onNewProduct,
  onNewBanner
}: AdminPanelProps) => {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-10 bg-dark/20 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className="relative w-full max-w-6xl h-full max-h-[85vh] bg-white rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col md:flex-row"
      >
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-gray/5 p-8 flex flex-col border-r border-gray/5">
          <div className="mb-10 pl-2">
            <h2 className="text-xl font-serif text-dark font-black tracking-tight">Admin</h2>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary">Aura Fit Management</p>
          </div>
          
          <nav className="flex flex-col gap-2">
            {[
              { id: 'banners', label: 'Banners' },
              { id: 'produtos', label: 'Produtos' },
              { id: 'categorias', label: 'Categorias' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setAdminTab(tab.id as any)}
                className={`w-full text-left px-6 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] transition-all ${
                  adminTab === tab.id ? 'bg-dark text-white shadow-xl' : 'text-dark/40 hover:bg-white hover:text-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <div className="h-px bg-dark/5 my-6" />
            <button 
              onClick={onLogout}
              className="w-full text-left px-6 py-4 rounded-2xl text-red-500 font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-red-50 transition-colors"
            >
              Sair da conta
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 md:p-12 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            {adminTab === 'banners' && (
              <motion.div 
                key="banners"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-2xl font-serif text-dark">Banners em Destaque</h3>
                  <button 
                    onClick={onNewBanner}
                    className="flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    <Plus size={16} /> Novo Banner
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {banners.map(banner => (
                    <div key={banner.id} className={`relative aspect-[21/9] rounded-[2rem] overflow-hidden group border-2 ${banner.isFixed ? 'border-primary shadow-2xl scale-[1.02]' : 'border-transparent shadow-md'}`}>
                      <img src={banner.image} className="w-full h-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 bg-dark/40 flex flex-col justify-end p-8">
                        {banner.isFixed && (
                          <div className="absolute top-6 left-6 px-4 py-1.5 bg-primary text-white text-[9px] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg">Banner Fixo</div>
                        )}
                        {banner.subtitle && <p className="text-[9px] uppercase tracking-[0.2em] text-white/70 font-medium mb-1">{banner.subtitle}</p>}
                        {banner.title && <h4 className="text-xl font-serif text-white italic">{banner.title}</h4>}
                      </div>
                      <div className="absolute top-6 right-6 flex gap-2">
                        <button onClick={() => onEditBanner(banner)} className="p-3 bg-white rounded-full text-dark shadow-xl hover:bg-primary hover:text-white transition-all"><Edit3 size={16} /></button>
                        <button onClick={() => onDeleteBanner(banner.id)} className="p-3 bg-white rounded-full text-red-500 shadow-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {adminTab === 'produtos' && (
              <motion.div 
                key="produtos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-2xl font-serif text-dark">Catálogo de Produtos</h3>
                  <button 
                    onClick={onNewProduct}
                    className="flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    <Plus size={16} /> Novo Produto
                  </button>
                </div>
                
                <div className="bg-gray/5 rounded-[2rem] p-4 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-[10px] font-bold uppercase tracking-[0.2em] text-dark/30 border-b border-dark/5">
                          <th className="px-6 py-6">Informações</th>
                          <th className="px-6 py-6">Categoria</th>
                          <th className="px-6 py-6">Preço</th>
                          <th className="px-6 py-6 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(p => (
                          <tr key={p.id} className="border-b border-dark/5 group hover:bg-white hover:rounded-2xl transition-all">
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-4">
                                <img src={p.images[0]} className="w-12 h-12 rounded-xl object-cover shadow-sm" loading="lazy" />
                                <span className="font-bold text-sm text-dark truncate max-w-[200px]">{p.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-5">
                              <span className="px-4 py-1.5 bg-dark/5 text-dark/40 rounded-full text-[9px] font-bold uppercase tracking-widest">{p.category}</span>
                            </td>
                            <td className="px-6 py-5">
                              <span className="font-serif font-black text-dark">R$ {p.price.toFixed(2)}</span>
                            </td>
                            <td className="px-6 py-5 text-right">
                              <div className="flex justify-end gap-1">
                                <button onClick={() => onEditProduct(p)} className="p-3 text-dark/20 hover:text-primary transition-colors"><Edit3 size={18} /></button>
                                <button onClick={() => onDeleteProduct(p.id)} className="p-3 text-dark/20 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {adminTab === 'categorias' && (
              <motion.div 
                key="categorias"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-2xl font-serif text-dark">Categorias Disponíveis</h3>
                  <button 
                    onClick={onAddCategory}
                    className="flex items-center gap-3 px-6 py-3 bg-dark text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-primary transition-all shadow-lg"
                  >
                    <Plus size={16} /> Nova Categoria
                  </button>
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map(cat => (
                    <div key={cat} className="flex items-center justify-between p-8 bg-gray/5 rounded-[2rem] border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all group">
                      <span className="font-black text-xs uppercase tracking-[0.2em] text-dark/60 group-hover:text-dark">{cat}</span>
                      {cat !== 'Todos' && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); onRemoveCategory(cat); }}
                          className="p-3 text-red-400 hover:text-red-600 bg-red-50 rounded-full transition-all group-hover:scale-110"
                          title="Remover Categoria"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-8 right-8 p-3 text-dark/20 hover:text-dark bg-dark/5 hover:bg-dark/10 rounded-full transition-all"
        >
          <X size={24} />
        </button>
      </motion.div>
    </div>
  );
};
