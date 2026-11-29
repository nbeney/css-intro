// Feature: css-intro, Property 8: Export archive entry set matches Active_Link presence
// **Validates: Requirements 10.3, 10.4, 10.5, 10.6**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { buildExportEntries, findActiveLink, cssFilename } = require('../../lib.js');

const quoteStyle = fc.constantFrom('double', 'single', 'none');

function quote(value, style) {
  if (style === 'none' && /^[^\s"'=<>`]+$/.test(value)) return value;
  if (style === 'single' && !value.includes("'")) return `'${value}'`;
  return `"${value}"`;
}

// hrefs: local paths (with directories, queries, odd characters, index.html, empty) and external URLs.
const href = fc.oneof(
  fc.constantFrom(
    'styles.css',
    'css/main.css',
    'a/b/index.html?x=1',
    'weird name!.css',
    '',
    './x.css#top',
    'C:\\dir\\file.css',
    'http://cdn.example/a.css',
    'HTTPS://cdn.example/b.css',
    '//cdn.example/c.css',
  ),
  fc.string({ unit: fc.constantFrom(...'abc/._-?#! é'), maxLength: 12 }),
);

const linkTag = fc
  .record({
    rel: fc.constantFrom('stylesheet', 'STYLESHEET', 'StyleSheet', 'icon'),
    href,
    relQuote: quoteStyle,
    hrefQuote: quoteStyle,
    hrefFirst: fc.boolean(),
    upperTag: fc.boolean(),
    selfClose: fc.boolean(),
  })
  .map((o) => {
    const relAttr = `rel=${quote(o.rel, o.relQuote)}`;
    const hrefAttr = `href=${quote(o.href, o.hrefQuote)}`;
    const attrs = o.hrefFirst ? [hrefAttr, relAttr] : [relAttr, hrefAttr];
    return `<${o.upperTag ? 'LINK' : 'link'} ${attrs.join(' ')}${o.selfClose ? ' /' : ''}>`;
  });

const filler = fc.oneof(
  fc.constantFrom('', '<p>Hi</p>', '\n', '<div class="a">', '</div>', '<title>T</title>'),
  fc.string({ maxLength: 10 }),
);

const htmlArb = fc.array(fc.oneof(filler, linkTag), { maxLength: 6 }).map((parts) => parts.join(''));
const cssArb = fc.oneof(fc.string(), fc.string({ unit: 'binary' }), fc.constant(''));

test('Feature: css-intro, Property 8: Export archive entry set matches Active_Link presence', () => {
  fc.assert(
    fc.property(htmlArb, cssArb, (html, css) => {
      const entries = buildExportEntries(html, css);
      const link = findActiveLink(html);

      // index.html is always first and holds the HTML verbatim (10.3).
      assert.ok(entries.length >= 1);
      assert.strictEqual(entries[0].name, 'index.html');

      if (link === null) {
        // No Active_Link: only index.html (10.5).
        assert.strictEqual(entries.length, 1);
        assert.strictEqual(entries[0].data, html);
      } else {
        // Active_Link: CSS file named styles.css with the CSS verbatim (10.4, 10.6).
        assert.strictEqual(entries.length, 2);
        assert.deepStrictEqual(entries[1], { name: 'styles.css', data: css });
        // The exported index.html links to styles.css.
        assert.strictEqual(findActiveLink(entries[0].data).href, 'styles.css');
      }
    }),
    { numRuns: 200 },
  );
});
