import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const tempDir = path.join(rootDir, '.prerender-tmp');
const indexPath = path.join(distDir, 'index.html');
const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html not found. Run `vite build` before prerendering.');
}

fs.rmSync(tempDir, { recursive: true, force: true });

try {
  execFileSync(
    process.execPath,
    [
      viteBin,
      'build',
      '--ssr',
      'src/entry-prerender.tsx',
      '--outDir',
      '.prerender-tmp',
      '--emptyOutDir',
      '--logLevel',
      'error',
    ],
    { cwd: rootDir, stdio: 'inherit' },
  );

  const serverEntry = path.join(tempDir, 'entry-prerender.js');
  if (!fs.existsSync(serverEntry)) {
    throw new Error(`Expected SSR bundle not found at ${serverEntry}`);
  }

  const { render } = await import(pathToFileURL(serverEntry).href);
  let appHtml = render();

  // Remove initial opacity:0 / translateY inline styles added by framer-motion during SSR
  // so raw HTML crawlers and first-paint browsers immediately see visible homepage content.
  appHtml = appHtml.replace(/style="([^"]*)"/g, (_match, rawStyle) => {
    const cleaned = rawStyle
      .split(';')
      .map((part) => part.trim())
      .filter((part) => part.length > 0)
      .filter((part) => {
        const lower = part.toLowerCase();
        if (lower === 'opacity:0' || lower === 'opacity: 0') return false;
        if (lower.startsWith('transform:translatey(') || lower.startsWith('transform: translatey(')) return false;
        return true;
      })
      .join(';');
    return cleaned ? `style="${cleaned}"` : '';
  });

  const template = fs.readFileSync(indexPath, 'utf8');
  const rootPlaceholder = '<div id="root"></div>';
  if (!template.includes(rootPlaceholder)) {
    throw new Error('Could not find `<div id="root"></div>` placeholder in dist/index.html');
  }

  const output = template.replace(rootPlaceholder, `<div id="root">${appHtml}</div>`);
  fs.writeFileSync(indexPath, output, 'utf8');

  console.log(`Prerendered homepage HTML into dist/index.html (${appHtml.length} chars)`);
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
