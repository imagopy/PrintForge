import type { Dimensions, MachineProfile } from "../types/imposition-spec";

export const ISO_A_SIZES: Record<string, Dimensions> = {
  A0: { width: 841, height: 1189 }, A1: { width: 594, height: 841 },
  A2: { width: 420, height: 594 }, A3: { width: 297, height: 420 },
  "A3+": { width: 329, height: 483 }, A4: { width: 210, height: 297 },
  A5: { width: 148, height: 210 }, A6: { width: 105, height: 148 }, A7: { width: 74, height: 105 },
};
export const ISO_B_SIZES: Record<string, Dimensions> = {
  B0: { width: 1000, height: 1414 }, B1: { width: 707, height: 1000 },
  B2: { width: 500, height: 707 }, B3: { width: 353, height: 500 },
  B4: { width: 250, height: 353 }, B5: { width: 176, height: 250 },
};
export const SRA_SIZES: Record<string, Dimensions> = {
  SRA0: { width: 900, height: 1280 }, SRA1: { width: 640, height: 900 },
  SRA2: { width: 450, height: 640 }, SRA3: { width: 320, height: 450 }, SRA4: { width: 225, height: 320 },
};
export const ANSI_SIZES: Record<string, Dimensions> = {
  Letter: { width: 216, height: 279 }, Legal: { width: 216, height: 356 },
  Tabloid: { width: 279, height: 432 }, Ledger: { width: 432, height: 279 },
  "ANSI C": { width: 432, height: 559 }, "ANSI D": { width: 559, height: 864 },
};
export const CARD_SIZES: Record<string, Dimensions> = {
  "Business Card": { width: 90, height: 50 }, "Business Card US": { width: 89, height: 51 },
  "Postcard A6": { width: 105, height: 148 }, "DL Envelope": { width: 110, height: 220 },
};
export const ALL_PAPER_SIZES: Record<string, Dimensions> = {
  ...ISO_A_SIZES, ...ISO_B_SIZES, ...SRA_SIZES, ...ANSI_SIZES, ...CARD_SIZES,
};

export function getPaperSize(name: string): Dimensions | null {
  if (ALL_PAPER_SIZES[name]) return { ...ALL_PAPER_SIZES[name] };
  const key = Object.keys(ALL_PAPER_SIZES).find((k) => k.toLowerCase() === name.toLowerCase());
  return key ? { ...ALL_PAPER_SIZES[key] } : null;
}

export const MACHINE_PROFILES: Record<string, MachineProfile> = {
  heidelberg_gto52: { name: "Heidelberg GTO 52", type: "offset", maxSheet: { width: 520, height: 360 }, minSheet: { width: 100, height: 140 }, gripMargin: 10, tailMargin: 5, sideMargin: 5, maxColors: 2, duplexCapable: false },
  heidelberg_mo: { name: "Heidelberg MO", type: "offset", maxSheet: { width: 650, height: 480 }, minSheet: { width: 140, height: 200 }, gripMargin: 12, tailMargin: 5, sideMargin: 5, maxColors: 4, duplexCapable: false },
  ricoh_c5300: { name: "Ricoh Pro C5300", type: "digital", maxSheet: { width: 320, height: 450 }, minSheet: { width: 90, height: 140 }, gripMargin: 4, tailMargin: 4, sideMargin: 4, maxColors: 4, duplexCapable: true, duplexGripAdjustment: 1 },
  konica_c1100: { name: "Konica Minolta C1100", type: "digital", maxSheet: { width: 320, height: 450 }, minSheet: { width: 90, height: 139.7 }, gripMargin: 4, tailMargin: 4, sideMargin: 4, maxColors: 4, duplexCapable: true, duplexGripAdjustment: 1.5 },
  generic_digital: { name: "Digital Genérica", type: "digital", maxSheet: { width: 320, height: 450 }, minSheet: { width: 90, height: 140 }, gripMargin: 5, tailMargin: 5, sideMargin: 5, maxColors: 4, duplexCapable: true },
};

export function getPrintableArea(sheetSize: Dimensions, profileKey?: string): { x: number; y: number; width: number; height: number } {
  if (!profileKey || !MACHINE_PROFILES[profileKey]) return { x: 0, y: 0, width: sheetSize.width, height: sheetSize.height };
  const m = MACHINE_PROFILES[profileKey];
  return { x: m.sideMargin, y: m.gripMargin, width: sheetSize.width - 2 * m.sideMargin, height: sheetSize.height - m.gripMargin - m.tailMargin };
}
