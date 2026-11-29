// Feature: css-intro, Property 6: Preview and export share the same CSS content and placement
// **Validates: Requirements 5.8, 10.3, 10.4, 10.5**
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fc = require('fast-check');
const { findActiveLink, cssFilename, injectCss, buildExportEntries } = require('../../lib.js');

// Filler text between tags. '<' is excluded so filler never forms an extra <link> tag.
// A single code point, mixing ASCII (frequent) and any Unicode.
const anyChar = fc.oneof(
  fc.string({ unit: 'grapheme-ascii', minLength: 1, maxLength: 1 }),
  fc.string({ unit: 'binary', minLength: 1, maxLength: 1 })
);
const filler = fc.string({ unit: anyChar.filter((c) => c !== '<'), maxLength: 20 });

// Attribute value characters that are safe inside double quotes in a tag.
const valueChar = anyChar.filter((c) => c !== '"' && c !== '>');
const localHref = fc.oneof(
  fc.constantFrom('styles.css', 'css/main.css', 'a/b/index.html?x=1', 'weird name!.css', '', './x.css#f'),
  fc.string({ unit: valueChar, maxLength: 15 }).filter((s) => !/^\s*(?:https?:)?\/\//i.test(s))
);
const externalHref = fc
  .tuple(fc.mixedCase(fc.constantFrom('http://', 'https://', '//')), fc.string({ unit: valueChar, maxLength: 10 }))
  .map(([p, s]) => p + s);

// Link-like tags: local stylesheet, external stylesheet, non-stylesheet link, or other tags.
const tag = fc.oneof(
  localHref.map((h) => `<link rel="stylesheet" href="${h}">`),
  localHref.map((h) => `<LINK HREF='${h.replace(/'/g, '')}' REL=StyleSheet />`),
  externalHref.map((h) => `<link rel="stylesheet" href="${h}">`),
  localHref.map((h) => `<link rel="icon" href="${h}">`),
  fc.constantFrom('<p>', '</p>', '<style>p{}</style>', '<head>', '</head>')
);

const html = fc
  .array(fc.tuple(filler, tag), { maxLength: 5 })
  .chain((parts) => filler.map((tail) => parts.map(([f, t]) => f + t).join('') + tail));

// CSS can be any string, including ones containing '<style>' or '</style>'.
const css = fc.oneof(fc.string({ maxLength: 40 }), fc.string({ unit: 'grapheme', maxLength: 20 }),
  fc.constantFrom('', 'p { color: red; }', '</style><b>x</b>'));

test('Feature: css-intro, Property 6: Preview and export share the same CSS content and placement', () => {
  fc.assert(
    fc.property(html, css, (h, c) => {
      const preview = injectCss(h, c);
      const entries = buildExportEntries(h, c);
      const link = findActiveLink(h);

      // index.html is always present.
      assert.strictEqual(entries[0].name, 'index.html');

      if (link === null) {
        // No Active_Link: export has only index.html and the preview ignores the CSS.
        assert.strictEqual(entries.length, 1);
        assert.strictEqual(entries[0].data, h);
        assert.strictEqual(preview, h);
        return;
      }

      // Active_Link: exactly one CSS entry, named from the link href, holding the CSS verbatim.
      assert.strictEqual(entries.length, 2);
      const cssEntry = entries[1];
      assert.strictEqual(cssEntry.name, 'styles.css');
      assert.strictEqual(cssEntry.data, c);

      // The preview's <style> sits exactly where the link was and holds the exported CSS content.
      const styleBlock = '<style>' + cssEntry.data + '</style>';
      assert.strictEqual(preview.slice(link.start, link.start + styleBlock.length), styleBlock);

      // Simulate opening the exported files: replace the link in exported index.html with the
      // exported CSS file's content. The result must equal the preview.
      const exported = entries[0].data;
      const exLink = findActiveLink(exported);
      assert.strictEqual(exLink.href, 'styles.css');
      const opened = exported.slice(0, exLink.start) + styleBlock + exported.slice(exLink.end);
      assert.strictEqual(opened, preview);
    }),
    { numRuns: 200 }
  );
});
