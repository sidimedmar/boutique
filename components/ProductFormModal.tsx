
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { TRANSLATIONS } from '../constants';

interface ProductFormModalProps {
  product?: Product | null;
  lang: 'fr' | 'ar';
  onSave: (product: Product) => void;
  onClose: () => void;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({ product, lang, onSave, onClose }) => {
  const t = TRANSLATIONS[lang];
  const isRTL = lang === 'ar';
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    nameAr: '',
    price: 0,
    description: '',
    descriptionAr: '',
    imageUrl: '',
    stock: 0
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (product) setFormData(product);
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: product?.id || Date.now().toString(),
      name: formData.name || '',
      nameAr: formData.nameAr || '',
      price: Number(formData.price) || 0,
      description: formData.description || '',
      descriptionAr: formData.descriptionAr || '',
      imageUrl: formData.imageUrl || `https://picsum.photos/seed/${Date.now()}/400/400`,
      stock: Number(formData.stock) || 0
    } as Product);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-amber-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <form 
        onSubmit={handleSubmit}
        className={`relative bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl animate-in zoom-in duration-200 border border-amber-100 max-h-[90vh] overflow-y-auto ${isRTL ? 'text-right' : 'text-left'}`}
      >
        <div className={`flex justify-between items-center mb-6 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <h3 className="text-2xl font-black text-amber-900">
            {product ? t.formUpdate : t.adminAdd}
          </h3>
          <button type="button" onClick={onClose} className="text-amber-900/40 hover:text-amber-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-amber-600 mb-1.5">{t.formNameFr}</label>
              <input required className="w-full bg-amber-50/50 border-2 border-amber-100 rounded-2xl px-5 py-4 text-amber-900" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-amber-600 mb-1.5">{t.formNameAr}</label>
              <input dir="rtl" required className="w-full bg-amber-50/50 border-2 border-amber-100 rounded-2xl px-5 py-4 text-amber-900 font-arabic" value={formData.nameAr} onChange={e => setFormData({...formData, nameAr: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-amber-600 mb-1.5">{t.formPrice}</label>
              <input required type="number" className="w-full bg-amber-50/50 border-2 border-amber-100 rounded-2xl px-5 py-4" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-amber-600 mb-1.5">{t.formStock}</label>
              <input required type="number" className="w-full bg-amber-50/50 border-2 border-amber-100 rounded-2xl px-5 py-4" value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-600 mb-1.5">{t.formDescFr}</label>
            <textarea rows={2} className="w-full bg-amber-50/50 border-2 border-amber-100 rounded-2xl px-5 py-4 resize-none" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-600 mb-1.5">{t.formDescAr}</label>
            <textarea dir="rtl" rows={2} className="w-full bg-amber-50/50 border-2 border-amber-100 rounded-2xl px-5 py-4 resize-none font-arabic" value={formData.descriptionAr} onChange={e => setFormData({...formData, descriptionAr: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-600 mb-1.5">{t.formUrl}</label>
            <input className="w-full bg-amber-50/50 border-2 border-amber-100 rounded-2xl px-5 py-4" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
          </div>
        </div>

        <button type="submit" className="w-full mt-8 bg-amber-600 text-white py-5 rounded-[20px] font-bold shadow-xl active:scale-95 transition-all">
          {product ? t.formUpdate : t.formSave}
        </button>
      </form>
    </div>
  );
};

export default ProductFormModal;
