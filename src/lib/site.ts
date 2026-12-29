import siteData from '../data/site.json';
import { SITE_URL, SERVICES_URL, buildSiteUrl, getDisplayHost } from '../config/urls.mjs';

export const site = siteData;
export const siteUrl = SITE_URL;
export const servicesUrl = SERVICES_URL;
export { buildSiteUrl };
export const displayHost = getDisplayHost(SITE_URL);

export function isPlaceholderValue(value: string | undefined | null, token: string): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return trimmed === '' || trimmed === token || trimmed.toUpperCase().includes('PLACEHOLDER');
}

export const whatsappIsPlaceholder = isPlaceholderValue(site.whatsappNumber, 'WHATSAPP_NUMBER');
export const emailIsPlaceholder = isPlaceholderValue(site.contactEmail, 'CONTACT_EMAIL');
export const linkedinIsPlaceholder = isPlaceholderValue(site.linkedinUrl, 'LINKEDIN_URL');
export const web3formsIsPlaceholder = isPlaceholderValue(site.web3formsKey, 'WEB3FORMS_KEY');

export function getWhatsappUrl(): string | null {
  if (whatsappIsPlaceholder) return null;
  const digits = site.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(site.whatsappPrefill)}`;
}

export function getMailtoUrl(): string | null {
  if (emailIsPlaceholder) return null;
  return `mailto:${site.contactEmail}`;
}

export function getLinkedinUrl(): string | null {
  if (linkedinIsPlaceholder) return null;
  return site.linkedinUrl;
}
