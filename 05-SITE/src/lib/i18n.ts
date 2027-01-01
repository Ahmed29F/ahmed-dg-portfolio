import { AR_COPY } from './i18n-ar';
import { EN_COPY } from './i18n-en';
import type { Locale } from './paths';

export type SiteCopy = typeof AR_COPY;

export function getCopy(locale: Locale): SiteCopy {
  return locale === 'ar' ? AR_COPY : EN_COPY;
}
