// Feature: css-intro, Property 4: Injection with an Active_Link replaces exactly that link
// **Validates: Requirements 5.3, 5.7**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { injectCss } = require('../../lib.js');

// ---- generators ----

// Random letter case, e.g. "stylesheet" -> "StyLeSHeet".
const randomCase = (word) =>
  fc
    .array(fc.boolean(), { minLength: word.length, maxLength: word.length })
    .map((flags) => [...word].map((ch, i) => (flags[i] ? ch.toUpperCase() : ch)).join(''));

// Attribute value with a quote style that can hold it.
const attr = (nameArb, value) =>
  fc.tuple(nameArb, fc.constantFrom('"', "'", '')).map(([name, q]) => {
    if (q === '' && (value === '' || /[\s"'=<>`]/.test(value))) q = '"';
    return `${name}=${q}${value}${q}`;
  });

// Build a <link> tag with the given rel and href, shuffled attribute order,
// optional extra attribute, random case and optional self-closing slash.
const linkTag = (rel, href) =>
  fc
    .tuple(
      randomCase('link'),
      attr(randomCase('rel'), rel),
      attr(randomCase('href'), href),
      fc.option(fc.constantFrom('type="text/css"', 'media=all', "id='main'"), { nil: undefined }),
      fc.boolean(),
      fc.boolean()
    )
    .map(([name, relAttr, hrefAttr, extra, swap, selfClose]) => {
      const attrs = swap ? [hrefAttr, relAttr] : [relAttr, hrefAttr];
      if (extra) attrs.splice(1, 0, extra);
      return `<${name} ${attrs.join(' ')}${selfClose ? ' /' : ''}>`;
    });

const pathChars = fc.constantFrom(...'abcxyz019./_-?#=&');
const path = fc.string({ unit: pathChars, maxLength: 20 });

const localHref = path.filter((h) => !/^(?:https?:)?\/\//i.test(h.trim()));
const externalHref = fc
  .tuple(fc.constantFrom('http://', 'https://', '//', 'HTTPS://', 'Http://'), path)
  .map(([p, rest]) => p + rest);

const relStylesheet = randomCase('stylesheet');

const activeLink = fc.tuple(relStylesheet, localHref).chain(([r, h]) => linkTag(r, h));
const externalLink = fc.tuple(relStylesheet, externalHref).chain(([r, h]) => linkTag(r, h));
const nonStylesheetLink = fc
  .tuple(fc.constantFrom('icon', 'preload', 'alternate'), localHref)
  .chain(([r, h]) => linkTag(r, h));

// Filler that never contains a <link tag.
const filler = fc.oneof(
  fc.string({ unit: fc.constantFrom(...'abc \n\t{};:"\'é中'), maxLength: 10 }),
  fc.constantFrom('<p>', '</p>', '<head>', '</head>', '<div class="x">', '<style>p{}</style>', '<!-- c -->')
);

// Content before the Active_Link: filler, external links and non-stylesheet links only.
const before = fc
  .array(fc.oneof(filler, externalLink, nonStylesheetLink), { maxLength: 6 })
  .map((xs) => xs.join(''));

// Content after the Active_Link: anything, including other local stylesheet links.
const after = fc
  .array(fc.oneof(filler, externalLink, nonStylesheetLink, activeLink), { maxLength: 6 })
  .map((xs) => xs.join(''));

const cssArb = fc.oneof(
  fc.string(),
  fc.constantFrom('', 'p { color: red; }', '</style><link rel=stylesheet href=x.css>', '$&$1')
);

// ---- property ----

test('Feature: css-intro, Property 4: Injection with an Active_Link replaces exactly that link', () => {
  fc.assert(
    fc.property(before, activeLink, after, cssArb, (pre, link, post, css) => {
      const html = pre + link + post;
      const out = injectCss(html, css);
      // Exactly the Active_Link is replaced; text before and after (including
      // any other Stylesheet_Links) is byte-for-byte unchanged.
      assert.strictEqual(out, pre + '<style>' + css + '</style>' + post);
    }),
    { numRuns: 200 }
  );
});
