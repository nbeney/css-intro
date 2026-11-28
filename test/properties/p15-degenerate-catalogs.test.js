// Feature: css-intro, Property 15: Degenerate catalogs never crash menu construction
// **Validates: Requirements 7.8**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { buildExampleList, createExamplesController } = require('../../lib.js');

const FIELDS = ['title', 'html', 'css'];

const primitive = fc.oneof(
  fc.integer(),
  fc.double(),
  fc.string(),
  fc.boolean(),
);

const validExample = fc.record({ title: fc.string(), html: fc.string(), css: fc.string() });

const nonString = fc.oneof(
  fc.integer(),
  fc.boolean(),
  fc.constant(null),
  fc.constant(undefined),
  fc.array(fc.string(), { maxLength: 3 }),
  fc.record({ v: fc.string() }),
);

// An example that fails validation: missing field, non-string field, null or a primitive.
const invalidExample = fc.oneof(
  fc.tuple(validExample, fc.constantFrom(...FIELDS)).map(([x, f]) => {
    const copy = { ...x };
    delete copy[f];
    return copy;
  }),
  fc.tuple(validExample, fc.constantFrom(...FIELDS), nonString)
    .map(([x, f, v]) => ({ ...x, [f]: v })),
  fc.constant(null),
  primitive,
);

// Arrays with at least one invalid example somewhere among valid ones.
const invalidGroupArray = fc
  .tuple(
    fc.array(validExample, { maxLength: 3 }),
    invalidExample,
    fc.array(fc.oneof(validExample, invalidExample), { maxLength: 3 }),
  )
  .map(([before, bad, after]) => [...before, bad, ...after]);

// A group value that must be skipped: a non-array, an empty array, or an invalid array.
const degenerateGroup = fc.oneof(
  fc.constant(undefined),
  fc.constant(null),
  primitive,
  validExample, // a single object, not an array
  fc.record({ a: fc.string() }),
  fc.constant([]),
  invalidGroupArray,
);

const degenerateCatalog = fc.oneof(
  fc.constant(undefined),
  fc.constant(null),
  primitive,
  fc.constant({}),
  fc.array(degenerateGroup, { maxLength: 5 }),
  fc.dictionary(fc.string(), degenerateGroup, { maxKeys: 6 }),
);

test('Property 15: Degenerate catalogs never crash menu construction', () => {
  fc.assert(
    fc.property(degenerateCatalog, (catalog) => {
      let list;
      assert.doesNotThrow(() => { list = buildExampleList(catalog); });
      assert.deepStrictEqual(list, []);

      const calls = [];
      const ctrl = createExamplesController({
        catalog,
        setHtml: (v) => calls.push(['setHtml', v]),
        setCss: (v) => calls.push(['setCss', v]),
        onUpdate: () => calls.push(['onUpdate']),
      });
      assert.deepStrictEqual(ctrl.list, []);
      assert.strictEqual(ctrl.getIndex(), -1);
      ctrl.step(1);
      assert.strictEqual(ctrl.getIndex(), -1);
      ctrl.step(-1);
      assert.strictEqual(ctrl.getIndex(), -1);
      assert.deepStrictEqual(calls, []);
    }),
    { numRuns: 200 },
  );
});
