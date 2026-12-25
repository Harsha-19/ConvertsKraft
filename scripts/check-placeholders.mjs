import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const SITE_PLACEHOLDER_TOKENS = [
  { key: 'whatsappNumber', token: 'WHATSAPP_NUMBER', owner: 'Rohith / Harsha' },
  { key: 'contactEmail', token: 'CONTACT_EMAIL', owner: 'Harsha' },
  { key: 'web3formsKey', token: 'WEB3FORMS_KEY', owner: 'Harsha' },
  { key: 'linkedinUrl', token: 'LINKEDIN_URL', owner: 'Paritosh' },
];

const warnings = [];

// 1. Check src/data/site.json
const sitePath = path.join(rootDir, 'src', 'data', 'site.json');
if (fs.existsSync(sitePath)) {
  const site = JSON.parse(fs.readFileSync(sitePath, 'utf8'));
  for (const item of SITE_PLACEHOLDER_TOKENS) {
    const value = site[item.key];
    if (!value || value === item.token || String(value).includes('PLACEHOLDER')) {
      warnings.push(
        `site.json -> ${item.key} is still placeholder ("${value || 'empty'}") [Owner: ${item.owner}]`
      );
    }
  }
  if (site.assetsPlaceholder === true) {
    warnings.push(
      'site.json -> assetsPlaceholder is true (replace SVG logo, favicon, OG image, and showreel before launch) [Owner: Rohith / Harsha]'
    );
  }
}

// 2. Check src/data/projects.json
const projectsPath = path.join(rootDir, 'src', 'data', 'projects.json');
if (fs.existsSync(projectsPath)) {
  const projects = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));
  if (Array.isArray(projects)) {
    const placeholderProjects = projects.filter(
      (p) => p.placeholder === true || JSON.stringify(p).includes('PLACEHOLDER')
    );
    for (const p of placeholderProjects) {
      warnings.push(
        `projects.json -> "${p.id || p.title}" (${p.category}) is marked PLACEHOLDER`
      );
    }
  }
}

// 3. Check TODO_ASSETS.md presence for quick visibility
const isPostBuild = process.argv.includes('--post-build');
if (warnings.length > 0) {
  const header = isPostBuild
    ? '=== ConvertsKraft Build Notice: Unresolved Placeholders Remain ==='
    : '=== ConvertsKraft Placeholder Check ===';
  console.warn(`\n${header}`);
  for (const w of warnings) {
    console.warn(`  [WARN] ${w}`);
  }
  console.warn(
    `  Total: ${warnings.length} placeholder warning(s). See TODO_ASSETS.md before publishing.\n`
  );
} else {
  console.log('\n[OK] No placeholder tokens or placeholder projects found.\n');
}
