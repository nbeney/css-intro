// Minimal, independent ZIP reader for tests. It shares no code with lib.js.
// It parses the end-of-central-directory (EOCD) record, every central directory
// record, and the local file header each record points to. It throws on any
// structural problem (bad signature, out-of-bounds field, invalid UTF-8).
//
// API:
//   crc32(bytes)            -> unsigned 32-bit CRC-32 of a Uint8Array (bitwise, no table)
//   blobToBytes(blob)       -> Promise<Uint8Array>
//   findEocdOffsets(bytes)  -> every offset where the EOCD signature appears
//   parseZip(bytes)         -> { eocd, central, local, entries }
//     eocd:    { offset, diskNumber, cdDisk, entriesOnDisk, totalEntries, cdSize, cdOffset, commentLength }
//     central: [{ offset, versionMadeBy, versionNeeded, flags, method, time, date, crc,
//                 compressedSize, uncompressedSize, nameLength, extraLength, commentLength,
//                 diskStart, internalAttrs, externalAttrs, localHeaderOffset, nameBytes, name }]
//     local:   [{ offset, versionNeeded, flags, method, time, date, crc, compressedSize,
//                 uncompressedSize, nameLength, extraLength, nameBytes, name, dataOffset, dataBytes }]
//              (local[i] is the header pointed to by central[i])
//     entries: [{ name, data, dataBytes, crc, computedCrc }]
//   unzip(blob)             -> Promise<parseZip result>
'use strict';

const SIG_LOCAL = 0x04034b50;
const SIG_CENTRAL = 0x02014b50;
const SIG_EOCD = 0x06054b50;
const EOCD_SIZE = 22;
const CENTRAL_SIZE = 46;
const LOCAL_SIZE = 30;

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c ^= bytes[i];
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}

async function blobToBytes(blob) {
  return new Uint8Array(await blob.arrayBuffer());
}

const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

function view(bytes) {
  return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}

function need(bytes, offset, length, what) {
  if (offset < 0 || offset + length > bytes.length) {
    throw new Error(`${what} out of bounds: offset ${offset}, length ${length}, file size ${bytes.length}`);
  }
}

function findEocdOffsets(bytes) {
  const v = view(bytes);
  const found = [];
  for (let i = 0; i + 4 <= bytes.length; i++) {
    if (v.getUint32(i, true) === SIG_EOCD) found.push(i);
  }
  return found;
}

// Locate the EOCD by scanning backwards; the record must end exactly at the
// end of the file once its comment length is taken into account.
function locateEocd(bytes) {
  const v = view(bytes);
  for (let i = bytes.length - EOCD_SIZE; i >= 0; i--) {
    if (v.getUint32(i, true) === SIG_EOCD && i + EOCD_SIZE + v.getUint16(i + 20, true) === bytes.length) {
      return i;
    }
  }
  throw new Error('end-of-central-directory record not found');
}

function parseZip(bytes) {
  const v = view(bytes);
  const eo = locateEocd(bytes);
  const eocd = {
    offset: eo,
    diskNumber: v.getUint16(eo + 4, true),
    cdDisk: v.getUint16(eo + 6, true),
    entriesOnDisk: v.getUint16(eo + 8, true),
    totalEntries: v.getUint16(eo + 10, true),
    cdSize: v.getUint32(eo + 12, true),
    cdOffset: v.getUint32(eo + 16, true),
    commentLength: v.getUint16(eo + 20, true),
  };
  need(bytes, eocd.cdOffset, eocd.cdSize, 'central directory');
  if (eocd.cdOffset + eocd.cdSize > eo) throw new Error('central directory overlaps EOCD');

  const central = [];
  let p = eocd.cdOffset;
  for (let i = 0; i < eocd.totalEntries; i++) {
    need(bytes, p, CENTRAL_SIZE, 'central directory record');
    if (v.getUint32(p, true) !== SIG_CENTRAL) throw new Error(`bad central directory signature at ${p}`);
    const r = {
      offset: p,
      versionMadeBy: v.getUint16(p + 4, true),
      versionNeeded: v.getUint16(p + 6, true),
      flags: v.getUint16(p + 8, true),
      method: v.getUint16(p + 10, true),
      time: v.getUint16(p + 12, true),
      date: v.getUint16(p + 14, true),
      crc: v.getUint32(p + 16, true),
      compressedSize: v.getUint32(p + 20, true),
      uncompressedSize: v.getUint32(p + 24, true),
      nameLength: v.getUint16(p + 28, true),
      extraLength: v.getUint16(p + 30, true),
      commentLength: v.getUint16(p + 32, true),
      diskStart: v.getUint16(p + 34, true),
      internalAttrs: v.getUint16(p + 36, true),
      externalAttrs: v.getUint32(p + 38, true),
      localHeaderOffset: v.getUint32(p + 42, true),
    };
    need(bytes, p + CENTRAL_SIZE, r.nameLength + r.extraLength + r.commentLength, 'central directory name/extra/comment');
    r.nameBytes = bytes.slice(p + CENTRAL_SIZE, p + CENTRAL_SIZE + r.nameLength);
    r.name = utf8.decode(r.nameBytes);
    central.push(r);
    p += CENTRAL_SIZE + r.nameLength + r.extraLength + r.commentLength;
  }
  if (p !== eocd.cdOffset + eocd.cdSize) {
    throw new Error(`central directory size mismatch: walked ${p - eocd.cdOffset}, EOCD says ${eocd.cdSize}`);
  }

  const local = central.map((r) => {
    const o = r.localHeaderOffset;
    need(bytes, o, LOCAL_SIZE, 'local file header');
    if (v.getUint32(o, true) !== SIG_LOCAL) throw new Error(`bad local file header signature at ${o}`);
    const l = {
      offset: o,
      versionNeeded: v.getUint16(o + 4, true),
      flags: v.getUint16(o + 6, true),
      method: v.getUint16(o + 8, true),
      time: v.getUint16(o + 10, true),
      date: v.getUint16(o + 12, true),
      crc: v.getUint32(o + 14, true),
      compressedSize: v.getUint32(o + 18, true),
      uncompressedSize: v.getUint32(o + 22, true),
      nameLength: v.getUint16(o + 26, true),
      extraLength: v.getUint16(o + 28, true),
    };
    need(bytes, o + LOCAL_SIZE, l.nameLength + l.extraLength, 'local name/extra');
    l.nameBytes = bytes.slice(o + LOCAL_SIZE, o + LOCAL_SIZE + l.nameLength);
    l.name = utf8.decode(l.nameBytes);
    l.dataOffset = o + LOCAL_SIZE + l.nameLength + l.extraLength;
    if (l.method !== 0) throw new Error(`unsupported compression method ${l.method} for ${l.name}`);
    // Store method: sizes come from the central record (authoritative), data is raw.
    need(bytes, l.dataOffset, r.compressedSize, 'file data');
    l.dataBytes = bytes.slice(l.dataOffset, l.dataOffset + r.compressedSize);
    return l;
  });

  const entries = central.map((r, i) => {
    const dataBytes = local[i].dataBytes;
    return { name: r.name, data: utf8.decode(dataBytes), dataBytes, crc: r.crc, computedCrc: crc32(dataBytes) };
  });

  return { eocd, central, local, entries };
}

async function unzip(blob) {
  return parseZip(await blobToBytes(blob));
}

module.exports = { crc32, blobToBytes, findEocdOffsets, parseZip, unzip, SIG_LOCAL, SIG_CENTRAL, SIG_EOCD };
