// Feature: css-intro, Property 14: Examples menu reflects the catalog structure
// **Validates: Requirements 7.4**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { buildExampleList } = require('../../lib.js');

const text = fc.oneof(fc.string({ maxLength: 20 }), fc.string({ unit: 'grapheme', maxLength: 10 }));

const example = fc.record({ title: text, html: text, css: text });

// Group names include integer-like strings ("1", "02") so that JavaScript's own key
// ordering is exercised. The expected order is computed with Object.keys below.
const groupName = fc.oneof(
  fc.constantFrom('Basics', 'Colors', 'Text', 'Box model', 'Layout', '1', '2', '10', '02', ''),
  fc.string({ maxLength: 8 }),
);

const catalogArb = fc
  .uniqueArray(fc.tuple(groupName, fc.array(example, { minLength: 1, maxLength: 4 })), {
    selector: ([name]) => name,
    maxLength: 6,
  })
  .map((pairs) => {
    const catalog = {};
    for (const [name, items] of pairs) catalog[name] = items;
    return catalog;
  });

test('Feature: css-intro, Property 14: Examples menu reflects the catalog structure', () => {
  fc.assert(
    fc.property(catalogArb, (catalog) => {
      const list = buildExampleList(catalog);

      // Independent flatten in the object's own key order (groups, then items).
      const expected = [];
      for (const name of Object.keys(catalog)) {
        for (const x of catalog[name]) expected.push(x);
      }

      const total = Object.keys(catalog).reduce((n, k) => n + catalog[k].length, 0);
      assert.strictEqual(list.length, total);
      assert.strictEqual(list.length, expected.length);
      // Same objects by identity, same order: no additions, omissions or reordering.
      for (let i = 0; i < expected.length; i++) {
        assert.strictEqual(list[i], expected[i], `mismatch at index ${i}`);
      }
    }),
    { numRuns: 200 },
  );
});
