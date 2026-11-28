// Feature: css-intro, Property 1: Stylesheet link detection is quoting/order/case independent
// **Validates: Requirements 5.5**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { findActiveLink } = require('../../lib.js');

// Randomise the letter case of a word.
const randomCase = (word) =>
  fc
    .array(fc.boolean(), { minLength: word.length, maxLength: word.length })
    .map((flags) => [...word].map((ch, i) => (flags[i] ? ch.toUpperCase() : ch.toLowerCase())).join(''));

const ws = fc.constantFrom(' ', '  ', '\t', '\n', ' \n ');
const optWs = fc.constantFrom('', ' ', '\t');
const quote = fc.constantFrom('"', "'", '');

// Local href: path segments of safe characters, first segment non-empty, so it
// never starts with "//" or a scheme. Valid in every quote style.
const segment = fc.stringMatching(/^[A-Za-z0-9._-]{1,8}$/);
const localHref = fc
  .array(segment, { minLength: 1, maxLength: 3 })
  .chain((segs) => fc.constantFrom('', '?v=1', '#top').map((tail) => segs.join('/') + tail));

// Unquoted values cannot contain "=", so the query-string tail is quoted-only.
const hrefFor = (q) => (q === '' ? localHref.filter((h) => !h.includes('=')) : localHref);

// Build one attribute "name=value" with random case, quoting and spacing around "=".
const attr = (nameArb, valueArb) =>
  fc.record({ name: nameArb, q: quote, pre: optWs, post: optWs }).chain(({ name, q, pre, post }) =>
    valueArb(q).map((value) => ({ text: `${name}${pre}=${post}${q}${value}${q}`, value, quoted: q !== '' })),
  );

const relAttr = attr(randomCase('rel'), () => randomCase('stylesheet'));
const hrefAttr = attr(randomCase('href'), hrefFor);
const extraAttr = fc.constantFrom('type="text/css"', "media='all'", 'id=main', 'crossorigin');

const linkCase = fc
  .record({
    tagName: randomCase('link'),
    rel: relAttr,
    href: hrefAttr,
    extras: fc.array(extraAttr, { maxLength: 2 }),
    seps: fc.array(ws, { minLength: 4, maxLength: 4 }),
    closeKind: fc.constantFrom('>', ' />', '/>'),
    prefix: fc.string({ maxLength: 20 }).map((s) => s.replace(/</g, '')),
    suffix: fc.string({ maxLength: 20 }),
  })
  .chain((c) =>
    fc.shuffledSubarray([c.rel, c.href, ...c.extras.map((t) => ({ text: t, quoted: false }))], {
      minLength: 2 + c.extras.length,
      maxLength: 2 + c.extras.length,
    }).map((attrs) => ({ ...c, attrs })),
  )
  .map((c) => {
    const parts = c.attrs.map((a, i) => (c.seps[i] || ' ') + a.text);
    const last = c.attrs[c.attrs.length - 1];
    // "/>" right after an unquoted value would become part of that value in HTML,
    // so only use the no-space form when the last attribute is quoted.
    const close = c.closeKind === '/>' && !last.quoted ? ' />' : c.closeKind;
    const tag = `<${c.tagName}${parts.join('')}${close}`;
    return { tag, href: c.href.value, html: c.prefix + tag + c.suffix, start: c.prefix.length };
  });

test('Feature: css-intro, Property 1: Stylesheet link detection is quoting/order/case independent', () => {
  fc.assert(
    fc.property(linkCase, ({ tag, href, html, start }) => {
      const link = findActiveLink(html);
      assert.ok(link, `not detected: ${tag}`);
      assert.strictEqual(link.tag, tag);
      assert.strictEqual(link.href, href);
      assert.strictEqual(link.start, start);
      assert.strictEqual(link.end, start + tag.length);
    }),
    { numRuns: 200 },
  );
});
