// Feature: css-intro, Property 16: Selecting an example loads it exactly and sets navigation position
// **Validates: Requirements 7.7, 8.8**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { createExamplesController } = require('../../lib.js');

const text = fc.oneof(fc.string({ maxLength: 20 }), fc.string({ unit: 'grapheme', maxLength: 10 }));

// fc.record builds a fresh object per value, so every example is a distinct reference
// and list.indexOf(x) is the position of x itself.
const example = fc.record({ title: text, html: text, css: text });

const catalogArb = fc
  .uniqueArray(
    fc.tuple(fc.string({ maxLength: 8 }), fc.array(example, { minLength: 1, maxLength: 4 })),
    { selector: ([name]) => name, minLength: 1, maxLength: 5 },
  )
  .map((pairs) => {
    const catalog = {};
    for (const [name, items] of pairs) catalog[name] = items;
    return catalog;
  });

// Fake editors: record calls into variables that stand in for editor content.
function makeController(catalog) {
  const state = { html: null, css: null, htmlCalls: 0, cssCalls: 0, updates: 0 };
  const ctl = createExamplesController({
    catalog,
    setHtml: (v) => { state.html = v; state.htmlCalls++; },
    setCss: (v) => { state.css = v; state.cssCalls++; },
    onUpdate: () => { state.updates++; },
  });
  return { ctl, state };
}

test('Feature: css-intro, Property 16: Selecting an example loads it exactly and sets navigation position', () => {
  fc.assert(
    fc.property(catalogArb, fc.nat(), (catalog, pick) => {
      const { ctl, state } = makeController(catalog);
      assert.ok(ctl.list.length > 0);
      const i = pick % ctl.list.length;
      const x = ctl.list[i];

      assert.strictEqual(ctl.loadExample(x), true);
      assert.strictEqual(state.html, x.html);
      assert.strictEqual(state.css, x.css);
      assert.strictEqual(state.htmlCalls, 1);
      assert.strictEqual(state.cssCalls, 1);
      assert.strictEqual(state.updates, 1);
      assert.strictEqual(ctl.getIndex(), i);
    }),
    { numRuns: 200 },
  );
});

test('Feature: css-intro, Property 16: Selecting an example loads it exactly and sets navigation position (sequence of loads)', () => {
  fc.assert(
    fc.property(catalogArb, fc.array(fc.nat(), { minLength: 1, maxLength: 10 }), (catalog, picks) => {
      const { ctl, state } = makeController(catalog);
      const n = ctl.list.length;
      let last = -1;
      for (const p of picks) {
        last = p % n;
        assert.strictEqual(ctl.loadExample(ctl.list[last]), true);
      }
      const x = ctl.list[last];
      assert.strictEqual(ctl.getIndex(), last);
      assert.strictEqual(state.html, x.html);
      assert.strictEqual(state.css, x.css);
      assert.strictEqual(state.updates, picks.length);
    }),
    { numRuns: 200 },
  );
});
