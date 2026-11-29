// Feature: css-intro, Property 2: Local vs. external link classification
// **Validates: Requirements 5.6**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { findActiveLink } = require('../../lib.js');

// Independent oracle: external iff the trimmed href starts with http://, https:// or //,
// case-insensitively.
function isExternal(href) {
  const t = href.trim().toLowerCase();
  return t.startsWith('http://') || t.startsWith('https://') || t.startsWith('//');
}

// Characters that cannot appear inside a double-quoted attribute value of a <link> tag
// as scanned by the app: the closing quote and '>' (which ends the tag).
const safeChar = fc
  .oneof(
    fc.string({ unit: 'binary', minLength: 1, maxLength: 1 }),
    fc.constantFrom(' ', '/', ':', '.', 'h', 'H', 't', 'T', 'p', 'P', 's', 'S')
  )
  .filter((c) => c !== '"' && c !== '>');
const safeString = fc.string({ unit: safeChar, maxLength: 30 });

// Prefixes near the external/local boundary, in random letter case.
const prefix = fc.mixedCase(
  fc.constantFrom(
    'http://', 'https://', '//', 'http:/', 'https:/', 'http:', 'https:', 'http//',
    'httpss://', 'ftp://', 'file://', '/', './', '../', 'css/', 'styles.css', ''
  )
);
const whitespace = fc.string({ unit: fc.constantFrom(' ', '\t', '\n', '\r'), maxLength: 3 });

const href = fc.oneof(
  fc.tuple(whitespace, prefix, safeString, whitespace).map((p) => p.join('')),
  safeString
);

test('Feature: css-intro, Property 2: Local vs. external link classification', () => {
  fc.assert(
    fc.property(href, (h) => {
      const html = `<link rel="stylesheet" href="${h}">`;
      const link = findActiveLink(html);
      if (isExternal(h)) {
        assert.strictEqual(link, null, `external href selected as Active_Link: ${JSON.stringify(h)}`);
      } else {
        assert.notStrictEqual(link, null, `local href not selected: ${JSON.stringify(h)}`);
        assert.strictEqual(link.href, h);
      }
    }),
    { numRuns: 200 }
  );
});
