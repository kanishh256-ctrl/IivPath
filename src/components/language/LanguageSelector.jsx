import { useLanguage } from '../../hooks/useLanguage';

export default function LanguageSelector() {
  const { language, setIsWelcomeModalOpen } = useLanguage();
  
  const languageNames = {
    'en': 'English',
    'hi': 'हिन्दी (Hindi)',
    'ta': 'தமிழ் (Tamil)',
    'te': 'తెలుగు (Telugu)',
    'kn': 'ಕನ್ನಡ (Kannada)',
    'ml': 'മലയാളം (Malayalam)'
  };
  
  return (
    <button 
      onClick={() => setIsWelcomeModalOpen(true)}
      className="flex items-center gap-2 px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant hover:text-primary transition-colors"
    >
      <span className="material-symbols-outlined text-sm">language</span>
      <span className="font-label-md text-label-md">{languageNames[language] || 'English'}</span>
    </button>
  );
}