import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_SITE_URL = 'http://localhost:4321';
const DEFAULT_SERVICES_URL = 'http://localhost:4322';

function isAstroCommand(cmd) {
  return Array.isArray(process.argv) && process.argv.includes(cmd);
}

function isProductionEnv() {
  if (
    process.env.CF_PAGES === '1' ||
    process.env.CF_PAGES === 'true' ||
    process.env.CI === 'true' ||
    process.env.NETLIFY === 'true' ||
    process.env.VERCEL === '1' ||
    process.env.GITHUB_ACTIONS === 'true'
  ) {
    return true;
  }
  // Astro CLI sets NODE_ENV=production during `astro check`, which shouldn't require prod URLs.
  if (isAstroCommand('check') || isAstroCommand('dev') || isAstroCommand('preview')) {
    return false;
  }
  return isAstroCommand('build') || process.env.NODE_ENV === 'production';
}

function stripInlineComment(value) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < value.length; i += 1) {
    const ch = value[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(value[i - 1]))) {
      return value.slice(0, i).trim();
    }
  }
  return value.trim();
}

function readDotEnv(isProduction) {
  const env = {};
  if (typeof process === 'undefined' || !process.versions?.node) {
    return env;
  }
  const files = isProduction
    ? ['.env', '.env.local', '.env.production', '.env.production.local']
    : ['.env', '.env.local'];

  for (const filename of files) {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    for (const raw of lines) {
      let line = raw.trim();
      if (!line || line.startsWith('#')) continue;
      if (line.startsWith('export ')) {
        line = line.slice(7).trim();
      }
      const eqIdx = line.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = line.slice(0, eqIdx).trim();
      let val = stripInlineComment(line.slice(eqIdx + 1));
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      env[key] = val;
    }
  }
  return env;
}

export function isLocalUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    // WHATWG URL wraps IPv6 literals in square brackets (e.g. "[::1]").
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    return (
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host === '127.0.0.1' ||
      /^127(?:\.\d{1,3}){3}$/.test(host) ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '::' ||
      host === '0:0:0:0:0:0:0:1' ||
      host === '::ffff:127.0.0.1'
    );
  } catch {
    return true;
  }
}

function parseHttpUrl(name, raw, context) {
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(
      `[ConvertsKraft] Invalid URL in ${name}${context}: "${raw}".`
    );
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(
      `[ConvertsKraft] ${name} must use http:// or https://${context} (got "${raw}").`
    );
  }
  if (!parsed.hostname) {
    throw new Error(
      `[ConvertsKraft] ${name} is missing a valid hostname${context} (got "${raw}").`
    );
  }
  return parsed;
}

function resolveEnvUrl(name, fallback) {
  const isProduction = isProductionEnv();
  const dotEnv = readDotEnv(isProduction);
  const raw = (process.env[name] ?? dotEnv[name] ?? '').trim();

  if (isProduction) {
    const context = ' for production build';
    if (!raw) {
      throw new Error(
        `[ConvertsKraft] Missing required environment variable ${name}${context}. Set it in your environment or .env.production (see .env.example).`
      );
    }
    const parsed = parseHttpUrl(name, raw, context);
    if (isLocalUrl(parsed.href)) {
      throw new Error(
        `[ConvertsKraft] ${name} must not point to a local/loopback host${context} (got "${raw}").`
      );
    }
    return parsed.href.replace(/\/+$/, '');
  }

  if (!raw) {
    return fallback;
  }
  const parsed = parseHttpUrl(name, raw, '');
  return parsed.href.replace(/\/+$/, '');
}

export const SITE_URL = resolveEnvUrl('PUBLIC_SITE_URL', DEFAULT_SITE_URL);
export const SERVICES_URL = resolveEnvUrl('PUBLIC_SERVICES_URL', DEFAULT_SERVICES_URL);

export function buildSiteUrl(pathname = '/') {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_URL}${cleanPath}`;
}

export function getDisplayHost(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (isLocalUrl(parsed.href)) return null;
    return parsed.hostname;
  } catch {
    return null;
  }
}
