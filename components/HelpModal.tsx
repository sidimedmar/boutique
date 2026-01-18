
import React from 'react';
import { TRANSLATIONS } from '../constants';

interface HelpModalProps {
  onClose: () => void;
  lang: 'fr' | 'ar';
}

const HelpModal: React.FC<HelpModalProps> = ({ onClose, lang }) => {
  const t = TRANSLATIONS[lang];
  const isRTL = lang === 'ar';

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-amber-900/60 backdrop-blur-md" onClick={onClose}></div>
      <div className={`relative bg-[#FDF6E3] w-full max-w-md rounded-[40px] shadow-2xl animate-in zoom-in duration-300 max-h-[85vh] overflow-y-auto border-4 border-white ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className={`sticky top-0 bg-[#FDF6E3]/90 backdrop-blur-xl p-6 flex justify-between items-center border-b border-amber-100 z-10 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <h2 className="text-2xl font-black text-amber-900 uppercase tracking-tighter">{t.help}</h2>
          <button onClick={onClose} className="p-2 bg-white rounded-full shadow-sm text-amber-900 active:scale-90">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="p-8 space-y-8">
          <section>
            <div className={`flex items-center gap-3 mb-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="w-8 h-8 bg-amber-600 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-black">1</div>
              <h3 className="font-black text-amber-900 uppercase text-sm tracking-widest">{t.helpStep1Title}</h3>
            </div>
            <p className="text-amber-900/70 text-sm leading-relaxed">{t.helpStep1Desc}</p>
          </section>

          <section>
            <div className={`flex items-center gap-3 mb-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="w-8 h-8 bg-amber-600 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-black">2</div>
              <h3 className="font-black text-amber-900 uppercase text-sm tracking-widest">{t.helpStep2Title}</h3>
            </div>
            <p className="text-amber-900/70 text-sm leading-relaxed">{t.helpStep2Desc}</p>
          </section>

          <section>
            <div className={`flex items-center gap-3 mb-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="w-8 h-8 bg-amber-600 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-black">3</div>
              <h3 className="font-black text-amber-900 uppercase text-sm tracking-widest">{t.helpStep3Title}</h3>
            </div>
            <p className="text-amber-900/70 text-sm leading-relaxed">{t.helpStep3Desc}</p>
          </section>

          <div className="bg-amber-100/50 p-6 rounded-[32px] border-2 border-white">
            <p className="text-[12px] text-amber-900 font-bold leading-tight">{t.helpTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;
