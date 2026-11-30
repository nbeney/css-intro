// Pure logic for css-intro. UMD-style: works in Node (tests) and the browser.
(function () {
  'use strict';

  var lib = {};

  var LINK_TAG_RE = /<link\b[^>]*>/gi;
  var REL_STYLESHEET_RE = /\brel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
  var HREF_RE = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
  var EXTERNAL_HREF_RE = /^(?:https?:)?\/\//i;

  function pick(m) {
    if (!m) return null;
    if (m[1] !== undefined) return m[1];
    if (m[2] !== undefined) return m[2];
    return m[3] !== undefined ? m[3] : '';
  }

  function parseLinkTag(tag) {
    var relVal = pick(REL_STYLESHEET_RE.exec(tag));
    var hrefVal = pick(HREF_RE.exec(tag));
    if (!relVal || relVal.trim().toLowerCase() !== 'stylesheet' || hrefVal == null) return null;
    return { tag: tag, href: hrefVal };
  }

  // Returns the Active_Link { tag, href, start, end } or null.
  function findActiveLink(html) {
    var re = new RegExp(LINK_TAG_RE.source, 'gi'); // fresh state per call
    var m;
    while ((m = re.exec(html))) {
      var parsed = parseLinkTag(m[0]);
      if (parsed && !EXTERNAL_HREF_RE.test(parsed.href.trim())) {
        return { tag: m[0], href: parsed.href, start: m.index, end: m.index + m[0].length };
      }
    }
    return null;
  }

  function cssFilename(href) {
    var base = String(href).split(/[?#]/)[0];
    base = base.split(/[\\/]/).pop() || '';
    base = base.replace(/[^A-Za-z0-9.\-_]/g, '_');
    if (base === '' || base.toLowerCase() === 'index.html') base = 'styles.css';
    return base;
  }

  function injectCss(html, css) {
    var link = findActiveLink(html);
    if (!link) return html;
    return html.slice(0, link.start) + '<style>' + css + '</style>' + html.slice(link.end);
  }

  var EXPORT_CSS_NAME = 'styles.css';

  // index.html always comes first. When there is an Active_Link, its href is rewritten to
  // styles.css and the CSS is exported under that name.
  function buildExportEntries(html, css) {
    var link = findActiveLink(html);
    if (!link) return [{ name: 'index.html', data: html }];
    var newTag = link.tag.replace(HREF_RE, function () { return 'href="' + EXPORT_CSS_NAME + '"'; });
    var out = html.slice(0, link.start) + newTag + html.slice(link.end);
    return [{ name: 'index.html', data: out }, { name: EXPORT_CSS_NAME, data: css }];
  }

  // ---- ZIP writer (Store method only) ----
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  // Returns { time, date } as 16-bit MS-DOS values (local time, 2s resolution, year >= 1980).
  function dosDateTime(d) {
    d = d || new Date();
    var year = Math.min(Math.max(d.getFullYear(), 1980), 2107);
    return {
      time: (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
      date: ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()
    };
  }

  // entries: [{ name, data }] with string name/data. Returns a Blob (application/zip).
  function zipStore(entries) {
    var enc = new TextEncoder();
    var dt = dosDateTime(new Date());
    var parts = [];
    var central = [];
    var offset = 0;
    var centralSize = 0;

    function u16(v, a) { a.push(v & 0xff, (v >>> 8) & 0xff); }
    function u32(v, a) { a.push(v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff); }

    entries.forEach(function (e) {
      var name = enc.encode(String(e.name));
      var data = enc.encode(String(e.data));
      var crc = crc32(data);
      var h = [];
      u32(0x04034b50, h); u16(20, h); u16(0x0800, h); u16(0, h);
      u16(dt.time, h); u16(dt.date, h);
      u32(crc, h); u32(data.length, h); u32(data.length, h);
      u16(name.length, h); u16(0, h);
      parts.push(new Uint8Array(h), name, data);

      var c = [];
      u32(0x02014b50, c); u16(20, c); u16(20, c); u16(0x0800, c); u16(0, c);
      u16(dt.time, c); u16(dt.date, c);
      u32(crc, c); u32(data.length, c); u32(data.length, c);
      u16(name.length, c); u16(0, c); u16(0, c); u16(0, c); u16(0, c);
      u32(0, c); u32(offset, c);
      var cb = new Uint8Array(c);
      central.push(cb, name);
      centralSize += cb.length + name.length;

      offset += h.length + name.length + data.length;
    });

    var end = [];
    u32(0x06054b50, end); u16(0, end); u16(0, end);
    u16(entries.length, end); u16(entries.length, end);
    u32(centralSize, end); u32(offset, end); u16(0, end);

    return new Blob(parts.concat(central, [new Uint8Array(end)]), { type: 'application/zip' });
  }

  // ---- Share codec: JSON {h, c} -> deflate-raw -> base64url ----
  function pipe(data, stream) {
    return new Response(new Blob([data]).stream().pipeThrough(stream))
      .arrayBuffer()
      .then(function (buf) { return new Uint8Array(buf); });
  }

  function b64url(u) {
    var s = '';
    for (var i = 0; i < u.length; i += 0x8000) {
      s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    }
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  // Throws on characters outside the base64url alphabet (atob rejects them).
  function unb64url(s) {
    var bin = atob(String(s).replace(/-/g, '+').replace(/_/g, '/'));
    var u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }

  async function encodeShare(h, c) {
    var json = JSON.stringify({ h: h, c: c });
    var u = await pipe(new TextEncoder().encode(json), new CompressionStream('deflate-raw'));
    return b64url(u);
  }

  // Rejects on bad base64url, bad deflate data, bad JSON, or a payload without string h/c.
  async function decodeShare(hash) {
    var u = await pipe(unb64url(hash), new DecompressionStream('deflate-raw'));
    var obj = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(u));
    if (!obj || typeof obj.h !== 'string' || typeof obj.c !== 'string') {
      throw new Error('invalid share payload');
    }
    return { h: obj.h, c: obj.c };
  }

  // ---- Boot resolver: hash -> saved -> defaults. Never rejects. ----
  function isContent(x) {
    return !!x && typeof x.h === 'string' && typeof x.c === 'string';
  }

  async function resolveInitialContent(opts) {
    opts = opts || {};
    var hash = typeof opts.hash === 'string' ? opts.hash.replace(/^#/, '') : '';
    if (hash) {
      try { return await decodeShare(hash); } catch (e) { /* fall through */ }
    }
    if (typeof opts.loadSaved === 'function') {
      try {
        var saved = await opts.loadSaved();
        if (isContent(saved)) return { h: saved.h, c: saved.c };
      } catch (e) { /* fall through */ }
    }
    var d = opts.defaults || {};
    return {
      h: typeof d.h === 'string' ? d.h : '',
      c: typeof d.c === 'string' ? d.c : ''
    };
  }

  // ---- Examples: flattened list, Alt-Left/Alt-Right stepping, controller ----
  function isExample(x) {
    return !!x && typeof x === 'object' &&
      typeof x.title === 'string' && typeof x.html === 'string' && typeof x.css === 'string';
  }

  // Groups in definition order, examples in definition order. A group is kept only
  // if it is a non-empty array whose items are all valid examples. Never throws.
  function buildExampleList(catalog) {
    var out = [];
    if (!catalog || typeof catalog !== 'object') return out;
    try {
      Object.keys(catalog).forEach(function (group) {
        var items = catalog[group];
        if (!Array.isArray(items) || !items.length || !items.every(isExample)) return;
        items.forEach(function (x) { out.push(x); });
      });
    } catch (e) {
      return [];
    }
    return out;
  }

  // i: current index (-1 = none loaded), n: list length, dir: > 0 right, < 0 left.
  function stepIndex(i, n, dir) {
    if (!(n > 0)) return -1;
    if (dir > 0) return i < 0 ? 0 : Math.min(i + 1, n - 1);
    if (dir < 0) return i < 0 ? n - 1 : Math.max(i - 1, 0);
    return i;
  }

  // Only loadExample changes the index; editor edits never touch it.
  function createExamplesController(opts) {
    opts = opts || {};
    var list = buildExampleList(opts.catalog);
    var index = -1;

    // Example strings may be written with the content on its own lines (a newline right
    // after the opening backtick and before the closing one); trim those edge newlines.
    function trimEOL(s) { return typeof s === 'string' ? s.replace(/^\r?\n/, '').replace(/\r?\n[ \t]*$/, '') : ''; }

    function loadExample(x) {
      var i = typeof x === 'number' ? x : list.indexOf(x);
      if (!(i >= 0 && i < list.length) || i !== Math.floor(i)) return false;
      var ex = list[i];
      index = i;
      if (typeof opts.setGuide === 'function') opts.setGuide(trimEOL(ex.guide));
      if (typeof opts.setHtml === 'function') opts.setHtml(trimEOL(ex.html));
      if (typeof opts.setCss === 'function') opts.setCss(trimEOL(ex.css));
      if (typeof opts.onUpdate === 'function') opts.onUpdate();
      if (typeof opts.onLoad === 'function') opts.onLoad();
      return true;
    }

    function step(dir) {
      if (!list.length) return false;
      return loadExample(stepIndex(index, list.length, dir));
    }

    return {
      list: list,
      getIndex: function () { return index; },
      loadExample: loadExample,
      step: step
    };
  }

  lib.isExample = isExample;
  lib.buildExampleList = buildExampleList;
  lib.stepIndex = stepIndex;
  lib.createExamplesController = createExamplesController;

  lib.pipe = pipe;
  lib.b64url = b64url;
  lib.unb64url = unb64url;
  lib.encodeShare = encodeShare;
  lib.decodeShare = decodeShare;
  lib.resolveInitialContent = resolveInitialContent;

  lib.crc32 = crc32;
  lib.dosDateTime = dosDateTime;
  lib.zipStore = zipStore;

  lib.LINK_TAG_RE = LINK_TAG_RE;
  lib.REL_STYLESHEET_RE = REL_STYLESHEET_RE;
  lib.HREF_RE = HREF_RE;
  lib.EXTERNAL_HREF_RE = EXTERNAL_HREF_RE;
  lib.parseLinkTag = parseLinkTag;
  lib.findActiveLink = findActiveLink;
  lib.cssFilename = cssFilename;
  lib.injectCss = injectCss;
  lib.buildExportEntries = buildExportEntries;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = lib;
  } else {
    globalThis.CSSI_LIB = lib;
  }
})();
