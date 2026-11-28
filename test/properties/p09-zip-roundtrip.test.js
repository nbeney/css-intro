// Feature: css-intro, Property 9: ZIP writer round trip
// **Validates: Requirements 10.10, 10.11**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { zipStore } = require('../../lib.js');
const { unzip, crc32 } = require('./../helpers/unzip.js');

// Full Unicode code points (no lone surrogates, which are not valid UTF-8 text).
const unicode = (opts) => fc.string({ unit: 'binary', ...opts });

// Byte sequences that mean something to the ZIP format.
const zipMagic = fc.constantFrom('PK\x03\x04', 'PK\x01\x02', 'PK\x05\x06', 'PK', '\x00', '\r\n');

// Content: empty, arbitrary Unicode, or Unicode interleaved with ZIP signatures.
const content = fc.oneof(
  fc.constant(''),
  unicode({ maxLength: 200 }),
  fc.array(fc.oneof(unicode({ maxLength: 20 }), zipMagic), { maxLength: 10 }).map((xs) => xs.join('')),
);

// Valid entry names: non-empty, no path separators or NUL.
const name = unicode({ minLength: 1, maxLength: 30 }).filter((s) => !/[\/\\\x00]/.test(s));

const entriesArb = fc
  .uniqueArray(name, { minLength: 0, maxLength: 6 })
  .chain((names) =>
    fc.tuple(...names.map(() => content)).map((datas) => names.map((n, i) => ({ name: n, data: datas[i] }))),
  );

test('unzip helper crc32 matches the standard check value', () => {
  assert.strictEqual(crc32(new TextEncoder().encode('123456789')), 0xcbf43926);
  assert.strictEqual(crc32(new Uint8Array(0)), 0);
});

test('Feature: css-intro, Property 9: ZIP writer round trip', async () => {
  const enc = new TextEncoder();
  await fc.assert(
    fc.asyncProperty(entriesArb, async (entries) => {
      const blob = zipStore(entries);
      assert.strictEqual(blob.type, 'application/zip');
      const zip = await unzip(blob);
      assert.strictEqual(zip.entries.length, entries.length);
      zip.entries.forEach((got, i) => {
        const want = entries[i];
        assert.strictEqual(got.name, want.name);
        assert.strictEqual(got.data, want.data);
        assert.deepStrictEqual(got.dataBytes, enc.encode(want.data));
        assert.strictEqual(got.crc, got.computedCrc, `central CRC mismatch for ${JSON.stringify(want.name)}`);
        assert.strictEqual(zip.local[i].crc, crc32(enc.encode(want.data)), 'local header CRC mismatch');
      });
    }),
    { numRuns: 200 },
  );
});
