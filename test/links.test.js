// Unit tests for link detection, cssFilename and injectCss edge cases.
// Requirements: 5.5, 5.6, 5.7, 10.7, 10.8, 10.9
const test = require('node:test');
const assert = require('node:assert/strict');
const { findActiveLink, cssFilename, injectCss } = require('../lib.js');

test('no link: findActiveLink is null and injectCss is identity', () => {
  const html = '<html><head><title>x</title></head><body><p>hi</p></body></html>';
  assert.equal(findActiveLink(html), null);
  assert.equal(injectCss(html, 'p{color:red}'), html);
});

test('non-stylesheet link is ignored', () => {
  const html = '<link rel="icon" href="favicon.ico">';
  assert.equal(findActiveLink(html), null);
  assert.equal(injectCss(html, 'p{}'), html);
});

test('external-only links: no Active_Link, HTML unchanged', () => {
  for (const href of ['http://x.com/a.css', 'https://x.com/a.css', '//cdn.x.com/a.css', 'HTTPS://X.COM/A.CSS']) {
    const html = `<head><link rel="stylesheet" href="${href}"></head>`;
    assert.equal(findActiveLink(html), null, href);
    assert.equal(injectCss(html, 'p{color:red}'), html, href);
  }
});

test('external link before a local one: the local one is active', () => {
  const html = '<link rel="stylesheet" href="https://x.com/a.css"><link rel="stylesheet" href="local.css">';
  const link = findActiveLink(html);
  assert.equal(link.href, 'local.css');
  assert.equal(
    injectCss(html, 'b{}'),
    '<link rel="stylesheet" href="https://x.com/a.css"><style>b{}</style>'
  );
});

test('two local links: only the first is replaced', () => {
  const first = '<link rel="stylesheet" href="one.css">';
  const second = '<link rel="stylesheet" href="two.css">';
  const html = `<head>${first}\n${second}</head>`;
  const link = findActiveLink(html);
  assert.deepEqual(link, { tag: first, href: 'one.css', start: 6, end: 6 + first.length });
  assert.equal(injectCss(html, 'p{}'), `<head><style>p{}</style>\n${second}</head>`);
});

test('uppercase tag, attributes and value with unquoted values', () => {
  const html = '<LINK REL=StyleSheet HREF=a.css>';
  const link = findActiveLink(html);
  assert.ok(link);
  assert.equal(link.href, 'a.css');
  assert.equal(link.tag, html);
  assert.equal(injectCss(html, 'x{}'), '<style>x{}</style>');
});

test('unquoted, single-quoted and self-closing forms, any attribute order', () => {
  const cases = [
    '<link rel=stylesheet href=a.css>',
    '<link rel=stylesheet href=a.css />',
    "<link rel='stylesheet' href='a.css'/>",
    '<link href="a.css" rel="stylesheet" />',
    '<link\n  href=a.css\n  rel="stylesheet">',
  ];
  for (const tag of cases) {
    const html = `<head>${tag}</head>`;
    const link = findActiveLink(html);
    assert.ok(link, tag);
    assert.equal(link.href, 'a.css', tag);
    assert.equal(link.tag, tag, tag);
    assert.equal(injectCss(html, 'p{}'), '<head><style>p{}</style></head>', tag);
  }
});

test('cssFilename strips directories and query, and falls back for index.html', () => {
  assert.equal(cssFilename('a/b/index.html?x=1'), 'styles.css');
  assert.equal(cssFilename('INDEX.HTML'), 'styles.css');
  assert.equal(cssFilename('css/main.css?v=2#top'), 'main.css');
  assert.equal(cssFilename('a\\b\\c.css'), 'c.css');
});

test('cssFilename sanitizes characters', () => {
  assert.equal(cssFilename('weird name!.css'), 'weird_name_.css');
  assert.equal(cssFilename('a/b/weird name!.css'), 'weird_name_.css');
  assert.equal(cssFilename('my-style_v1.2.css'), 'my-style_v1.2.css');
});

test('cssFilename falls back to styles.css when empty', () => {
  assert.equal(cssFilename(''), 'styles.css');
  assert.equal(cssFilename('dir/'), 'styles.css');
  assert.equal(cssFilename('?x=1'), 'styles.css');
  assert.equal(cssFilename('#frag'), 'styles.css');
});

test('empty href is a local stylesheet link named styles.css', () => {
  const html = '<link rel="stylesheet" href="">';
  const link = findActiveLink(html);
  assert.ok(link);
  assert.equal(link.href, '');
  assert.equal(cssFilename(link.href), 'styles.css');
  assert.equal(injectCss(html, 'p{}'), '<style>p{}</style>');
});
