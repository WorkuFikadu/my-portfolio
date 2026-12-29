import { en } from './i18n/en';
import { om } from './i18n/om';
import { am } from './i18n/am';
import { ar } from './i18n/ar';

export const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English', dir: 'ltr' },
  { code: 'om', short: 'OM', label: 'Afaan Oromoo', dir: 'ltr' },
  { code: 'am', short: 'AM', label: 'አማርኛ', dir: 'ltr' },
  { code: 'ar', short: 'AR', label: 'العربية', dir: 'rtl' }
];

export const TRANSLATIONS = {
  en,
  om,
  am,
  ar
};
