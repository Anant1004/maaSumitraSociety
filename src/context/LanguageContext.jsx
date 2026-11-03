import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext(null);

export const LANGUAGE_STORAGE_KEY = 'maews_preferred_language';

/**
 * Apply target language to Google Translate using cookie and combo selection
 */
export function applyGoogleTranslate(targetLang) {
  try {
    const cookieValue = `/auto/${targetLang}`;
    document.cookie = `googtrans=${cookieValue}; path=/`;
    if (window.location.hostname) {
      document.cookie = `googtrans=${cookieValue}; domain=${window.location.hostname}; path=/`;
    }

    const combo = document.querySelector('.goog-te-combo') || document.querySelector('#google_translate_element select');
    if (combo) {
      if (combo.value !== targetLang) {
        combo.value = targetLang;
        combo.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  } catch (err) {
    console.warn('Google Translate trigger error:', err);
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored === 'hi' || stored === 'en') {
        return stored;
      }
    } catch (e) {
      console.warn('Could not read language from localStorage:', e);
    }
    return 'hi'; // Default language: Hindi
  });

  const setLang = (newLang) => {
    if (newLang !== 'hi' && newLang !== 'en') return;
    setLangState(newLang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, newLang);
    } catch (e) {
      console.warn('Could not save language to localStorage:', e);
    }
    applyGoogleTranslate(newLang);
  };

  const toggleLang = () => {
    setLang(lang === 'hi' ? 'en' : 'hi');
  };

  // Sync with storage events across tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === LANGUAGE_STORAGE_KEY && (event.newValue === 'hi' || event.newValue === 'en')) {
        setLangState(event.newValue);
        applyGoogleTranslate(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // When component mounts, sync preferred language with Google Translate
  useEffect(() => {
    applyGoogleTranslate(lang);

    // Check periodically for up to 8 seconds until the Google Translate combo initializes
    const interval = setInterval(() => {
      const combo = document.querySelector('.goog-te-combo') || document.querySelector('#google_translate_element select');
      if (combo) {
        if (combo.value !== lang) {
          combo.value = lang;
          combo.dispatchEvent(new Event('change', { bubbles: true }));
        }
        clearInterval(interval);
      }
    }, 400);

    const timeout = setTimeout(() => clearInterval(interval), 8000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      lang: 'hi',
      setLang: () => {},
      toggleLang: () => {}
    };
  }
  return context;
}
