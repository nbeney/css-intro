// Feature: css-intro, Property 18: Editing after loading an example preserves navigation position
// **Validates: Requirements 8.9**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { createExamplesController } = require('../../lib.js');

const text = fc.oneof(fc.string({ maxLength: 30 }), fc.string({ unit: 'grapheme', maxLength: 15 }));

const example = fc.record({ title: text, html: text, css: text });

// Non-empty catalog (1-4 groups, 1-4 examples each), so there is always something to load.
const catalogArb = fc
  .array(fc.array(example, { minLength: 1, maxLength: 4 }), { minLength: 1, maxLength: 4 })
  .map((groups) => {
    const catalog = {};
    groups.forEach((items, g) => { catalog['Group ' + g] = items; });
    return catalog;
  });

// An edit writes new content straight into one editor (or both), bypassing loadExample.
const editArb = fc.record({
  target: fc.constantFrom('html', 'css', 'both'),
  html: text,
  css: text,
});

// Independent copy of the Alt-Left/Alt-Right formula for an already-loaded index i >= 0.
function expectedStep(i, n, dir) {
  return dir > 0 ? Math.min(i + 1, n - 1) : Math.max(i - 1, 0);
}

test('Feature: css-intro, Property 18: Editing after loading an example preserves navigation position', () => {
  fc.assert(
    fc.property(
      catalogArb,
      fc.nat(),
      fc.array(editArb, { maxLength: 20 }),
      fc.constantFrom(1, -1),
      (catalog, pick, edits, dir) => {
        // Fake editors: plain variables.
        let htmlState = '';
        let cssState = '';
        const reads = [];
        // Like the app's updatePreview: reads the editors, never touches navigation.
        const onUpdate = () => { reads.push([htmlState, cssState]); };

        const ctl = createExamplesController({
          catalog,
          setHtml: (v) => { htmlState = v; },
          setCss: (v) => { cssState = v; },
          onUpdate,
        });
        const n = ctl.list.length;
        const start = pick % n;

        assert.strictEqual(ctl.loadExample(ctl.list[start]), true);
        assert.strictEqual(ctl.getIndex(), start);

        for (const e of edits) {
          if (e.target !== 'css') htmlState = e.html;
          if (e.target !== 'html') cssState = e.css;
          onUpdate();
          assert.strictEqual(ctl.getIndex(), start, 'index changed after an edit');
          assert.deepStrictEqual(reads[reads.length - 1], [htmlState, cssState]);
        }

        const target = expectedStep(start, n, dir);
        ctl.step(dir);
        assert.strictEqual(ctl.getIndex(), target);
        assert.strictEqual(htmlState, ctl.list[target].html);
        assert.strictEqual(cssState, ctl.list[target].css);
      },
    ),
    { numRuns: 200 },
  );
});
