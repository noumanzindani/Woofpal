import { en } from './en';
import { hr } from './hr';

export type Language = 'en' | 'hr';

export const translations = {
  en,
  hr,
};

export type TranslationKey = keyof typeof en;