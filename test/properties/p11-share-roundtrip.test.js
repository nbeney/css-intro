// Feature: css-intro, Property 11: Share encode/decode round trip
// **Validates: Requirements 9.2, 9.7, 9.8**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { encodeShare, decodeShare } = require('../../lib.js');

const B64URL_RE = /^[A-Za-z0-9_-]*$/;

// Small strings: empty, ASCII, grapheme clusters (emoji, combining marks) and full Unicode code points.
const small = fc.oneof(
  fc.constant(''),
  fc.string({ maxLength: 200 }),
  fc.string({ unit: 'grapheme', maxLength: 100 }),
  fc.string({ unit: 'binary', maxLength: 200 }),
);

// Non-Latin snippets repeated into tens-of-kilobytes strings.
const nonLatin = fc.constantFrom('日本語', 'Ελληνικά', 'Русский', 'العربية', '😀🎨', 'e\u0301', '中文');
const large = fc
  .tuple(fc.oneof(nonLatin, fc.string({ unit: 'binary', minLength: 1, maxLength: 50 })), fc.integer({ min: 10000, max: 40000 }))
  .map(([s, len]) => s.repeat(Math.ceil(len / s.length)));

async function assertRoundTrip(h, c) {
  const hash = await encodeShare(h, c);
  assert.strictEqual(typeof hash, 'string');
  assert.match(hash, B64URL_RE);
  const out = await decodeShare(hash);
  assert.deepStrictEqual(out, { h, c });
}

test('Feature: css-intro, Property 11: Share encode/decode round trip', async () => {
  await fc.assert(
    fc.asyncProperty(small, small, (h, c) => assertRoundTrip(h, c)),
    { numRuns: 200 },
  );
});

test('Feature: css-intro, Property 11: Share encode/decode round trip (tens of kilobytes)', async () => {
  await fc.assert(
    fc.asyncProperty(fc.oneof(large, small), large, (h, c) => assertRoundTrip(h, c)),
    { numRuns: 15 },
  );
});

test('share round trip: empty and fixed non-Latin examples', async () => {
  await assertRoundTrip('', '');
  await assertRoundTrip('<p>héllo 日本 😀</p>', 'p::before { content: "→ ✓"; }');
  await assertRoundTrip('x'.repeat(50000), 'ü'.repeat(30000));
});
