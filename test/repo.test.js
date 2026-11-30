'use strict';
// Repository structure and index.html content checks.
// Requirements: 1.2, 1.3, 1.4, 1.8, 4.1, 5.2, 7.2, 11.1, 11.2, 11.3

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const HTML_INTRO = path.join(ROOT, '..', 'html-intro');
const read = p => fs.readFileSync(p, 'utf8');
const html = read(path.join(ROOT, 'index.html'));
const refHtmlPath = path.join(HTML_INTRO, 'index.html');
const refHtml = fs.existsSync(refHtmlPath) ? read(refHtmlPath) : null;

const dbName = src => (src.match(/const\s+DB\s*=\s*['"]([^'"]+)['"]/) || [])[1];
const version = (src, re) => (src.match(re) || [])[1];
const CM_RE = /cdnjs\.cloudflare\.com\/ajax\/libs\/codemirror\/([\d.]+)\//;
const EMMET_RE = /cdn\.jsdelivr\.net\/npm\/@emmetio\/codemirror-plugin@([\d.]+)\//;
const ICONIFY_RE = /cdn\.jsdelivr\.net\/npm\/iconify-icon@([\d.]+)\//;

test('required files exist, including CNAME', () => {
  for (const f of ['index.html', 'examples.js', 'lib.js', 'LICENSE', 'CNAME']) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), `${f} should exist`);
  }
});

test('CNAME is css.icantech.org and differs from html-intro', () => {
  const cname = read(path.join(ROOT, 'CNAME')).trim();
  assert.equal(cname, 'css.icantech.org');
  const refCname = path.join(HTML_INTRO, 'CNAME');
  if (fs.existsSync(refCname)) assert.notEqual(cname, read(refCname).trim());
});

test('LICENSE matches html-intro', { skip: !fs.existsSync(path.join(HTML_INTRO, 'LICENSE')) }, () => {
  assert.equal(read(path.join(ROOT, 'LICENSE')), read(path.join(HTML_INTRO, 'LICENSE')));
});

test('CodeMirror 5.65.16 from cdnjs, all CodeMirror URLs on that version', () => {
  assert.ok(html.includes('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.js'));
  assert.ok(html.includes('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.css'));
  const versions = [...html.matchAll(new RegExp(CM_RE.source, 'g'))].map(m => m[1]);
  assert.ok(versions.length > 0);
  assert.deepEqual([...new Set(versions)], ['5.65.16']);
  if (refHtml) assert.equal(version(refHtml, CM_RE), '5.65.16');
});

test('Emmet plugin 1.2.4 from jsdelivr', () => {
  assert.ok(html.includes('https://cdn.jsdelivr.net/npm/@emmetio/codemirror-plugin@1.2.4/dist/browser.js'));
  if (refHtml) assert.equal(version(refHtml, EMMET_RE), '1.2.4');
});

test('iconify-icon at the same version as html-intro', () => {
  const v = version(html, ICONIFY_RE);
  assert.ok(v, 'iconify-icon script should be present');
  const expected = refHtml ? version(refHtml, ICONIFY_RE) : '2.1.0';
  assert.equal(v, expected);
  assert.ok(html.includes(`https://cdn.jsdelivr.net/npm/iconify-icon@${expected}/dist/iconify-icon.min.js`));
});

test('IndexedDB name is cssintro and differs from html-intro', () => {
  assert.equal(dbName(html), 'cssintro');
  const refDb = refHtml ? dbName(refHtml) : 'htmlblocks';
  assert.ok(refDb);
  assert.notEqual(dbName(html), refDb);
});

test('branding: title, menubar span, palette icon, tagline', () => {
  assert.ok(html.includes('<title>CSS Intro</title>'));
  const menubar = (html.match(/<div id="menubar">[\s\S]*?<\/div>/) || [])[0];
  assert.ok(menubar, 'menubar should exist');
  assert.ok(menubar.includes('<span>CSS</span>'));
  assert.ok(menubar.includes('icon="lucide:palette"'));
  assert.ok(menubar.includes('Make your web page look good'));
});

test('footer licence link', () => {
  const a = (html.match(/<a\b[^>]*href="https:\/\/creativecommons\.org\/licenses\/by-nc-sa\/4\.0\/"[^>]*>([\s\S]*?)<\/a>/) || []);
  assert.ok(a[0], 'licence link should exist');
  assert.match(a[0], /\btarget="_blank"/);
  assert.match(a[0], /\brel="noopener"/);
  assert.equal(a[1], 'CC BY-NC-SA 4.0 ↗');
});

test('preview is a sandboxed iframe', () => {
  assert.match(html, /<iframe\b[^>]*\bsandbox\b[^>]*>/);
});

test('lib.js then examples.js, both before the inline app script', () => {
  const lib = html.indexOf('<script src="lib.js"></script>');
  const ex = html.indexOf('<script src="examples.js"></script>');
  assert.ok(lib >= 0, 'lib.js script tag');
  assert.ok(ex >= 0, 'examples.js script tag');
  assert.ok(lib < ex, 'lib.js before examples.js');
  const appCode = html.indexOf('indexedDB.open');
  assert.ok(appCode >= 0, 'inline app script');
  const inline = html.lastIndexOf('<script>', appCode);
  assert.ok(ex < inline, 'examples.js before the inline script');
});
