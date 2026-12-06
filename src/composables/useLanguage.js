import { ref, computed } from 'vue';
import en from '@/locales/en';
import km from '@/locales/km';

const MESSAGES = { en, km };
const LANG_STORAGE_KEY = 'portfolio_language';

// Reactive current language: 'en' (default) or 'km'
export const currentLang = ref('en');

export const isKhmer = computed(() => currentLang.value === 'km');
export const t = computed(() => MESSAGES[currentLang.value] || MESSAGES.en);

function applyDocumentLang(lang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang === 'km' ? 'km' : 'en';
  document.documentElement.classList.toggle('lang-km', lang === 'km');
}

export function initLanguage() {
  if (typeof window === 'undefined') return;
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  const initial = saved === 'km' ? 'km' : 'en';
  setLanguage(initial);
}

export function setLanguage(lang) {
  const normalized = lang === 'km' ? 'km' : 'en';
  currentLang.value = normalized;
  applyDocumentLang(normalized);
  if (typeof window !== 'undefined') {
    localStorage.setItem(LANG_STORAGE_KEY, normalized);
  }
}

export function toggleLanguage() {
  setLanguage(currentLang.value === 'en' ? 'km' : 'en');
}

export function useLanguage() {
  return {
    currentLang,
    isKhmer,
    t,
    setLanguage,
    toggleLanguage,
  };
}
