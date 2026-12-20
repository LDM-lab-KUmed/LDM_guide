import { readFileSync, writeFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { renderMotion } from './motion-scenes.mjs';

const source = readFileSync(new URL('./course.html', import.meta.url), 'utf8')
  .replace(/<div data-motion-scene="([a-z-]+)"><\/div>/g, (_, id) => renderMotion(id));
const chapters = {
  home: ['index.html', '개요'],
  theory: ['theory.html', '기초 이론'],
  research: ['research.html', '주요 연구'],
  cloning: ['cloning.html', '클로닝'],
  cells: ['cells.html', '세포실험'],
  primers: ['primers.html', '프라이머 설계'],
  practice: ['practice.html', '실습'],
  duty: ['duty.html', '실험 듀티'],
};
const main = source.match(/<main id="main">([\s\S]+?)<\/main>/);
const sections = Object.fromEntries([...main[1].matchAll(/    <section id="([\w-]+)"[\s\S]*?^    <\/section>/gm)].map(([markup, id]) => [id, markup]));
const owner = new Map();

for (const id of Object.keys(chapters)) {
  if (!sections[id]) throw new Error(`Missing chapter: ${id}`);
  for (const [, anchor] of sections[id].matchAll(/\bid="([\w-]+)"/g)) owner.set(anchor, id);
}

const orderedSections = Object.keys(chapters).map(id => sections[id]).join('\n\n');
const completeCourse = source.replace(main[0], () => `<main id="main">\n${orderedSections}\n  </main>`);

function activateStandaloneCourse() {
  const main = document.getElementById('main');
  const chapters = [...main.querySelectorAll(':scope > section.chapter')];
  const menu = [...document.querySelectorAll('.site-header nav a')];
  const siteTitle = document.title;

  function showChapter() {
    const target = document.getElementById(location.hash.slice(1));
    const chapter = target?.closest('.chapter') ?? chapters[0];
    for (const section of chapters) section.hidden = section !== chapter;
    for (const link of menu) {
      if (link.hash === `#${chapter.id}`) {
        link.setAttribute('aria-current', 'page');
        document.title = `${link.textContent.trim()} | ${siteTitle}`;
      } else {
        link.removeAttribute('aria-current');
      }
    }
    if (target && target !== chapter && chapter.contains(target)) {
      requestAnimationFrame(() => target.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }

  for (const link of document.querySelectorAll('a[href="#main"]')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  main.tabIndex = -1;
  window.addEventListener('hashchange', showChapter);
  showChapter();

  for (const link of document.querySelectorAll('.paper-figure a[data-print-source]')) {
    const [header, encoded] = link.querySelector('img').src.split(',');
    const mime = header.slice('data:'.length, -';base64'.length);
    const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    link.href = URL.createObjectURL(new Blob([bytes], { type: mime }));
  }
}

function writeStandalone() {
  const siteFile = name => new URL(`./site/${name}`, import.meta.url);
  const styles = readFileSync(siteFile('style.css'), 'utf8');
  const script = readFileSync(siteFile('course.js'), 'utf8');
  const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' };
  const embedded = new Map();
  function dataUrl(name) {
    if (!embedded.has(name)) {
      embedded.set(name, `data:${mime[extname(name)]};base64,${readFileSync(siteFile(name)).toString('base64')}`);
    }
    return embedded.get(name);
  }

  const standalone = completeCourse
    .replace('  <link rel="stylesheet" href="style.css">\n  <script src="course.js" defer></script>', () => `  <style>\n${styles}
@media screen { .chapter[hidden] { display: none; } .chapter:not([hidden]) { border-top: 0; } }
@media print { .chapter[hidden] { display: block; } }
  </style>`)
    .replace(/href="figures\/[^"]+" data-print-source="([^"]+)"/g, 'href="$1" data-print-source="$1"')
    .replace(/\b(src|href)="(figures\/[^"]+|downloads\/intern-course-ko\.pdf)"/g, (_, attr, name) => `${attr}="${dataUrl(name)}"`)
    .replace(/(class="button download"[^>]+) download>/, '$1 download="intern-course-ko.pdf">')
    .replace('</body>', () => `  <script>\n(${activateStandaloneCourse.toString()})();\n${script}\n  </script>\n</body>`);
  writeFileSync(new URL('./index.html', import.meta.url), standalone);
}

for (const [id, [file, label]] of Object.entries(chapters)) {
  const mainPage = `<main id="main">\n${sections[id]}\n  </main>`;
  const page = source.replace(main[0], () => mainPage)
    .replace('<title>', `<title>${label} | `)
    .replace(/href="#([\w-]+)"/g, (attribute, anchor) => {
      const chapter = owner.get(anchor);
      if (!chapter) return attribute;
      if (chapter === anchor) return `href="${chapters[chapter][0]}"`;
      return chapter === id ? attribute : `href="${chapters[chapter][0]}#${anchor}"`;
    })
    .replace(/<nav aria-label="교육 메뉴">[\s\S]*?<\/nav>/, (nav) => nav.replace(`href="${file}"`, `href="${file}" aria-current="page"`));
  writeFileSync(new URL(`./site/${file}`, import.meta.url), page);
}

if (process.argv[2] === '--standalone') {
  writeStandalone();
} else if (process.argv[2]) {
  writeFileSync(resolve(process.argv[2]), completeCourse);
}
