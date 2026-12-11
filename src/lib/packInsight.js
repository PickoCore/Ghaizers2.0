// Ghaizers Bedrock — analisis memori tekstur & "Pack Doctor".
// Semua fungsi murni (tanpa DOM) supaya bisa diuji di Node.
import { findPackRoots, minifyJsonText } from "./bedrock.js";

/* ---------------- Ukuran tekstur ---------------- */

const toU8 = (b) => (b instanceof Uint8Array ? b : new Uint8Array(b));

// Membaca lebar/tinggi dari header PNG, TGA, atau JPEG. Mengembalikan null bila tidak terbaca.
export function readTextureSize(buf, lowerName = "") {
  const u = toU8(buf);
  if (lowerName.endsWith(".png")) {
    if (u.length < 24 || u[0] !== 0x89 || u[1] !== 0x50 || u[2] !== 0x4e || u[3] !== 0x47) return null;
    const dv = new DataView(u.buffer, u.byteOffset, u.byteLength);
    const w = dv.getUint32(16), h = dv.getUint32(20);
    return w > 0 && h > 0 ? { w, h } : null;
  }
  if (lowerName.endsWith(".tga")) {
    if (u.length < 18) return null;
    const type = u[2];
    if (![2, 3, 10, 11].includes(type)) return null; // hanya true-color / grayscale (mentah atau RLE)
    const w = u[12] | (u[13] << 8), h = u[14] | (u[15] << 8);
    const depth = u[16];
    if (![8, 16, 24, 32].includes(depth)) return null;
    return w > 0 && h > 0 ? { w, h } : null;
  }
  if (lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")) {
    if (u.length < 4 || u[0] !== 0xff || u[1] !== 0xd8) return null;
    let i = 2;
    while (i + 9 < u.length) {
      if (u[i] !== 0xff) { i++; continue; }
      const m = u[i + 1];
      if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
      const len = (u[i + 2] << 8) | u[i + 3];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        const h = (u[i + 5] << 8) | u[i + 6], w = (u[i + 7] << 8) | u[i + 8];
        return w > 0 && h > 0 ? { w, h } : null;
      }
      i += 2 + len;
    }
    return null;
  }
  return null;
}

export const isTextureFile = (lower) => /\.(png|tga|jpe?g)$/.test(lower);

/* ---------------- Memori tekstur ---------------- */

const MIB = 1048576;
// Rumus Microsoft (MCTools): jumlah piksel x 4 byte (RGBA tanpa kompresi).
export const texelsToMB = (texels) => (texels * 4) / MIB;

