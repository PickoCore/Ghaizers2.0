// Ghaizers Bedrock — helper khusus Minecraft Bedrock Edition (.mcpack / .mcaddon)

// Minify teks JSON TANPA mem-parse: hapus BOM, komentar (// dan /* */), dan whitespace
// di luar string. Aman untuk JSON Bedrock yang sering berisi komentar/BOM, dan
// mempertahankan urutan serta key duplikat apa adanya.
export function minifyJsonText(src) {
  let out = "";
  let i = 0;
  const n = src.length;
  if (n > 0 && src.charCodeAt(0) === 0xfeff) i = 1;
  while (i < n) {
    const ch = src[i];
    if (ch === '"') {
      let j = i + 1;
      while (j < n) {
        if (src[j] === "\\") j += 2;
        else if (src[j] === '"') break;
        else j++;
      }
      out += src.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (ch === "/" && src[i + 1] === "/") {
      while (i < n && src[i] !== "\n") i++;
      continue;
    }
    if (ch === "/" && src[i + 1] === "*") {
      const k = src.indexOf("*/", i + 2);
      i = k === -1 ? n : k + 2;
      continue;
    }
    if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") { i++; continue; }
    out += ch;
    i++;
  }
  return out;
}

// File JSON yang hanya di-minify teks (tidak di-parse ulang, tidak di-sort, tidak dibersihkan).
export const BEDROCK_PROTECTED_JSON =
  /(^|\/)(manifest\.json|ui\/|ui_texture_definition\.json|textures_list\.json|terrain_texture\.json|item_texture\.json|flipbook_textures\.json|blocks\.json|sounds\.json|sound_definitions\.json)|\.texture_set\.json$/;

// Semua folder pack di dalam arsip (satu per manifest.json). .mcaddon bisa berisi beberapa pack.
// Hasil diurutkan dari prefix terpanjang agar pencocokan folder paling spesifik didahulukan.
export function findPackRoots(zip) {
  const roots = new Set();
  for (const n of Object.keys(zip.files)) {
    if (zip.files[n].dir) continue;
    if (!/(^|\/)manifest\.json$/i.test(n)) continue;
    const root = n.slice(0, n.length - "manifest.json".length);
    if (root.split("/").length - 1 > 2) continue; // abaikan manifest yang terlalu dalam (contoh/sample)
    roots.add(root);
  }
  const list = [...roots];
  if (list.length === 0) return [""];
  return list.sort((a, c) => c.length - a.length);
}

function rootOf(lowerPath, rootsLower) {
  for (const r of rootsLower) if (r === "" || lowerPath.startsWith(r)) return r;
  return "";
}

// Kumpulkan texture yang TIDAK boleh diubah ukurannya, PER PACK:
//  - flipbook (animasi): frame ditumpuk vertikal, resize merusak animasi
//  - texture set PBR (color / mer / normal / heightmap): ukuran antar-map harus konsisten
export async function collectBedrockLocks(zip, roots = findPackRoots(zip)) {
  const rootsLower = roots.map((r) => r.toLowerCase());
  const byRoot = {};
  const bucket = (r) => (byRoot[r] ||= { flip: new Set(), setNames: new Set() });
  rootsLower.forEach(bucket);
  for (const e of Object.values(zip.files)) {
    if (e.dir) continue;
    const lower = e.name.toLowerCase();
    try {
      if (lower.endsWith("flipbook_textures.json")) {
        const locks = bucket(rootOf(lower, rootsLower));
        const arr = JSON.parse(minifyJsonText(await e.async("string")));
        if (Array.isArray(arr)) {
          for (const it of arr) {
            if (it && typeof it.flipbook_texture === "string") {
              locks.flip.add(it.flipbook_texture.toLowerCase().replace(/\.png$/, ""));
            }
          }
        }
      } else if (lower.endsWith(".texture_set.json")) {
        const locks = bucket(rootOf(lower, rootsLower));
        const obj = JSON.parse(minifyJsonText(await e.async("string")));
        const ts = obj && obj["minecraft:texture_set"];
        if (ts && typeof ts === "object") {
          for (const v of Object.values(ts)) {
            if (typeof v === "string") locks.setNames.add(v.toLowerCase());
          }
        }
      }
    } catch {
      // JSON rusak: lewati, file lain tetap diproses
    }
  }
  return { roots, rootsLower, byRoot };
}

export function lockCounts(locks) {
  let flip = 0, set = 0;
  for (const l of Object.values(locks.byRoot)) { flip += l.flip.size; set += l.setNames.size; }
  return { flip, set, packs: locks.roots.length };
}

// lowerNoExt = path huruf kecil tanpa ".png" (lengkap, termasuk folder pack)
export function bedrockLockInfo(lowerNoExt, locks) {
  const l = locks.byRoot[rootOf(lowerNoExt, locks.rootsLower)];
  if (!l) return { flip: false, setMember: false };
  let flip = false;
  for (const f of l.flip) {
    if (lowerNoExt === f || lowerNoExt.endsWith("/" + f)) { flip = true; break; }
  }
  const base = lowerNoExt.slice(lowerNoExt.lastIndexOf("/") + 1);
  return { flip, setMember: l.setNames.has(base) };
}

// Apakah ada key ganda dalam satu objek JSON? (JSON.parse + stringify akan menggabungkannya,
// jadi file seperti itu tidak boleh dibersihkan/di-sort ulang.)
export function jsonHasDuplicateKeys(text) {
  const stack = []; // objek = Set key, array = null
  let i = 0;
  const n = text.length;
  while (i < n) {
    const ch = text[i];
    if (ch === '"') {
      let j = i + 1;
      while (j < n) {
        if (text[j] === "\\") j += 2;
        else if (text[j] === '"') break;
        else j++;
      }
      let k = j + 1;
      while (k < n && (text[k] === " " || text[k] === "\n" || text[k] === "\r" || text[k] === "\t")) k++;
      if (text[k] === ":") {
        const top = stack[stack.length - 1];
        if (top) {
          const key = text.slice(i + 1, j);
          if (top.has(key)) return true;
          top.add(key);
        }
      }
      i = j + 1;
      continue;
    }
    if (ch === "{") stack.push(new Set());
    else if (ch === "[") stack.push(null);
    else if (ch === "}" || ch === "]") stack.pop();
    i++;
  }
  return false;
}

// Nama file hasil: .mcaddon tetap .mcaddon, selain itu jadi .mcpack
export function makeOutName(inName) {
  const name = inName || "pack";
  const base = name.replace(/\.(zip|mcpack|mcaddon)$/i, "");
  const ext = /\.mcaddon$/i.test(name) ? "mcaddon" : "mcpack";
  return `${base}_optimized.${ext}`;
}
