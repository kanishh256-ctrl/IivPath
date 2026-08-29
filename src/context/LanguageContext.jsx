import { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('livpath-language-selected');
    if (stored) {
      setLanguageState(stored);
    } else {
      setIsWelcomeModalOpen(true);
    }
    setIsInitialized(true);
  }, []);

  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem('livpath-language-selected', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isWelcomeModalOpen, setIsWelcomeModalOpen, isInitialized }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguageContext = () => useContext(LanguageContext);