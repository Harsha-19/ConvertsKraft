export const SITE_URL: string;
export const SERVICES_URL: string;
export function isLocalUrl(rawUrl: string): boolean;
export function buildSiteUrl(pathname?: string): string;
export function getDisplayHost(url: string): string | null;
