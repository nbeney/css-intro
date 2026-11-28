// Feature: css-intro, Property 3: Active link selection picks the first local stylesheet link
// **Validates: Requirements 5.6, 5.7, 10.6**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { findActiveLink } = require('../../lib.js');

// Wrap an attribute value in a quote style that can safely hold it.
function quote(value, style) {
  if (style === 'none' && /^[^\s"'=<>`]+$/.test(value)) return value;
  if (style === 'single' && !value.includes("'")) return `'${value}'`;
  return `"${value}"`;
}

const quoteStyle = fc.constantFrom('double', 'single', 'none');
const relCase = fc.constantFrom('stylesheet', 'STYLESHEET', 'StyleSheet', 'styleSheet');

const pathChar = fc.constantFrom(...'abcxyz019._-');
const segment = fc.string({ unit: pathChar, minLength: 1, maxLength: 6 });

// Local hrefs: relative paths, root-relative paths, or empty. Never start with //, http:// or https://.
const localHref = fc.oneof(
  fc.array(segment, { minLength: 1, maxLength: 3 }).map((s) => s.join('/') + '.css'),
  segment.map((s) => '/' + s + '.css'),
  segment.map((s) => './' + s + '.css?v=1'),
  fc.constant(''),
);

// External hrefs: http://, https:// or protocol-relative, any case, optionally with leading whitespace.
const externalHref = fc
  .tuple(
    fc.constantFrom('http://', 'https://', '//', 'HTTP://', 'HttpS://'),
    segment,
    fc.constantFrom('', ' ', '  '),
  )
  .map(([prefix, host, ws]) => ws + prefix + host + '.example/x.css');

// Build a <link> tag with the given rel and href, random attribute order, quoting, case and closing.
function linkTag(rel, href, opts) {
  const relAttr = `${opts.upperAttrs ? 'REL' : 'rel'}=${quote(rel, opts.relQuote)}`;
  const hrefAttr = `${opts.upperAttrs ? 'HREF' : 'href'}=${quote(href, opts.hrefQuote)}`;
  const attrs = opts.hrefFirst ? [hrefAttr, relAttr] : [relAttr, hrefAttr];
  if (opts.extra) attrs.splice(1, 0, 'media="all"');
  const name = opts.upperTag ? 'LINK' : 'link';
  return `<${name} ${attrs.join(' ')}${opts.selfClose ? ' /' : ''}>`;
}

const tagOpts = fc.record({
  relQuote: quoteStyle,
  hrefQuote: quoteStyle,
  upperAttrs: fc.boolean(),
  upperTag: fc.boolean(),
  hrefFirst: fc.boolean(),
  extra: fc.boolean(),
  selfClose: fc.boolean(),
});

// A segment of the document: filler, a local stylesheet link, an external stylesheet link,
// or a non-stylesheet link with a local href.
const part = fc.oneof(
  fc
    .constantFrom('', 'text', '\n  ', '<p>Hi</p>', '<div class="a">', '</div>', '<a href="x.css">x</a>', '<title>T</title>')
    .map((text) => ({ kind: 'filler', text })),
  fc.tuple(relCase, localHref, tagOpts).map(([rel, href, o]) => ({ kind: 'local', href, text: linkTag(rel, href, o) })),
  fc.tuple(relCase, externalHref, tagOpts).map(([rel, href, o]) => ({ kind: 'external', text: linkTag(rel, href, o) })),
  fc
    .tuple(fc.constantFrom('icon', 'preload', 'alternate stylesheet'), localHref, tagOpts)
    .map(([rel, href, o]) => ({ kind: 'other', text: linkTag(rel, href, o) })),
);

function build(parts) {
  let html = '';
  let expected = null;
  for (const p of parts) {
    if (p.kind === 'local' && expected === null) {
      expected = { tag: p.text, href: p.href, start: html.length, end: html.length + p.text.length };
    }
    html += p.text;
  }
  const prefix = '<!doctype html><html><head>';
  return { html: prefix + html + '</head></html>', expected, offset: prefix.length };
}

test('Feature: css-intro, Property 3: Active link selection picks the first local stylesheet link', () => {
  fc.assert(
    fc.property(fc.array(part, { maxLength: 8 }), (parts) => {
      const { html, expected, offset } = build(parts);
      const actual = findActiveLink(html);
      if (expected === null) {
        assert.strictEqual(actual, null);
      } else {
        assert.deepStrictEqual(actual, {
          tag: expected.tag,
          href: expected.href,
          start: expected.start + offset,
          end: expected.end + offset,
        });
        assert.strictEqual(html.slice(actual.start, actual.end), expected.tag);
      }
    }),
    { numRuns: 200 },
  );
});
