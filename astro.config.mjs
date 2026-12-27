import { defineConfig } from 'astro/config';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { SITE_URL } from './src/config/urls.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Prints a placeholder warning at the end of every Astro build
 * while any placeholder value or sample asset remains.
 */
function placeholderWarningIntegration() {
  return {
    name: 'convertskraft-placeholder-warning',
    hooks: {
      'astro:build:done': () => {
        const scriptPath = path.join(__dirname, 'scripts', 'check-placeholders.mjs');
        try {
          execFileSync(process.execPath, [scriptPath, '--post-build'], { stdio: 'inherit' });
        } catch {
          // Never fail the build for placeholders; only warn.
        }
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [placeholderWarningIntegration()],
  build: {
    inlineStylesheets: 'auto',
  },
});
