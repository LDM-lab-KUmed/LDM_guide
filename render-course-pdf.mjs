import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const printPage = new URL(`./site/.print-course-${process.pid}.html`, import.meta.url);
const pdfPath = fileURLToPath(new URL('./site/downloads/intern-course-ko.pdf', import.meta.url));
const buildScript = fileURLToPath(new URL('./build-course.mjs', import.meta.url));

let browser;
try {
  execFileSync(process.execPath, [buildScript, fileURLToPath(printPage)], { stdio: 'inherit' });
  browser = await chromium.launch({ executablePath: process.env.COURSE_CHROME_PATH });
  const page = await browser.newPage();
  await page.goto(printPage.href, { waitUntil: 'load' });
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const link of document.querySelectorAll('a[data-print-source]')) link.href = link.dataset.printSource;
  });

  const chapters = await page.locator('#main > .chapter').count();
  assert(chapters > 0, 'No chapters were rendered');
  assert.equal(await page.locator('#main > .chapter:visible').count(), chapters, 'Some chapters are hidden');
  const missingImages = await page.locator('img').evaluateAll(images => images.filter(img => !img.complete || !img.naturalWidth).map(img => img.src));
  assert.deepEqual(missingImages, [], 'Some course images failed to load');
  await page.pdf({ path: pdfPath, printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  console.log(`Rendered ${chapters} chapters to ${pdfPath}`);
} finally {
  await browser?.close();
  await rm(printPage, { force: true });
}
