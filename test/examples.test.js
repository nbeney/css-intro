// Unit tests for the shipped examples catalog (examples.js).
// Requirements: 7.3, 7.5, 7.6
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { findActiveLink } = require('../lib.js');

function loadCatalog() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'examples.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox, { filename: 'examples.js' });
  return sandbox.window.CSSI_EXAMPLES;
}

const GROUPS = ['Basics', 'Colors', 'Text', 'Box model', 'Layout'];
const catalog = loadCatalog();

test('examples.js defines window.CSSI_EXAMPLES as an object', () => {
  assert.equal(typeof catalog, 'object');
  assert.notEqual(catalog, null);
});

test('catalog has exactly the five groups in order', () => {
  assert.deepEqual(Object.keys(catalog), GROUPS);
});

test('each group has 1 to 3 examples and 8 to 10 in total', () => {
  let total = 0;
  for (const group of GROUPS) {
    const list = catalog[group];
    assert.ok(Array.isArray(list), `${group} is not an array`);
    assert.ok(list.length >= 1 && list.length <= 3, `${group} has ${list.length} examples`);
    total += list.length;
  }
  assert.ok(total >= 8 && total <= 10, `catalog has ${total} examples`);
});

test('every example has non-empty title, html and css strings', () => {
  for (const group of GROUPS) {
    catalog[group].forEach((ex, i) => {
      for (const key of ['title', 'html', 'css']) {
        assert.equal(typeof ex[key], 'string', `${group}[${i}].${key} is not a string`);
        assert.ok(ex[key].trim().length > 0, `${group}[${i}].${key} is empty`);
      }
    });
  }
});

test('every example html contains a Local_Stylesheet_Link', () => {
  for (const group of GROUPS) {
    for (const ex of catalog[group]) {
      const link = findActiveLink(ex.html);
      assert.notEqual(link, null, `"${ex.title}" (${group}) has no local stylesheet link`);
      assert.doesNotMatch(link.href, /^(https?:)?\/\//i);
    }
  }
});
