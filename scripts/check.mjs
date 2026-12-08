#!/usr/bin/env node
/**
 * Quality gate untuk portofolio statis. Tanpa dependency pihak ketiga.
 * Dijalankan oleh `npm test` dan CI pada setiap pull request.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const errors = [];
const notes = [];
const read = (rel) => readFileSync(join(root, rel), 'utf8');

function expect(condition, message) {
  if (!condition) errors.push(message);
}

const html = read('index.html');
const appJs = read('assets/js/app.js');
const css = read('assets/css/main.css');
const dataJs = read('assets/data/site-data.js');

// 1. Sintaks JavaScript
for (const file of ['assets/js/app.js', 'assets/data/site-data.js']) {
  const result = spawnSync(process.execPath, ['--check', join(root, file)], {
    encoding: 'utf8',
  });
  expect(result.status === 0, `Sintaks JS gagal: ${file}\n${result.stderr}`);
}

// 2. Aksesibilitas & kebijakan dasar
expect(html.includes('class="skip-link" href="#main-content"'), 'Skip link tidak ditemukan');
expect(html.includes('id="main-content"'), 'Target skip link (#main-content) tidak ditemukan');
expect(html.includes('type="application/ld+json"'), 'JSON-LD Person tidak ditemukan');
expect(html.includes('http-equiv="Content-Security-Policy"'), 'Meta CSP tidak ditemukan');
expect(!html.includes('cursor-dot') && !html.includes('cursor-ring'), 'Custom cursor masih ada');
expect(!html.includes('wib-clock'), 'Clock real-time masih ada');
expect(!html.includes('style='), 'Masih ada inline style di index.html');
expect(!appJs.includes('style="'), 'Masih ada inline style di template app.js');
expect(!html.includes('detimotea'), 'Email lama masih dipakai');
expect(html.includes('kconkdeveloper@gmail.com'), 'Email otoritatif tidak ditemukan');
expect(html.indexOf('id="proyek"') < html.indexOf('id="pengalaman"'), 'Proyek belum mendahului pengalaman');
expect(html.includes('Lihat 3 Studi Kasus Pilihan'), 'CTA primer studi kasus tidak ditemukan');
expect(!css.includes('cursor-dot') && !css.includes('cursor-ring'), 'CSS cursor masih ada');
expect(!css.includes('@keyframes ticker'), 'Animasi ticker masih ada');

// 3. Sumber data tunggal dapat dimuat dan valid
const sandbox = { globalThis: null };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(dataJs, sandbox);
const data = sandbox.DT_SITE_DATA;
expect(!!data, 'DT_SITE_DATA tidak terekspos');
expect(data?.profile?.email === 'kconkdeveloper@gmail.com', 'Email di data tidak otoritatif');
expect(Object.keys(data?.certifications || {}).length >= 6, 'Data sertifikasi tidak lengkap');
expect((data?.repositories || []).length >= 6, 'Data repositori fallback tidak lengkap');

const certImages = Object.values(data?.certifications || {}).flatMap((c) =>
  (c.pages || []).map((page) => page.src)
);
for (const src of certImages) {
  expect(existsSync(join(root, src)), `Gambar sertifikat tidak ditemukan: ${src}`);
}
expect(existsSync(join(root, 'assets/docs/David_Timoteus_CV_ATS.pdf')), 'PDF CV tidak ditemukan');

// 4. Tautan dan aset internal
const idList = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const ids = new Set(idList);
expect(idList.length === ids.size, 'Ada id HTML yang duplikat');
const refs = [
  ...[...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]),
  ...[...appJs.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]),
];
for (const raw of refs) {
  if (raw.startsWith('#')) {
    expect(ids.has(raw.slice(1)), `Anchor tidak ditemukan: ${raw}`);
  } else if (/^https?:\/\//.test(raw) || raw.startsWith('mailto:') || raw.startsWith('data:')) {
    continue;
  } else if (raw && !raw.includes('${') && !raw.startsWith('//')) {
    expect(existsSync(join(root, raw)), `File tidak ditemukan: ${raw}`);
  }
}

// 5. Anggaran font: maksimal 3 keluarga (2 utama + 1 signature)
const fontLink = html.match(/fonts\.googleapis\.com\/css2\?([^"]+)/)?.[1] || '';
const families = (fontLink.match(/family=/g) || []).length;
expect(families <= 3, `Terlalu banyak keluarga font Google: ${families}`);
notes.push(`Keluarga font Google: ${families}`);

// 6. Email konsisten pada HTML, JS, dan data
for (const [name, text] of [['index.html', html], ['app.js', appJs], ['site-data.js', dataJs]]) {
  expect(!text.includes('detimotea'), `Email lama masih ada di ${name}`);
}

if (errors.length) {
  console.error(`GAGAL — ${errors.length} masalah:`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log('LOLOS — quality gate portofolio');
notes.forEach((n) => console.log(`  · ${n}`));
