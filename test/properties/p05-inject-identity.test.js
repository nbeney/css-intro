// Feature: css-intro, Property 5: Injection without an Active_Link is the identity function
// **Validates: Requirements 5.4, 5.6**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { injectCss, findActiveLink } = require('../../lib.js');

const RUNS = { numRuns: 200 };

// Plain text that cannot form or break a tag.
const text = fc.string({ maxLength: 20 }).map((s) => s.replace(/[<>]/g, ''));

const randomCase = (s) =>
  fc.array(fc.boolean(), { minLength: s.length, maxLength: s.length }).map((bs) =>
    s.split('').map((ch, i) => (bs[i] ? ch.toUpperCase() : ch.toLowerCase())).join('')
  );

const pathSeg = fc.string({ unit: fc.constantFrom(...'abcxyz0129./-_'), minLength: 1, maxLength: 12 });

// External href: http://, https:// or // in any case, with a path.
const externalHref = fc
  .tuple(fc.constantFrom('http://', 'https://', '//').chain(randomCase), pathSeg)
  .map(([p, rest]) => p + rest);

// Render an attribute with a quote style; unquoted only for whitespace-free values.
const attr = (name, value) =>
  fc
    .tuple(randomCase(name), fc.constantFrom('"', "'", ''), fc.constantFrom('', ' '))
    .map(([n, q, pad]) => {
      if (q === '') return `${n}=${value}`;
      return `${n}=${q}${pad}${value}${pad}${q}`;
    });

const closing = fc.constantFrom('>', '/>', ' />');

// Stylesheet link whose href is external.
const externalStylesheetLink = fc
  .tuple(randomCase('link'), randomCase('stylesheet'), externalHref, fc.boolean(), closing)
  .chain(([tagName, relVal, href, relFirst, close]) =>
    fc.tuple(attr('rel', relVal), attr('href', href)).map(([r, h]) => {
      const attrs = relFirst ? `${r} ${h}` : `${h} ${r}`;
      return `<${tagName} ${attrs}${close}`;
    })
  );

// Link tags that are not Stylesheet_Links (other rel, or no href).
const nonStylesheetLink = fc.oneof(
  fc
    .tuple(fc.constantFrom('icon', 'preload', 'alternate', 'stylesheets'), pathSeg)
    .chain(([rel, href]) =>
      fc.tuple(attr('rel', rel), attr('href', href)).map(([r, h]) => `<link ${r} ${h}>`)
    ),
  attr('rel', 'stylesheet').map((r) => `<link ${r}>`)
);

const otherTag = fc.constantFrom('<p>', '</p>', '<div class="a">', '<style>p{}</style>', '<br/>', '<a href="x.css">');

const fragment = fc.oneof(text, externalStylesheetLink, nonStylesheetLink, otherTag);

// HTML built only from fragments that cannot contain an Active_Link.
const htmlWithoutActiveLink = fc.array(fragment, { maxLength: 8 }).map((parts) => parts.join(''));

const css = fc.string({ maxLength: 50 });

test('Feature: css-intro, Property 5: Injection without an Active_Link is the identity function', () => {
  fc.assert(
    fc.property(htmlWithoutActiveLink, css, (html, c) => {
      assert.strictEqual(injectCss(html, c), html);
    }),
    RUNS
  );
});

test('Feature: css-intro, Property 5: identity also holds for arbitrary strings with no Active_Link', () => {
  fc.assert(
    fc.property(
      fc.string({ maxLength: 80 }).filter((h) => findActiveLink(h) === null),
      css,
      (html, c) => {
        assert.strictEqual(injectCss(html, c), html);
      }
    ),
    RUNS
  );
});
