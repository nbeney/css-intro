// Feature: css-intro, Property 13: Boot content precedence
// **Validates: Requirements 6.4, 6.5, 6.6**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { encodeShare, decodeShare, resolveInitialContent } = require('../../lib.js');

// Independent deflate-raw + base64url encoder, used to build corrupt hashes that are
// well-formed transport but carry a payload that is not a {h: string, c: string} object.
async function deflateB64url(text) {
  const stream = new Blob([new TextEncoder().encode(text)]).stream()
    .pipeThrough(new CompressionStream('deflate-raw'));
  const bytes = Buffer.from(await new Response(stream).arrayBuffer());
  return bytes.toString('base64url');
}

const content = fc.oneof(
  fc.string(),
  fc.string({ unit: 'grapheme', maxLength: 20 }),
  fc.constant(''),
);
const pair = fc.record({ h: content, c: content });

// ---- Hash states ----
const hashArb = fc.oneof(
  // Absent or empty: there is no hash to decode.
  fc.constantFrom(undefined, '', '#').map((raw) => ({ kind: 'absent', raw })),
  // Valid: produced by encodeShare, with or without a leading '#'.
  fc.record({ value: pair, prefix: fc.boolean() }).map((o) => ({ kind: 'valid', ...o })),
  // Corrupt: characters outside the base64url alphabet (atob rejects).
  fc.string({ unit: fc.constantFrom(...'!@$%^&*()[]{}<>~ é'), minLength: 1, maxLength: 20 })
    .map((s) => ({ kind: 'corrupt', raw: s })),
  // Corrupt: valid base64url of random bytes, which is not valid deflate data in practice.
  fc.uint8Array({ minLength: 1, maxLength: 40 })
    .map((u) => ({ kind: 'corrupt', raw: Buffer.from(u).toString('base64url') })),
  // Corrupt: valid deflate, but the payload is not valid JSON or not a {h,c} pair of strings.
  fc.oneof(
    fc.constantFrom('not json', '{', 'null', '42', '"str"', '[]', '{}'),
    fc.record({ h: fc.oneof(fc.integer(), fc.constant(null), fc.boolean()), c: fc.string() })
      .map((o) => JSON.stringify(o)),
    fc.record({ h: fc.string(), c: fc.oneof(fc.integer(), fc.constant(null), fc.array(fc.string())) })
      .map((o) => JSON.stringify(o)),
    fc.string().map((h) => JSON.stringify({ h })),
  ).map((payload) => ({ kind: 'corrupt', payload })),
);

// ---- Storage states (stubbed loadSaved) ----
const invalidShape = fc.oneof(
  fc.constantFrom(0, 1, '', 'text', true, false, [], {}),
  fc.record({ h: fc.integer(), c: fc.string() }),
  fc.record({ h: fc.string(), c: fc.constant(null) }),
  fc.record({ h: fc.string() }),
  fc.record({ c: fc.string() }),
  fc.array(fc.string(), { maxLength: 2 }),
);

const savedArb = fc.oneof(
  fc.constant({ kind: 'absent', make: () => undefined }),
  fc.record({ v: fc.constantFrom(null, undefined), async: fc.boolean() })
    .map(({ v, async }) => ({ kind: 'absent', make: () => (async ? async () => v : () => v) })),
  fc.record({ value: pair, extra: fc.boolean(), async: fc.boolean() })
    .map(({ value, extra, async }) => {
      const record = extra ? { ...value, other: 1 } : value;
      return { kind: 'valid', value, make: () => (async ? async () => record : () => record) };
    }),
  fc.record({ v: invalidShape, async: fc.boolean() })
    .map(({ v, async }) => ({ kind: 'absent', make: () => (async ? async () => v : () => v) })),
  fc.constant({ kind: 'absent', make: () => () => { throw new Error('sync failure'); } }),
  fc.constant({ kind: 'absent', make: () => () => Promise.reject(new Error('async failure')) }),
);

const defaultsArb = pair;

async function materializeHash(state) {
  if (state.kind === 'absent') return state.raw;
  if (state.kind === 'valid') {
    const encoded = await encodeShare(state.value.h, state.value.c);
    return state.prefix ? '#' + encoded : encoded;
  }
  return state.payload !== undefined ? deflateB64url(state.payload) : state.raw;
}

test('Feature: css-intro, Property 13: Boot content precedence', async () => {
  await fc.assert(
    fc.asyncProperty(hashArb, savedArb, defaultsArb, async (hashState, savedState, defaults) => {
      const hash = await materializeHash(hashState);

      // Make sure corrupt hashes really are rejected by the codec.
      if (hashState.kind === 'corrupt') {
        await assert.rejects(decodeShare(hash));
      }

      const result = await resolveInitialContent({
        hash,
        loadSaved: savedState.make(),
        defaults,
      });

      let expected;
      if (hashState.kind === 'valid') expected = hashState.value;
      else if (savedState.kind === 'valid') expected = savedState.value;
      else expected = defaults;

      assert.deepStrictEqual(result, { h: expected.h, c: expected.c });
    }),
    { numRuns: 200 },
  );
});
