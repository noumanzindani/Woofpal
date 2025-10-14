import { useState, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { translations, Language, TranslationKey } from '@/locales';

const LANGUAGE_KEY = 'app_language';

export const [LocalizationProvider, useLocalization] = createContextHook(() => {
  const [language, setLanguage] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
        if (savedLanguage === 'en' || savedLanguage === 'hr') {
          setLanguage(savedLanguage as Language);
        }
      } catch (error) {
        console.log('Error loading language:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadLanguage();
  }, []);

  const changeLanguage = async (newLanguage: Language) => {
    try {
      await AsyncStorage.setItem(LANGUAGE_KEY, newLanguage);
      setLanguage(newLanguage);
    } catch (error) {
      console.log('Error saving language:', error);
    }
  };

  const t = useMemo(() => {
    return (key: TranslationKey): string => {
      const table = translations[language] ?? translations.en;
      const value = (table as Record<string, string>)[key as string];
      return value ?? (key as string);
    };
  }, [language]);

  return {
    language,
    changeLanguage,
    t,
    isLoading,
  };
});