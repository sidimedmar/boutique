
import React, { useState } from 'react';
import { Product } from '../types';
import { CURRENCY, TRANSLATIONS } from '../constants';

interface ProductCardProps {
  product: Product;
  quantity: number;
  lang: 'fr' | 'ar';
  onUpdateQuantity: (id: string, newQty: number) => void;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, quantity, lang, onUpdateQuantity, onClick }) => {
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const isOutOfStock = product.stock <= 0;
  const t = TRANSLATIONS[lang];
  
  const productName = lang === 'ar' ? product.nameAr : product.name;
  const productDesc = lang === 'ar' ? product.descriptionAr : product.description;

  const stockLabel = product.stock > 5 
    ? { text: t.inStock, class: 'text-green-600' } 
    : product.stock > 0 
      ? { text: t.lowStock.replace('{n}', product.stock.toString()), class: 'text-amber-600' }
      : { text: t.outOfStock, class: 'text-red-600' };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      const shareData: ShareData = {
        title: productName,
        text: t.shareMsg.replace('{name}', productName),
      };

      const currentUrl = window.location.href;
      if (currentUrl.startsWith('http')) {
        shareData.url = currentUrl;
      }

      navigator.share(shareData).catch((err) => {
        console.debug("Share closed or failed:", err);
      });
    }
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock || product.stock <= quantity) return;
    onUpdateQuantity(product.id, quantity + 1);
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 2000);
  };

  return (
    <div 
      onClick={onClick}
      className={`relative bg-white rounded-[32px] overflow-hidden shadow-md border border-amber-100 flex flex-col h-full transition-all active:scale-[0.98] cursor-pointer group ${isOutOfStock ? 'opacity-80 grayscale-[0.3]' : ''}`}
    >
      {isOutOfStock && (
        <div className="absolute top-0 left-0 right-0 bottom-0 z-10 bg-white/40 backdrop-blur-[2px] flex items-center justify-center">
          <div className="bg-red-600 text-white text-xs font-black px-6 py-2 rounded-full shadow-2xl uppercase tracking-[0.2em] transform -rotate-12 border-4 border-white">
            {t.outOfStock}
          </div>
        </div>
      )}

      <div className="relative overflow-hidden">
        <img src={product.imageUrl} alt={productName} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        <button 
          onClick={handleShare}
          className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center text-amber-900 shadow-[0_8px_20px_rgba(0,0,0,0.15)] active:scale-90 transition-all border border-amber-50"
          title="Partager"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
        </button>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <h3 className={`text-xl font-black text-amber-900 mb-2 leading-tight ${isOutOfStock ? 'line-through decoration-red-600/30' : ''}`}>
          {productName}
        </h3>
        <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">
          {productDesc}
        </p>
        
        <div className="mt-auto flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-[#1E3A8A] tracking-tighter">
              {product.price} <small className="text-sm">{CURRENCY}</small>
            </span>
            <span className={`text-[10px] font-black uppercase tracking-widest mt-1 ${stockLabel.class}`}>
              {stockLabel.text}
            </span>
          </div>
          
          <div className="flex items-center gap-3 bg-amber-50/80 p-2 rounded-[24px] border-2 border-amber-100 shadow-inner relative">
            {showAddedMessage && (
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-green-600 text-white text-[11px] font-black px-4 py-1.5 rounded-full shadow-xl animate-bounce whitespace-nowrap z-30 ring-4 ring-white">
                {t.added}
              </div>
            )}
            
            <button 
              onClick={() => onUpdateQuantity(product.id, Math.max(0, quantity - 1))}
              className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white text-amber-900 shadow-sm active:bg-amber-100 font-black transition-all border border-amber-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 12H4"/></svg>
            </button>
            <span className="w-6 text-center font-black text-amber-900 text-xl">{quantity}</span>
            <button 
              onClick={handleAdd}
              disabled={isOutOfStock || product.stock <= quantity}
              className={`w-14 h-14 flex items-center justify-center rounded-[20px] text-white shadow-xl font-black transition-all transform active:scale-90 relative ${isOutOfStock || product.stock <= quantity ? 'bg-gray-300 cursor-not-allowed shadow-none' : 'bg-amber-600 hover:bg-amber-700 hover:shadow-amber-600/40'}`}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
