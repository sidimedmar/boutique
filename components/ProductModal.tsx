
import React, { useMemo } from 'react';
import { Product } from '../types';
import { CURRENCY, TRANSLATIONS } from '../constants';

interface ProductModalProps {
  product: Product;
  products: Product[];
  lang: 'fr' | 'ar';
  quantity: number;
  onUpdateQuantity: (id: string, newQty: number) => void;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSwitchLang: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ 
  product, products, lang, quantity, onUpdateQuantity, onClose, onSelectProduct, onSwitchLang 
}) => {
  const t = TRANSLATIONS[lang];
  const isRTL = lang === 'ar';

  const productName = lang === 'ar' ? product.nameAr : product.name;
  const productDesc = lang === 'ar' ? product.descriptionAr : product.description;

  const relatedProducts = useMemo(() => {
    return [...products]
      .filter(p => p.id !== product.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
  }, [product.id, products]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-amber-900/70 backdrop-blur-md transition-all duration-300" onClick={onClose}></div>
      
      <div className={`relative bg-[#FDF6E3] w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in duration-300 max-h-[90vh] overflow-y-auto border-4 border-white ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className={`absolute top-5 left-5 right-5 z-10 flex justify-between items-center pointer-events-none ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
           <button 
             onClick={(e) => { e.stopPropagation(); onSwitchLang(); }}
             className="pointer-events-auto px-4 py-2 bg-white shadow-xl rounded-2xl text-[11px] font-black text-amber-900 border border-amber-100 active:scale-95 transition-transform"
           >
             {lang === 'fr' ? 'العربية' : 'Français'}
           </button>
           <button 
             onClick={onClose}
             className="pointer-events-auto w-12 h-12 flex items-center justify-center bg-white shadow-xl rounded-full text-amber-900 border border-amber-100 active:scale-90 transition-transform"
           >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
           </button>
        </div>

        <img src={product.imageUrl} alt={productName} className="w-full h-80 object-cover shadow-inner" />
        
        <div className="p-8">
          <div className={`flex justify-between items-start mb-8 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
            <h2 className="text-3xl font-black text-amber-900 leading-tight flex-grow">{productName}</h2>
            <div className={`flex flex-col ${isRTL ? 'items-start' : 'items-end'}`}>
              <span className="text-3xl font-black text-[#1E3A8A] whitespace-nowrap">{product.price} <small className="text-base">{CURRENCY}</small></span>
              <span className={`text-[11px] font-black uppercase tracking-widest mt-1 px-3 py-1 rounded-full bg-white shadow-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? t.inStock : t.outOfStock}
              </span>
            </div>
          </div>
          
          <div className="mb-8">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-amber-600 mb-4">{t.details}</h4>
            <p className="text-amber-900/80 leading-relaxed font-medium text-lg">
              {productDesc}
            </p>
          </div>

          <div className={`flex items-center justify-between bg-white p-6 rounded-[32px] border-2 border-amber-100 shadow-inner mb-12 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
             <div className={`flex flex-col ${isRTL ? 'items-end' : 'items-start'}`}>
               <span className="font-black text-amber-900 text-lg">{t.stock}</span>
               <span className="text-xs text-amber-600 font-bold">{product.stock} {t.available}</span>
             </div>
             <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <button 
                onClick={() => onUpdateQuantity(product.id, Math.max(0, quantity - 1))} 
                className="w-14 h-14 flex items-center justify-center rounded-2xl bg-amber-50 text-amber-900 font-black text-2xl border border-amber-100 shadow-sm"
              >
                -
              </button>
              <span className="text-3xl font-black text-amber-900 min-w-[2rem] text-center">{quantity}</span>
              <button 
                onClick={() => onUpdateQuantity(product.id, quantity + 1)} 
                disabled={product.stock <= quantity} 
                className={`w-14 h-14 flex items-center justify-center rounded-2xl font-black text-2xl shadow-xl transition-all ${product.stock <= quantity ? 'bg-gray-200 text-gray-400' : 'bg-amber-600 text-white shadow-amber-600/30'}`}
              >
                +
              </button>
             </div>
          </div>

          {relatedProducts.length > 0 && (
            <div className="pt-10 border-t-4 border-dashed border-amber-50">
              <h4 className={`text-sm font-black text-amber-900 uppercase tracking-widest mb-6`}>
                {t.related}
              </h4>
              <div className="grid grid-cols-3 gap-6">
                {relatedProducts.map(rp => {
                  const rpName = lang === 'ar' ? rp.nameAr : rp.name;
                  return (
                    <div key={rp.id} className="flex flex-col cursor-pointer group" onClick={() => onSelectProduct(rp)}>
                      <div className="relative overflow-hidden rounded-[24px] aspect-square mb-3 border-4 border-white shadow-lg">
                        <img src={rp.imageUrl} alt={rpName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <span className="text-[11px] font-black text-amber-900 leading-tight truncate px-1 mb-1">{rpName}</span>
                      <span className="text-[10px] font-black text-[#1E3A8A] px-1">{rp.price} {CURRENCY}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
