import { createRequire } from 'node:module';
import { mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = process.env.ACADEMIC_PREVIEW_URL || 'http://127.0.0.1:4003';
const output = path.join(root, 'output/pdf/lili-tang-academic.pdf');
const asset = path.join(root, 'assets/files/lili-tang-academic.pdf');
await mkdir(path.dirname(output), { recursive: true });
await mkdir(path.dirname(asset), { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${source}/resume/`, { waitUntil: 'domcontentloaded' });
  await page.locator('.academic-main h1').waitFor();
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(async () => {
    document.querySelectorAll('details').forEach(details => { details.open = true; });
    await Promise.all(Array.from(document.images).map(img => img.decode().catch(() => {})));
    await document.fonts.ready;
  });
  await page.waitForFunction(() => typeof window.MathJax?.typesetPromise === 'function', { timeout: 20000 });
  await page.evaluate(async () => { await window.MathJax.typesetPromise(); });
  await page.evaluate(({ academic, blog }) => {
    document.querySelectorAll('a[href]').forEach(link => {
      const url = new URL(link.href);
      if (url.hostname === '127.0.0.1' || url.hostname === 'localhost') {
        const origin = url.port === '4000' ? blog : academic;
        link.href = new URL(url.pathname + url.search + url.hash, origin).href;
      }
    });
  }, { academic: process.env.ACADEMIC_PUBLIC_URL || 'https://tang.cat', blog: process.env.BLOG_PUBLIC_URL || 'https://blog.tang.cat' });
  await page.pdf({
    path: output,
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;padding:0 17mm;font:8px Arial;color:#64706b;display:flex;justify-content:space-between"><span>Lili Tang · Academic profile</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
  });
  await copyFile(output, asset);
  console.log(`Created ${asset}`);
} finally {
  await browser.close();
}
