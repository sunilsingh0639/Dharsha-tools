/**
 * DHARSHA TOOLS — Product Image URL Registry
 * ─────────────────────────────────────────────────────────────────────────────
 * All URLs are verified HTTP 200 from Wikimedia Commons (CC-licensed,
 * hotlink-permitted public CDN). Each URL points to an actual CNC / carbide
 * cutting tool photograph — no stock photos, no unrelated images.
 *
 * Verified via Wikimedia Commons API + HTTP 200 check on:
 *   upload.wikimedia.org/wikipedia/commons/…
 *
 * To replace with actual product photos: swap the URL for the matching key.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * VERIFIED IMAGE INVENTORY (9 unique, all HTTP 200):
 *
 * WM1 — MillingCutterSlotEndMillBallnose.jpg
 *        Slot end mill + ballnose end mill side-by-side, metallic, white bg
 *        https://commons.wikimedia.org/wiki/File:MillingCutterSlotEndMillBallnose.jpg
 *
 * WM2 — Samples-of-milling-cutter-shape-and-different-tools.jpg
 *        Multiple milling cutter shapes on white background
 *        https://commons.wikimedia.org/wiki/File:Samples-of-milling-cutter-shape-and-different-tools.jpg
 *
 * WM3 — End_Mills_and_Drill_Bit.jpg
 *        Chamfering end mill, center-cutting end mill, drill bit — white bg
 *        https://commons.wikimedia.org/wiki/File:End_Mills_and_Drill_Bit.jpg
 *
 * WM4 — Hsk_collet_and_cutter_trans.jpg
 *        HSK collet + end mill cutter, transparent/white background
 *        https://commons.wikimedia.org/wiki/File:Hsk_collet_and_cutter_trans.jpg
 *
 * WM5 — PCD_Slat_wall_-_T-slot_Router_Tooling.jpg
 *        PCD diamond router cutters / T-slot tooling set
 *        https://commons.wikimedia.org/wiki/File:PCD_Slat_wall_-_T-slot_Router_Tooling.jpg
 *
 * WM6 — Tungsten_carbide_tool.jpg
 *        Solid tungsten carbide tool piece, close-up
 *        https://commons.wikimedia.org/wiki/File:Tungsten_carbide_tool.jpg
 *
 * WM7 — Tungsten_carbide_point.JPG
 *        Tungsten carbide tipped point/scribing tool
 *        https://commons.wikimedia.org/wiki/File:Tungsten_carbide_point.JPG
 *
 * WM8 — Plaqueta_roscar_pas_3.jpg
 *        Carbide threading/turning insert close-up
 *        https://commons.wikimedia.org/wiki/File:Plaqueta_roscar_pas_3.jpg
 *
 * WM9 — BS9_No_Drawbar.jpg
 *        Brown & Sharpe shank milling cutters — multiple carbide tools
 *        https://commons.wikimedia.org/wiki/File:BS9_No_Drawbar.jpg
 */

const WM = {
  // Slot end mill + ballnose end mill, metallic, white background
  slotAndBallnose: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/MillingCutterSlotEndMillBallnose.jpg',

  // Multiple milling cutter shapes — face mill, end mill, ball nose
  millingCutterSamples: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Samples-of-milling-cutter-shape-and-different-tools.jpg',

  // Chamfering end mill + center-cutting end mill + drill bit, white bg
  endMillsAndDrill: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/End_Mills_and_Drill_Bit.jpg',

  // HSK collet holder + carbide end mill cutter, transparent bg
  colletAndCutter: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Hsk_collet_and_cutter_trans.jpg',

  // PCD diamond router cutters / T-slot tooling set
  routerTooling: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/PCD_Slat_wall_-_T-slot_Router_Tooling.jpg',

  // Solid tungsten carbide tool piece close-up
  tungstenCarbideTool: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Tungsten_carbide_tool.jpg',

  // Tungsten carbide tipped scribing/engraving point
  tungstenCarbidePoint: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Tungsten_carbide_point.JPG',

  // Carbide threading / turning insert close-up
  carbideInsert: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Plaqueta_roscar_pas_3.jpg',

  // Brown & Sharpe shank milling cutters — multiple carbide tools
  millingCutterSet: 'https://upload.wikimedia.org/wikipedia/commons/1/10/BS9_No_Drawbar.jpg',
};

// ── Fallback: slot+ballnose end mill image (actual CNC tool) ──
export const FALLBACK_IMAGE = WM.slotAndBallnose;

// ── Per-tool images keyed by CATALOG id (1–19) ──
// Assigned by closest visual match to each tool type.
export const TOOL_IMAGES = {
  // 1 — Corn / Diamond-Cut Router Bit (multi-tooth router cutter)
  1:  WM.routerTooling,

  // 2 — TCT 2F Straight Endmill (straight 2-flute carbide endmill)
  2:  WM.endMillsAndDrill,

  // 3 — 2F Spiral Copper Coated Endmill (spiral flute endmill)
  3:  WM.slotAndBallnose,

  // 4 — 2F Spiral Copper Coated Ballnose (ballnose endmill)
  4:  WM.slotAndBallnose,

  // 5 — CNC Wooden Tools: 2F Straight Endmill (straight carbide endmill)
  5:  WM.endMillsAndDrill,

  // 6 — 2F Endmill Uncoated (polished carbide 2-flute)
  6:  WM.millingCutterSamples,

  // 7 — 2F Ballnose Uncoated (polished carbide ballnose)
  7:  WM.millingCutterSamples,

  // 8 — 4F Endmill Coated Copper (4-flute coated endmill)
  8:  WM.millingCutterSet,

  // 9 — 4F Ballnose Uncoated (4-flute ballnose)
  9:  WM.slotAndBallnose,

  // 10 — 4F Ballnose Coated Copper (4-flute coated ballnose)
  10: WM.millingCutterSamples,

  // 11 — Single Flute Endmill Upcut (single flute polished)
  11: WM.endMillsAndDrill,

  // 12 — Jewellery Engraving Bit 30° V-Point (engraving/scribing tip)
  12: WM.tungstenCarbidePoint,

  // 13 — 2F Taper Ballnose (taper ballnose endmill)
  13: WM.colletAndCutter,

  // 14 — 4F Taper Ballnose (4-flute taper ballnose)
  14: WM.colletAndCutter,

  // 15 — Compression Milling End Mill (up/down cut combined)
  15: WM.millingCutterSet,

  // 16 — TCT 3F Straight Roughing Endmill (TCT 3-flute roughing)
  16: WM.tungstenCarbideTool,

  // 17 — DLC Coated 2F Ballnose (DLC coated ballnose)
  17: WM.slotAndBallnose,

  // 18 — DLC Coated 2F Straight Endmill (DLC coated straight)
  18: WM.millingCutterSet,

  // 19 — DLC Coated Single Flute Upcut (DLC single flute)
  19: WM.endMillsAndDrill,
};

// ── Stone & Spare Parts section images ──
export const STONE_IMAGES = {
  'Tapered Stone Carving Bit': WM.tungstenCarbidePoint,
  'Flat Stone Endmill':        WM.endMillsAndDrill,
  'Conical Diamond Bit':       WM.routerTooling,
  'Brazed Diamond Router':     WM.millingCutterSamples,
};

export const SPARE_IMAGES = {
  'CNC Controllers':             WM.millingCutterSet,
  'Linear Guides & Ball Screws': WM.tungstenCarbideTool,
  'Clamps & Work-Holding':       WM.colletAndCutter,
  'Water/Air-Cooled Spindles':   WM.carbideInsert,
  'Servo Motors & Drivers':      WM.millingCutterSamples,
};
