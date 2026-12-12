import { trackEvent } from './analytics.ts';

export const PHONE_NUMBER_RAW = '+919235621921';
export const PHONE_NUMBER_DISPLAY = '+91 92356 21921';
export const WHATSAPP_NUMBER_DIGITS = '919235621921';

export function buildWhatsAppUrl(projectName?: string): string {
  const message = projectName
    ? `Hello, I am interested in ${projectName} at Shalimar OneWorld, Gomti Nagar Extension, Lucknow. Please share floor plans, brochure, and details.`
    : 'Hello, I am interested in Shalimar OneWorld, Gomti Nagar Extension, Lucknow. Please share floor plans, brochures, and project details.';

  return `https://wa.me/${WHATSAPP_NUMBER_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function trackWhatsAppClick(source: string, projectName?: string): void {
  trackEvent('whatsapp_click', {
    source,
    project_name: projectName || 'Shalimar OneWorld Master Community',
  });
}

export function trackPhoneClick(source: string, projectName?: string): void {
  trackEvent('phone_click', {
    source,
    project_name: projectName || 'Shalimar OneWorld Master Community',
  });
}
