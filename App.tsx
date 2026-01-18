
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { SAMPLE_PRODUCTS, WHATSAPP_NUMBER, BOUTIQUE_NAME, CURRENCY, TRANSLATIONS } from './constants';
import { CartItem, Product } from './types';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import AdminPanel from './components/AdminPanel';
import ProductFormModal from './components/ProductFormModal';
import HelpModal from './components/HelpModal';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#catalog');
  const [animateCart, setAnimateCart] = useState(false);
  const [lang, setLang] = useState<'fr' | 'ar'>('fr');
  const cartRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[lang];
  const isRTL = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#catalog');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (currentHash === '#cart') {
      cartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentHash]);

  useEffect(() => {
    if (cart.length > 0) {
      setAnimateCart(true);
      const timer = setTimeout(() => setAnimateCart(false), 800);
      return () => clearTimeout(timer);
    }
  }, [cart.reduce((sum, item) => sum + item.quantity, 0)]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('desert_shop_products_v3');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        setProducts(SAMPLE_PRODUCTS);
      }
    } else {
      setProducts(SAMPLE_PRODUCTS);
    }

    const savedCart = localStorage.getItem('desert_shop_cart_v3');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart");
      }
    }

    const savedLang = localStorage.getItem('desert_shop_lang');
    if (savedLang === 'fr' || savedLang === 'ar') setLang(savedLang);
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('desert_shop_products_v3', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    localStorage.setItem('desert_shop_cart_v3', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('desert_shop_lang', lang);
  }, [lang]);

  const updateQuantity = (id: string, newQty: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        if (newQty <= 0) return prev.filter(item => item.id !== id);
        return prev.map(item => item.id === id ? { ...item, quantity: newQty } : item);
      } else if (newQty > 0) {
        const product = products.find(p => p.id === id);
        if (product) return [...prev, { ...product, quantity: newQty }];
      }
      return prev;
    });
  };

  const addOrUpdateProduct = (product: Product) => {
    setProducts(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.map(p => p.id === product.id ? product : p);
      return [...prev, product];
    });
    setIsFormModalOpen(false);
    setEditingProduct(null);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const totalAmount = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);
  const totalItemsCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const handleOrder = () => {
    if (cart.length === 0) return;
    let message = t.waGreeting;
    cart.forEach(item => {
      const itemName = lang === 'ar' ? item.nameAr : item.name;
      message += `- ${itemName} x ${item.quantity} : ${item.price * item.quantity} ${CURRENCY}\n`;
    });
    message += `\n*${t.waTotal} : ${totalAmount} ${CURRENCY}*\n\n${t.waName} `;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className={`min-h-screen bg-[#FDF6E3] pb-40 font-inter`}>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDF6E3]/90 backdrop-blur-xl border-b-2 border-amber-100 shadow-sm px-6 h-20 flex items-center justify-between">
        <h2 onClick={() => window.location.hash = '#catalog'} className="text-xl font-black text-amber-900 tracking-tighter uppercase cursor-pointer">
          {t.shopName}
        </h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
            className="px-3 py-1.5 bg-white border-2 border-amber-100 rounded-xl text-xs font-black text-amber-900 shadow-sm active:scale-95 transition-all"
          >
            {lang === 'fr' ? 'العربية' : 'FR'}
          </button>

          <button onClick={() => setIsHelpOpen(true)} className="p-3 bg-white text-amber-900 rounded-2xl active:scale-90 transition-transform shadow-md border border-amber-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </button>

          <button onClick={() => setIsAdminView(true)} className="p-3 bg-amber-900 text-amber-50 rounded-2xl active:scale-90 transition-transform shadow-lg border border-amber-800">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </button>
          
          <div className="relative">
            {animateCart && <span className="absolute inset-0 rounded-2xl bg-amber-600/30 animate-ping z-0"></span>}
            <button 
              onClick={() => window.location.hash = '#cart'}
              className={`relative z-10 p-3 rounded-2xl transition-all active:scale-90 shadow-lg border-2 ${currentHash === '#cart' ? 'bg-amber-900 border-amber-900 text-amber-50' : 'bg-white border-amber-200 text-amber-900'} ${animateCart ? 'animate-bounce' : ''}`}
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full border-2 border-[#FDF6E3] shadow-md">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <header className="bg-amber-600 text-white pt-28 pb-16 px-6 rounded-b-[48px] shadow-2xl relative overflow-hidden mb-12">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-amber-400 rounded-full opacity-30 blur-3xl"></div>
        <div className="relative z-10 text-center max-w-md mx-auto">
          <span className="text-amber-200 text-xs font-black uppercase tracking-[0.4em] mb-4 block">{t.exclusive}</span>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none italic">{t.shopName}</h1>
          <p className="text-amber-100 text-sm font-medium leading-relaxed px-8 opacity-90">{t.slogan}</p>
        </div>
      </header>

      <main className="px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              lang={lang}
              quantity={cart.find(item => item.id === product.id)?.quantity || 0}
              onUpdateQuantity={updateQuantity}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>

        <div ref={cartRef} id="cart" className="mt-28 pt-12 border-t-8 border-amber-900/5">
          <div className="flex items-center justify-between mb-10">
             <div className="flex items-center gap-4">
               <div className="w-16 h-16 bg-amber-900 text-amber-50 rounded-[20px] flex items-center justify-center shadow-2xl">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
               </div>
               <div>
                 <h2 className="text-3xl font-black text-amber-900 uppercase tracking-tighter">{t.cart}</h2>
               </div>
             </div>
             {cart.length > 0 && <button onClick={() => setCart([])} className="text-xs font-black text-red-600 bg-red-50 px-5 py-2.5 rounded-2xl border-2 border-red-100 uppercase active:scale-95 transition-all">{t.clear}</button>}
          </div>

          {cart.length > 0 ? (
            <div className="bg-white rounded-[48px] shadow-2xl border-4 border-amber-600/5 p-10 space-y-10">
              <div className="space-y-8">
                {cart.map(item => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-amber-50/30 p-8 rounded-[40px] border-4 border-amber-100">
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <img src={item.imageUrl} className="w-28 h-28 rounded-[32px] object-cover border-4 border-white shadow-2xl" alt="" />
                        <span className="absolute -top-4 -right-4 bg-amber-900 text-white text-sm font-black w-10 h-10 flex items-center justify-center rounded-[18px] border-4 border-white shadow-xl">{item.quantity}</span>
                      </div>
                      <div>
                        <span className="block font-black text-amber-900 text-2xl leading-none mb-2">
                           {lang === 'ar' ? item.nameAr : item.name}
                        </span>
                        <span className="text-[11px] font-black text-amber-600 bg-amber-100/50 px-3 py-1 rounded-xl uppercase tracking-widest">{item.price} {CURRENCY}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-10">
                      <div className="flex items-center gap-4 bg-white p-1 rounded-[20px] shadow-sm border border-amber-100">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-12 h-12 bg-amber-50 text-amber-900 rounded-[16px] font-black text-xl shadow-sm">-</button>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-12 h-12 bg-amber-900 text-white rounded-[16px] font-black text-xl shadow-xl">+</button>
                      </div>
                      <span className="font-black text-[#1E3A8A] text-4xl tracking-tighter">{item.price * item.quantity} {CURRENCY}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-12 border-t-8 border-dashed border-amber-50 flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div>
                  <span className="text-xs font-black text-amber-900/30 uppercase tracking-[0.4em] mb-4 block">{t.total}</span>
                  <span className="text-7xl font-black text-[#1E3A8A] tracking-tighter">{totalAmount} <small className="text-3xl">{CURRENCY}</small></span>
                </div>
                <div className={`${isRTL ? 'text-left' : 'text-right'} bg-amber-900/5 p-8 rounded-[36px] border-4 border-white`}>
                  <span className={`text-sm font-black text-amber-900 uppercase tracking-widest mb-3 flex items-center gap-3 ${isRTL ? 'justify-start' : 'justify-end'}`}>
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    {t.shipping}
                  </span>
                  <p className="text-[13px] text-amber-900/60 font-bold">{t.shippingNote}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50/50 rounded-[64px] border-4 border-dashed border-amber-200 py-32 text-center">
              <p className="text-amber-900/30 text-2xl font-black italic">{t.emptyCart}</p>
            </div>
          )}
        </div>
      </main>

      {totalItemsCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-8 z-40">
          <button 
            onClick={handleOrder}
            className="w-full max-w-md mx-auto bg-[#1E3A8A] text-white py-8 px-10 rounded-[36px] font-black text-2xl flex items-center justify-center gap-6 shadow-2xl active:scale-[0.96] transition-all block"
          >
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .01 5.437 0 12.045c0 2.112.552 4.171 1.597 6.011L0 24l6.135-1.61a11.747 11.747 0 005.91 1.586h.005c6.604 0 12.039-5.441 12.044-12.045.002-3.202-1.242-6.212-3.498-8.468z"/></svg>
            {t.orderNow}
          </button>
        </div>
      )}

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          products={products}
          lang={lang}
          quantity={cart.find(i => i.id === selectedProduct.id)?.quantity || 0}
          onUpdateQuantity={updateQuantity}
          onClose={() => setSelectedProduct(null)}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onSwitchLang={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
        />
      )}

      {isAdminView && <AdminPanel lang={lang} products={products} cart={cart} onAdd={() => setIsFormModalOpen(true)} onEdit={setEditingProduct} onDelete={deleteProduct} onImport={setProducts} onUpdateCartQuantity={updateQuantity} onClose={() => setIsAdminView(false)} />}
      {isHelpOpen && <HelpModal lang={lang} onClose={() => setIsHelpOpen(false)} />}
      {isFormModalOpen && <ProductFormModal lang={lang} product={editingProduct} onSave={addOrUpdateProduct} onClose={() => setIsFormModalOpen(false)} />}
    </div>
  );
};

export default App;
