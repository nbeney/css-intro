// Feature: css-intro, Property 12: Share decode failure falls through without throwing
// **Validates: Requirements 6.5, 9.8**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const zlib = require('node:zlib');
const fc = require('fast-check');
const { decodeShare, resolveInitialContent } = require('../../lib.js');

const toB64url = (buf) =>
  Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deflateToHash = (bytes) => toB64url(zlib.deflateRawSync(Buffer.from(bytes)));

const isShareShape = (v) =>
  v !== null && typeof v === 'object' && typeof v.h === 'string' && typeof v.c === 'string';

// Each generator yields { hash, guaranteed }. `guaranteed` hashes are built to be invalid on purpose.
// Non-guaranteed ones (random garbage) are checked against decodeShare and skipped if they decode.

// 1. Garbage: arbitrary text, or text in the base64url alphabet (possibly with a leading '#').
const garbage = fc
  .record({
    s: fc.oneof(
      fc.string({ maxLength: 40 }),
      fc.string({ unit: 'grapheme', maxLength: 20 }),
      fc.string({
        unit: fc.constantFrom(...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'),
        maxLength: 60,
      }),
      fc.constantFrom('', '#', '##', '!!!', '%%%', 'a', 'abc=', '====', ' '),
    ),
    hashPrefix: fc.boolean(),
  })
  .map(({ s, hashPrefix }) => ({ hash: (hashPrefix ? '#' : '') + s, guaranteed: false }));

// 2. Valid base64url of random bytes, which almost never form a deflate stream of a valid payload.
const randomBytes = fc
  .uint8Array({ minLength: 0, maxLength: 64 })
  .map((u) => ({ hash: toB64url(u), guaranteed: false }));

// 3. Valid deflate whose content is not a {h: string, c: string} JSON object.
const badJsonValue = fc
  .oneof(
    fc.jsonValue(),
    fc.constantFrom(1, 0, -3.5, null, true, 'x', [], ['a', 'b'], {}, { h: 1 }, { h: 'x' }, { c: 'y' },
      { h: 'x', c: 2 }, { h: null, c: 'y' }, { h: ['a'], c: 'b' }),
    fc.record({ h: fc.oneof(fc.string(), fc.integer(), fc.constant(null)), c: fc.oneof(fc.integer(), fc.boolean(), fc.constant(null)) }),
  )
  .filter((v) => !isShareShape(v))
  .map((v) => ({ hash: deflateToHash(new TextEncoder().encode(JSON.stringify(v))), guaranteed: true }));

// 4. Valid deflate of text that is not JSON (prefixed so it can never parse).
const nonJsonText = fc
  .string({ maxLength: 40 })
  .map((s) => ({ hash: deflateToHash(new TextEncoder().encode('<' + s)), guaranteed: true }));

// 5. Valid deflate of bytes that are not valid UTF-8 (0xFF never appears in UTF-8).
const badUtf8 = fc
  .uint8Array({ maxLength: 20 })
  .map((u) => ({ hash: deflateToHash(Uint8Array.from([0xff, ...u])), guaranteed: true }));

const invalidHash = fc.oneof(garbage, randomBytes, badJsonValue, nonJsonText, badUtf8);

const content = fc.record({ h: fc.string(), c: fc.string() });
// Saved state: valid content or null (absent).
const saved = fc.option(content, { nil: null });

test('Feature: css-intro, Property 12: Share decode failure falls through without throwing', async () => {
  await fc.assert(
    fc.asyncProperty(invalidHash, saved, content, async ({ hash, guaranteed }, savedValue, defaults) => {
      const stripped = hash.replace(/^#/, '');
      const rejected = stripped === '' ? true : await decodeShare(stripped).then(() => false, () => true);
      if (guaranteed) {
        assert.ok(rejected, `decodeShare should reject deliberately invalid hash ${JSON.stringify(hash)}`);
      } else {
        fc.pre(rejected);
      }

      let loadCalls = 0;
      const loadSaved = async () => {
        loadCalls++;
        return savedValue;
      };

      // Must resolve (an exception here fails the property).
      const result = await resolveInitialContent({ hash, loadSaved, defaults });

      assert.strictEqual(loadCalls, 1, 'resolver should proceed to loadSaved after a failed decode');
      const expected = savedValue === null ? defaults : savedValue;
      assert.deepStrictEqual(result, { h: expected.h, c: expected.c });
    }),
    { numRuns: 200 },
  );
});
