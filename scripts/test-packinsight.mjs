// Tes unit untuk src/lib/packInsight.js — jalankan: npm run test:insight
import assert from "node:assert/strict";
import { readTextureSize, summarizeMemory, budgetStatus, runPackDoctor } from "../src/lib/packInsight.js";

// ---- pembaca ukuran ----
const png = new Uint8Array(33); png.set([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]);
new DataView(png.buffer).setUint32(16, 64); new DataView(png.buffer).setUint32(20, 32);
assert.deepEqual(readTextureSize(png, "a.png"), { w: 64, h: 32 });
assert.equal(readTextureSize(new Uint8Array(10), "a.png"), null);
const tga = new Uint8Array(18); tga[2] = 2; tga[12] = 16; tga[14] = 16; tga[16] = 32;
assert.deepEqual(readTextureSize(tga, "a.tga"), { w: 16, h: 16 });
tga[2] = 1; assert.equal(readTextureSize(tga, "a.tga"), null); // color-mapped: tidak didukung
const jpg = new Uint8Array([0xff,0xd8, 0xff,0xc0,0x00,0x11,0x08, 0x01,0x00, 0x02,0x00, 0x03,0,0,0,0,0,0,0,0,0,0]);
assert.deepEqual(readTextureSize(jpg, "a.jpg"), { w: 512, h: 256 });

// ---- memori ----
const mem = summarizeMemory([{ name: "textures/blocks/a.png", w: 1024, h: 1024 }, { name: "textures/ui/b.png", w: 32, h: 32 }]);
assert.ok(Math.abs(mem.totalMB - (1024*1024*4 + 32*32*4) / 1048576) < 1e-9);
assert.equal(mem.byFolder[0].folder, "blocks");
assert.equal(budgetStatus(100).level, "ok"); assert.equal(budgetStatus(350).level, "warn"); assert.equal(budgetStatus(500).level, "err");

// ---- Pack Doctor pada pack yang sengaja dirusak ----
const mk = (t) => ({ dir: false, async: async () => t });
const files = {
  "manifest.json": mk('{"format_version":2,"header":{"name":"X","uuid":"bukan-uuid","version":[1,0]},"modules":[{"type":"resources","uuid":"3d0f1a52-6d11-4b0c-9a2b-111111111111","version":[1,0,0]}]}'),
  "textures/terrain_texture.json": mk('{"texture_data":{"stone":{"textures":"textures/blocks/stone"},"dirt":{"textures":["textures/blocks/dirt"]}}}'),
  "textures/blocks/dirt.png": mk(""),
  "textures/flipbook_textures.json": mk('[{"flipbook_texture":"textures/blocks/lava_still"}]'),
  "textures/blocks/lava_still.png": mk(""),
  "textures/blocks/gold.texture_set.json": mk('{"minecraft:texture_set":{"color":"gold","normal":"gold_normal"}}'),
  "textures/blocks/gold.png": mk(""),
  "textures/blocks/odd.png": mk(""),
};
const sizes = new Map([["textures/blocks/lava_still.png", { w: 16, h: 40 }], ["textures/blocks/odd.png", { w: 20, h: 20 }], ["textures/blocks/dirt.png", { w: 16, h: 16 }], ["textures/blocks/gold.png", { w: 16, h: 16 }]]);
const issues = await runPackDoctor({ files }, sizes, ["textures/blocks/rusak.tga"]);
const codes = issues.map((i) => i.code);
for (const c of ["MANIFEST_UUID", "MANIFEST_VERSION", "NO_ICON", "TEXLIST_MISSING", "FLIPBOOK_SIZE", "TEXSET_MISSING", "NOT_POW2", "TEX_UNREADABLE"])
  assert.ok(codes.includes(c), "harus terdeteksi: " + c);
assert.equal(issues[0].level, "error"); // error diurutkan paling atas
// pack sehat tidak menghasilkan error
const good = await runPackDoctor({ files: {
  "manifest.json": mk('{"format_version":2,"header":{"name":"OK","uuid":"3d0f1a52-6d11-4b0c-9a2b-222222222222","version":[1,0,0]},"modules":[{"type":"resources","uuid":"3d0f1a52-6d11-4b0c-9a2b-333333333333","version":[1,0,0]}]}'),
  "pack_icon.png": mk(""),
} }, new Map(), []);
assert.equal(good.length, 0);
console.log("test-packinsight: SEMUA LULUS");
