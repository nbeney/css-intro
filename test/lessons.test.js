// Unit tests for the shipped lessons catalog (lessons.js).
// Requirements: 7.3, 7.5, 7.6
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { findActiveLink, buildLessonList } = require('../lib.js');

function loadCatalog() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox, { filename: 'lessons.js' });
  return sandbox.window.CSSI_LESSONS;
}

const catalog = loadCatalog();
const groups = Object.keys(catalog || {});
const all = groups.flatMap(g => (catalog[g] || []).map((ex, i) => ({ g, i, ex })));

test('lessons.js defines window.CSSI_LESSONS as an object', () => {
  assert.equal(typeof catalog, 'object');
  assert.notEqual(catalog, null);
  assert.ok(!Array.isArray(catalog));
});

test('every group is a non-empty array with a non-empty name', () => {
  assert.ok(groups.length > 0, 'catalog has no groups');
  for (const g of groups) {
    assert.ok(g.trim().length > 0, 'group name is empty');
    assert.ok(Array.isArray(catalog[g]), `${g} is not an array`);
    assert.ok(catalog[g].length > 0, `${g} is empty`);
  }
});

test('every lesson has a non-empty title, html and guide, and a css string', () => {
  for (const { g, i, ex } of all) {
    for (const key of ['title', 'html', 'guide']) {
      assert.equal(typeof ex[key], 'string', `${g}[${i}].${key} is not a string`);
      assert.ok(ex[key].trim().length > 0, `${g}[${i}].${key} is empty`);
    }
    // css may be empty: the first lessons show pages without a stylesheet.
    assert.equal(typeof ex.css, 'string', `${g}[${i}].css is not a string`);
  }
});

test('lesson titles are unique', () => {
  const titles = all.map(({ ex }) => ex.title);
  const dupes = titles.filter((t, i) => titles.indexOf(t) !== i);
  assert.deepEqual(dupes, []);
});

test('every lesson with CSS has a Local_Stylesheet_Link so its CSS is applied', () => {
  for (const { g, ex } of all) {
    if (ex.css.trim() === '') continue;
    const link = findActiveLink(ex.html);
    assert.notEqual(link, null, `"${ex.title}" (${g}) has CSS but no local stylesheet link`);
    assert.doesNotMatch(link.href, /^(https?:)?\/\//i);
  }
});

test('the controller accepts every shipped lesson', () => {
  assert.equal(buildLessonList(catalog).length, all.length);
});