export function folderKeyOf(lowerName) {
  let m = lowerName.match(/(?:^|\/)textures\/([^/]+)\//);
  if (m) return m[1];
  if (/(?:^|\/)textures\/[^/]+$/.test(lowerName)) return "(textures root)";
  if (/(?:^|\/)font\//.test(lowerName)) return "font";
  return "lainnya";
}

export function summarizeMemory(textures) {
  let texels = 0;
  const folders = new Map();
  for (const t of textures) {
    const tx = t.w * t.h;
    texels += tx;
    const k = folderKeyOf(t.name.toLowerCase());
    const f = folders.get(k) || { folder: k, texels: 0, count: 0 };
    f.texels += tx; f.count++;
    folders.set(k, f);
  }
  const byFolder = [...folders.values()]
    .map((f) => ({ folder: f.folder, count: f.count, mb: texelsToMB(f.texels) }))
    .sort((a, b) => b.mb - a.mb);
  const top = [...textures]
    .sort((a, b) => b.w * b.h - a.w * a.h)
    .slice(0, 10)
    .map((t) => ({ name: t.name, w: t.w, h: t.h, mb: texelsToMB(t.w * t.h) }));
  return { count: textures.length, totalMB: texelsToMB(texels), byFolder, top };
}

// Acuan batas tekstur Microsoft untuk resource pack: tier 1 = 300 MB, tier 2 = 450 MB.
export function budgetStatus(totalMB) {
  if (totalMB <= 300) return { level: "ok", text: "Di bawah batas tier 1 (300 MB)." };
  if (totalMB <= 450) return { level: "warn", text: "Melewati tier 1 (300 MB), masih di bawah tier 2 (450 MB)." };
  return { level: "err", text: "Melewati batas tier 2 (450 MB). Sulit berjalan lancar di perangkat menengah ke bawah." };
}

/* ---------------- Pack Doctor ---------------- */

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TEX_EXTS = [".png", ".tga", ".jpg", ".jpeg"];
const isPow2 = (n) => n > 0 && (n & (n - 1)) === 0;
const okVersion = (v) =>
  (Array.isArray(v) && v.length === 3 && v.every((x) => Number.isInteger(x) && x >= 0)) ||
  (typeof v === "string" && /^\d+\.\d+\.\d+/.test(v));

async function readJson(zip, name) {
  const e = zip.files[name];
  if (!e) return { missing: true };
  try { return { data: JSON.parse(minifyJsonText(await e.async("string"))) }; }
  catch { return { invalid: true }; }
}

// texRef bisa string, array, atau objek { path, ... }
function collectPaths(texRef, out) {
  if (typeof texRef === "string") out.push(texRef);
  else if (Array.isArray(texRef)) texRef.forEach((t) => collectPaths(t, out));
  else if (texRef && typeof texRef === "object" && typeof texRef.path === "string") out.push(texRef.path);
}

// sizes: Map(lowerPath -> {w,h}); unreadable: array nama file tekstur yang headernya tidak terbaca
export async function runPackDoctor(zip, sizes, unreadable = []) {
  const issues = [];
  const add = (level, code, message, extra) => issues.push({ level, code, message, ...(extra ? { items: extra } : {}) });
  const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir);
  const lowerToName = new Map(names.map((n) => [n.toLowerCase(), n]));
  const existsTex = (base) => {
    const b = base.toLowerCase();
    if (TEX_EXTS.some((e) => b.endsWith(e))) return lowerToName.has(b);
    return TEX_EXTS.some((e) => lowerToName.has(b + e));
  };
  const sizeOfTex = (base) => {
    const b = base.toLowerCase();
    for (const e of TEX_EXTS) { const s = sizes.get(b.endsWith(e) ? b : b + e); if (s) return s; }
    return null;
  };

  const roots = findPackRoots(zip);
  const hasManifest = names.some((n) => /(^|\/)manifest\.json$/i.test(n));
  if (!hasManifest) add("error", "NO_MANIFEST", "manifest.json tidak ditemukan. Ini mungkin bukan pack Bedrock.");

  for (const root of roots) {
    const label = root === "" ? "(root)" : root;
    const mf = await readJson(zip, lowerToName.get((root + "manifest.json").toLowerCase()) || root + "manifest.json");
    let isResources = true;
    if (mf.invalid) add("error", "MANIFEST_JSON", `manifest.json tidak bisa dibaca (JSON rusak) di ${label}`);
    else if (mf.data) {
      const m = mf.data;
      if (typeof m.format_version !== "number" && typeof m.format_version !== "string")
        add("error", "MANIFEST_FORMAT", `manifest.json di ${label}: format_version tidak ada`);
      const h = m.header || {};
      if (typeof h.name !== "string" || !h.name) add("warn", "MANIFEST_NAME", `manifest.json di ${label}: header.name kosong`);
      if (!UUID_RE.test(h.uuid || "")) add("error", "MANIFEST_UUID", `manifest.json di ${label}: header.uuid tidak valid`);
      if (!okVersion(h.version)) add("error", "MANIFEST_VERSION", `manifest.json di ${label}: header.version harus [x, y, z]`);
      const mods = Array.isArray(m.modules) ? m.modules : [];
      if (mods.length === 0) add("error", "MANIFEST_MODULES", `manifest.json di ${label}: modules kosong`);
      for (const mod of mods) {
        if (!UUID_RE.test(mod.uuid || "")) add("error", "MODULE_UUID", `manifest.json di ${label}: uuid modul tidak valid`);
        else if (mod.uuid === h.uuid) add("warn", "MODULE_UUID_SAME", `manifest.json di ${label}: uuid modul sama dengan uuid header (sebaiknya berbeda)`);
        if (!okVersion(mod.version)) add("error", "MODULE_VERSION", `manifest.json di ${label}: versi modul tidak valid`);
      }
      if (mods.length > 0) isResources = mods.some((x) => x.type === "resources");
    }
    if (!isResources) continue; // behavior pack: tidak ada texture untuk diperiksa

    if (!lowerToName.has((root + "pack_icon.png").toLowerCase()))
      add("warn", "NO_ICON", `pack_icon.png tidak ada di ${label}`);

    // terrain_texture.json & item_texture.json: texture yang dirujuk harus ada
    for (const f of ["textures/terrain_texture.json", "textures/item_texture.json"]) {
      const key = lowerToName.get((root + f).toLowerCase());
      if (!key) continue;
      const r = await readJson(zip, key);
      if (r.invalid) { add("error", "TEXLIST_JSON", `${key} tidak bisa dibaca (JSON rusak)`); continue; }
      const td = r.data && r.data.texture_data;
      if (!td || typeof td !== "object") continue;
      const missing = [];
      for (const [id, v] of Object.entries(td)) {
        const paths = [];
        collectPaths(v && v.textures, paths);
        for (const p of paths) if (!existsTex(root + p)) missing.push(`${id} → ${p}`);
      }
      if (missing.length)
        add("warn", "TEXLIST_MISSING", `${missing.length} texture dirujuk ${f.split("/")[1]} tetapi file-nya tidak ada di pack ini (${label}). Abaikan bila memang memakai texture bawaan game.`, missing.slice(0, 5));
    }

    // flipbook: tinggi harus kelipatan lebar (frame persegi)
    const fbKey = lowerToName.get((root + "textures/flipbook_textures.json").toLowerCase());
    if (fbKey) {
      const r = await readJson(zip, fbKey);
      if (r.invalid) add("error", "FLIPBOOK_JSON", `${fbKey} tidak bisa dibaca (JSON rusak)`);
      else if (Array.isArray(r.data)) {
        const bad = [], missing = [];
        for (const it of r.data) {
          if (!it || typeof it.flipbook_texture !== "string") continue;
          const s = sizeOfTex(root + it.flipbook_texture);
          if (!s) { if (!existsTex(root + it.flipbook_texture)) missing.push(it.flipbook_texture); continue; }
          if (s.h < s.w || s.h % s.w !== 0) bad.push(`${it.flipbook_texture} (${s.w}×${s.h})`);
        }
        if (bad.length) add("warn", "FLIPBOOK_SIZE", `${bad.length} animasi (flipbook) tingginya bukan kelipatan lebar, animasi bisa rusak`, bad.slice(0, 5));
        if (missing.length) add("warn", "FLIPBOOK_MISSING", `${missing.length} flipbook merujuk texture yang tidak ada`, missing.slice(0, 5));
      }
    }
  }

  // texture set (PBR): map yang dirujuk harus ada
  const tsMissing = [];
  for (const n of names.filter((x) => x.toLowerCase().endsWith(".texture_set.json"))) {
    const r = await readJson(zip, n);
    if (r.invalid) { add("error", "TEXSET_JSON", `${n} tidak bisa dibaca (JSON rusak)`); continue; }
    const ts = r.data && r.data["minecraft:texture_set"];
    if (!ts || typeof ts !== "object") continue;
    const dir = n.slice(0, n.lastIndexOf("/") + 1);
    for (const v of Object.values(ts)) if (typeof v === "string" && !existsTex(dir + v)) tsMissing.push(`${n.split("/").pop()} → ${v}`);
  }
  if (tsMissing.length) add("warn", "TEXSET_MISSING", `${tsMissing.length} map PBR dirujuk texture set tetapi file-nya tidak ada di pack ini. Abaikan bila memang memakai texture bawaan game.`, tsMissing.slice(0, 5));

  // ukuran bukan power-of-two di folder game utama (saran performa)
  const np2 = [];
  for (const [path, s] of sizes) {
    if (!/(^|\/)textures\/(blocks|items|entity|models)\//.test(path)) continue;
    const strip = s.h > s.w && s.h % s.w === 0; // strip animasi: cukup lebar yang pow2
    if (!isPow2(s.w) || (!strip && !isPow2(s.h))) np2.push(`${path} (${s.w}×${s.h})`);
  }
  if (np2.length) add("info", "NOT_POW2", `${np2.length} texture di blocks/items/entity bukan power-of-two (Microsoft menyarankan power-of-two untuk performa)`, np2.slice(0, 5));

  if (unreadable.length) add("warn", "TEX_UNREADABLE", `${unreadable.length} file texture tidak terbaca headernya (rusak / format TGA tidak didukung)`, unreadable.slice(0, 5));

  const order = { error: 0, warn: 1, info: 2 };
  issues.sort((a, b) => order[a.level] - order[b.level]);
  return issues;
}
