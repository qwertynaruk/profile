const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null;

export const lang = $state({ current: saved === 'th' ? 'th' : 'en' });

export function setLang(l) {
  lang.current = l;
  localStorage.setItem('lang', l);
  document.documentElement.lang = l;
}

// เลือกข้อความตามภาษาปัจจุบัน: t({ en: '...', th: '...' })
export const t = (o) => (typeof o === 'string' ? o : o[lang.current]);
