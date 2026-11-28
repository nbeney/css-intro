// Feature: css-intro, Property 10: ZIP structural validity
// **Validates: Requirements 10.11**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { zipStore } = require('../../lib.js');
const { blobToBytes, parseZip, findEocdOffsets, SIG_LOCAL, SIG_CENTRAL, SIG_EOCD } = require('../helpers/unzip.js');

const EOCD_SIZE = 22;
const CENTRAL_SIZE = 46;
const LOCAL_SIZE = 30;

// Full Unicode code points (no lone surrogates).
const unicode = (opts) => fc.string({ unit: 'binary', ...opts });

// Byte sequences that mean something to the ZIP format, including the EOCD signature.
const zipMagic = fc.constantFrom('PK\x03\x04', 'PK\x01\x02', 'PK\x05\x06', 'PK', '\x05\x06', '\x00');

const content = fc.oneof(
  fc.constant(''),
  unicode({ maxLength: 200 }),
  fc.array(fc.oneof(unicode({ maxLength: 20 }), zipMagic), { maxLength: 10 }).map((xs) => xs.join('')),
);

// Names may also carry ZIP signatures; duplicates are allowed since structure must hold regardless.
const name = fc
  .oneof(unicode({ minLength: 1, maxLength: 30 }), fc.array(fc.oneof(unicode({ maxLength: 5 }), zipMagic), { minLength: 1, maxLength: 4 }).map((xs) => xs.join('')))
  .filter((s) => s.length > 0 && !/[\/\\\x00]/.test(s));

const entriesArb = fc.array(fc.record({ name, data: content }), { minLength: 0, maxLength: 6 });

test('Feature: css-intro, Property 10: ZIP structural validity', async () => {
  const enc = new TextEncoder();
  await fc.assert(
    fc.asyncProperty(entriesArb, async (entries) => {
      const bytes = await blobToBytes(zipStore(entries));
      const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      const zip = parseZip(bytes);
      const { eocd, central, local } = zip;

      // The EOCD record sits exactly at the end of the file (no comment).
      assert.strictEqual(eocd.offset, bytes.length - EOCD_SIZE);
      assert.strictEqual(v.getUint32(eocd.offset, true), SIG_EOCD);
      assert.strictEqual(eocd.commentLength, 0);
      assert.strictEqual(eocd.diskNumber, 0);
      assert.strictEqual(eocd.cdDisk, 0);
      assert.strictEqual(eocd.totalEntries, entries.length);
      assert.strictEqual(eocd.entriesOnDisk, entries.length);

      // Byte ranges that hold user-supplied names or data. Signature bytes there are legitimate.
      const userRanges = [];
      for (const l of local) userRanges.push([l.offset + LOCAL_SIZE, l.dataOffset + l.dataBytes.length]);
      for (const r of central) userRanges.push([r.offset + CENTRAL_SIZE, r.offset + CENTRAL_SIZE + r.nameLength]);
      const insideUser = (o) => userRanges.some(([s, e]) => o >= s && o + 4 <= e);

      // Exactly one EOCD record: every other occurrence of the signature is inside user bytes.
      const structural = findEocdOffsets(bytes).filter((o) => !insideUser(o));
      assert.deepStrictEqual(structural, [eocd.offset]);

      // The central directory immediately precedes the EOCD and holds one header per entry.
      assert.strictEqual(eocd.cdOffset + eocd.cdSize, eocd.offset);
      assert.strictEqual(central.length, entries.length);
      let p = eocd.cdOffset;
      central.forEach((r, i) => {
        assert.strictEqual(r.offset, p);
        assert.strictEqual(v.getUint32(r.offset, true), SIG_CENTRAL);
        assert.deepStrictEqual(r.nameBytes, enc.encode(entries[i].name));
        assert.strictEqual(r.extraLength, 0);
        assert.strictEqual(r.commentLength, 0);
        p += CENTRAL_SIZE + r.nameLength;
      });
      assert.strictEqual(p, eocd.offset);

      // Each central record points to a matching local header; local records tile [0, cdOffset).
      let q = 0;
      central.forEach((r, i) => {
        const l = local[i];
        const size = enc.encode(entries[i].data).length;
        assert.strictEqual(r.localHeaderOffset, q);
        assert.strictEqual(v.getUint32(l.offset, true), SIG_LOCAL);
        assert.deepStrictEqual(l.nameBytes, r.nameBytes);
        assert.strictEqual(l.nameLength, r.nameLength);
        assert.strictEqual(l.method, 0);
        assert.strictEqual(r.method, 0);
        assert.strictEqual(l.crc, r.crc);
        assert.strictEqual(r.compressedSize, size);
        assert.strictEqual(r.uncompressedSize, size);
        assert.strictEqual(l.compressedSize, r.compressedSize);
        assert.strictEqual(l.uncompressedSize, r.uncompressedSize);
        assert.strictEqual(l.extraLength, 0);
        q = l.dataOffset + r.compressedSize;
      });
      assert.strictEqual(q, eocd.cdOffset);
    }),
    { numRuns: 200 },
  );
});
