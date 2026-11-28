// Feature: css-intro, Property 17: Example navigation stays within bounds and advances by one
// **Validates: Requirements 8.1, 8.2, 8.4, 8.5, 8.6, 8.7**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { stepIndex, createExamplesController } = require('../../lib.js');

const text = fc.oneof(fc.string({ maxLength: 20 }), fc.string({ unit: 'grapheme', maxLength: 10 }));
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

const dirArb = fc.constantFrom(1, -1);

// Independent model of Property 17, written directly from the design text.
function expectedStep(i, n, dir) {
  if (dir > 0) {
    if (i === -1) return 0;
    return i + 1 <= n - 1 ? i + 1 : n - 1;
  }
  if (i === -1) return n - 1;
  return i - 1 >= 0 ? i - 1 : 0;
}

function makeController(catalog) {
  const state = { html: null, css: null };
  const ctl = createExamplesController({
    catalog,
    setHtml: (v) => { state.html = v; },
    setCss: (v) => { state.css = v; },
    onUpdate: () => {},
  });
  return { ctl, state };
}

test('Feature: css-intro, Property 17: Example navigation stays within bounds and advances by one (stepIndex)', () => {
  const arb = fc
    .integer({ min: 1, max: 50 })
    .chain((n) => fc.tuple(fc.constant(n), fc.integer({ min: -1, max: n - 1 }), dirArb));
  fc.assert(
    fc.property(arb, ([n, i, dir]) => {
      const r = stepIndex(i, n, dir);
      assert.strictEqual(r, expectedStep(i, n, dir));
      assert.ok(r >= 0 && r <= n - 1, `result ${r} out of [0, ${n - 1}]`);
    }),
    { numRuns: 500 },
  );
});

test('Feature: css-intro, Property 17: Example navigation stays within bounds and advances by one (controller sequence)', () => {
  fc.assert(
    fc.property(
      catalogArb,
      fc.option(fc.nat(), { nil: undefined }),
      fc.array(dirArb, { minLength: 1, maxLength: 30 }),
      (catalog, startPick, dirs) => {
        const { ctl, state } = makeController(catalog);
        const n = ctl.list.length;
        assert.ok(n > 0);

        let model = -1;
        if (startPick !== undefined) {
          model = startPick % n;
          assert.strictEqual(ctl.loadExample(ctl.list[model]), true);
        }
        assert.strictEqual(ctl.getIndex(), model);

        for (const dir of dirs) {
          model = expectedStep(model, n, dir);
          assert.strictEqual(ctl.step(dir), true);
          const idx = ctl.getIndex();
          assert.strictEqual(idx, model);
          assert.ok(idx >= 0 && idx <= n - 1);
          assert.strictEqual(state.html, ctl.list[idx].html);
          assert.strictEqual(state.css, ctl.list[idx].css);
        }
      },
    ),
    { numRuns: 200 },
  );
});

test('Feature: css-intro, Property 17: Example navigation stays within bounds and advances by one (clamping at the ends)', () => {
  fc.assert(
    fc.property(catalogArb, fc.integer({ min: 1, max: 10 }), (catalog, reps) => {
      const { ctl, state } = makeController(catalog);
      const n = ctl.list.length;

      // Repeated Alt-Right at N-1 stays at N-1.
      ctl.loadExample(n - 1);
      for (let k = 0; k < reps; k++) {
        ctl.step(1);
        assert.strictEqual(ctl.getIndex(), n - 1);
        assert.strictEqual(state.html, ctl.list[n - 1].html);
        assert.strictEqual(state.css, ctl.list[n - 1].css);
      }

      // Repeated Alt-Left at 0 stays at 0.
      ctl.loadExample(0);
      for (let k = 0; k < reps; k++) {
        ctl.step(-1);
        assert.strictEqual(ctl.getIndex(), 0);
        assert.strictEqual(state.html, ctl.list[0].html);
        assert.strictEqual(state.css, ctl.list[0].css);
      }
    }),
    { numRuns: 200 },
  );
});
