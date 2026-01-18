
import React, { useRef, useState, useMemo } from 'react';
import { Product, CartItem } from '../types';
import { CURRENCY, TRANSLATIONS } from '../constants';

interface AdminPanelProps {
  products: Product[];
  cart: CartItem[];
  lang: 'fr' | 'ar';
  onAdd: () => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onImport: (products: Product[]) => void;
  onUpdateCartQuantity: (id: string, qty: number) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  products, cart, lang, onAdd, onEdit, onDelete, onImport, onUpdateCartQuantity, onClose 
}) => {
  const t = TRANSLATIONS[lang];
  const isRTL = lang === 'ar';
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'catalog' | 'cart'>('catalog');

  const filteredProducts = products.filter(p => {
    const name = lang === 'ar' ? p.nameAr : p.name;
    return name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className={`fixed inset-0 z-[110] bg-[#FDF6E3] flex flex-col animate-in slide-in-from-bottom duration-300 ${isRTL ? 'text-right' : 'text-left'}`}>
      <header className="px-6 pt-6 border-b border-amber-200 bg-white/70 backdrop-blur-xl">
        <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
             <div className="bg-amber-900 text-amber-50 p-2.5 rounded-2xl shadow-lg">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
             </div>
             <h2 className="text-2xl font-black text-amber-900 tracking-tight">{t.admin}</h2>
          </div>
          <button onClick={onClose} className="p-3 text-amber-900 font-bold bg-amber-100/50 rounded-2xl">{t.close}</button>
        </div>
        
        <div className={`flex gap-6 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <button onClick={() => setActiveTab('catalog')} className={`pb-4 px-1 text-base font-black border-b-4 ${activeTab === 'catalog' ? 'border-amber-600 text-amber-900' : 'border-transparent text-amber-900/30'}`}>
            {t.adminTabCatalog} ({products.length})
          </button>
          <button onClick={() => setActiveTab('cart')} className={`pb-4 px-1 text-base font-black border-b-4 ${activeTab === 'cart' ? 'border-amber-600 text-amber-900' : 'border-transparent text-amber-900/30'}`}>
            {t.adminTabCart} ({cart.length})
          </button>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-6 space-y-8 pb-32">
        {activeTab === 'catalog' ? (
          <>
            <button onClick={onAdd} className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
              {t.adminAdd}
            </button>

            <div className="relative">
              <input type="text" placeholder={t.search} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className={`w-full bg-white border-2 border-amber-100 rounded-[24px] px-6 py-5 focus:outline-none focus:border-amber-600 shadow-md ${isRTL ? 'text-right' : 'text-left'}`} />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {filteredProducts.map(product => {
                const productName = lang === 'ar' ? product.nameAr : product.name;
                return (
                  <div key={product.id} className={`p-5 rounded-3xl border-2 flex items-center gap-5 bg-white border-amber-100 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                    <img src={product.imageUrl} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" alt="" />
                    <div className="flex-grow min-w-0">
                      <h4 className="font-black text-amber-900 text-lg leading-tight truncate">{productName}</h4>
                      <p className="text-[#1E3A8A] font-black">{product.price} {CURRENCY}</p>
                    </div>
                    <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                      <button onClick={() => onEdit(product)} className="p-2.5 bg-blue-50 text-blue-700 rounded-xl active:scale-90"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg></button>
                      <button onClick={() => { if(window.confirm(t.adminDeleteConfirm)) onDelete(product.id) }} className="p-2.5 bg-red-50 text-red-600 rounded-xl active:scale-90"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="space-y-6">
            {cart.map(item => (
              <div key={item.id} className={`bg-white p-6 rounded-[32px] border-2 border-amber-100 flex items-center justify-between ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex items-center gap-5 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                   <img src={item.imageUrl} className="w-16 h-16 rounded-xl object-cover" alt="" />
                   <div>
                     <h4 className="font-black text-amber-900 text-lg leading-none mb-1">{lang === 'ar' ? item.nameAr : item.name}</h4>
                     <p className="text-amber-600 font-bold text-xs">{item.price} {CURRENCY}</p>
                   </div>
                </div>
                <div className={`flex items-center gap-4 bg-amber-50 p-2 rounded-2xl ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <button onClick={() => onUpdateCartQuantity(item.id, item.quantity - 1)} className="w-10 h-10 bg-white rounded-xl shadow-sm">-</button>
                  <span className="font-black">{item.quantity}</span>
                  <button onClick={() => onUpdateCartQuantity(item.id, item.quantity + 1)} className="w-10 h-10 bg-white rounded-xl shadow-sm">+</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
