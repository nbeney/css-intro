// Feature: css-intro, Property 7: CSS filename sanitization
// **Validates: Requirements 10.7, 10.8, 10.9**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { cssFilename } = require('../../lib.js');

const ALLOWED_RE = /^[A-Za-z0-9.\-_]+$/;

// Independent oracle written with index scanning instead of split/regex.
function expectedFilename(href) {
  let end = href.length;
  for (let i = 0; i < href.length; i++) {
    if (href[i] === '?' || href[i] === '#') { end = i; break; }
  }
  const path = href.slice(0, end);
  let start = 0;
  for (let i = path.length - 1; i >= 0; i--) {
    if (path[i] === '/' || path[i] === '\\') { start = i + 1; break; }
  }
  let base = '';
  for (const ch of path.slice(start)) {
    // Each UTF-16 code unit outside the allowed set becomes one '_'.
    for (let k = 0; k < ch.length; k++) {
      const c = ch[k];
      base += /[A-Za-z0-9.\-_]/.test(c) ? c : '_';
    }
  }
  return { sanitized: base, final: base === '' || base.toLowerCase() === 'index.html' ? 'styles.css' : base };
}

// Name-like fragments, including index.html in random case and unsafe characters.
const randomCase = (s) =>
  fc.array(fc.boolean(), { minLength: s.length, maxLength: s.length })
    .map((flags) => s.split('').map((c, i) => (flags[i] ? c.toUpperCase() : c.toLowerCase())).join(''));

const segment = fc.oneof(
  fc.constantFrom('', 'styles.css', 'a', 'css', '..', '.', 'weird name!.css', 'main-v2_final.css', 'é.css', '😀.css'),
  randomCase('index.html'),
  fc.string({ maxLength: 8 }),
  fc.stringMatching(/^[A-Za-z0-9.\-_ !@$%&*()+=,;:~]{0,10}$/),
);

const href = fc.oneof(
  fc.record({
    prefix: fc.constantFrom('', '/', './', '../', 'C:\\', '\\\\'),
    segs: fc.array(segment, { minLength: 1, maxLength: 4 }),
    seps: fc.array(fc.constantFrom('/', '\\'), { minLength: 4, maxLength: 4 }),
    query: fc.option(fc.string({ maxLength: 8 }).map((s) => '?' + s), { nil: '' }),
    frag: fc.option(fc.string({ maxLength: 8 }).map((s) => '#' + s), { nil: '' }),
  }).map(({ prefix, segs, seps, query, frag }) =>
    prefix + segs.map((s, i) => (i === 0 ? s : seps[i] + s)).join('') + query + frag),
  fc.string({ maxLength: 30 }),
  fc.string({ unit: 'grapheme', maxLength: 30 }),
);

test('Feature: css-intro, Property 7: CSS filename sanitization', () => {
  fc.assert(
    fc.property(href, (h) => {
      const out = cssFilename(h);
      const { sanitized, final } = expectedFilename(h);

      assert.ok(!/[\\/]/.test(out), `contains a slash: ${JSON.stringify(out)}`);
      assert.ok(!/[?#]/.test(out), `contains ? or #: ${JSON.stringify(out)}`);
      assert.ok(ALLOWED_RE.test(out), `disallowed characters: ${JSON.stringify(out)}`);
      if (sanitized === '' || sanitized.toLowerCase() === 'index.html') {
        assert.strictEqual(out, 'styles.css');
      } else {
        assert.strictEqual(out, sanitized);
      }
      assert.strictEqual(out, final);
    }),
    { numRuns: 300 },
  );
});
