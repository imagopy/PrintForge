export interface CreepParams { totalSheets: number; paperThickness: number; manualIncrement: number; direction: "inward" | "outward"; }
export interface CreepResult { offsets: number[]; totalCreep: number; incrementPerSheet: number; }
export const DEFAULT_CREEP_PARAMS: CreepParams = { totalSheets: 1, paperThickness: 0.1, manualIncrement: 0, direction: "inward" };

export function calculateCreepOffsets(params: Partial<CreepParams> = {}): CreepResult {
  const p = { ...DEFAULT_CREEP_PARAMS, ...params };
  if (p.totalSheets <= 1) return { offsets: [0], totalCreep: 0, incrementPerSheet: 0 };
  const inc = p.manualIncrement > 0 ? p.manualIncrement : p.paperThickness * 2;
  const offsets: number[] = [];
  for (let i = 0; i < p.totalSheets; i++) {
    const raw = i * inc;
    offsets.push(p.direction === "inward" ? raw : -raw);
  }
  return { offsets, totalCreep: Math.round((p.totalSheets - 1) * inc * 1000) / 1000, incrementPerSheet: Math.round(inc * 1000) / 1000 };
}

export function applyCreepToPosition(x: number, y: number, sheetIndex: number, cr: CreepResult, edge: "left" | "right" | "top" | "bottom"): { x: number; y: number } {
  const o = cr.offsets[sheetIndex] ?? 0;
  if (o === 0) return { x, y };
  switch (edge) { case "left": return { x: x + o, y }; case "right": return { x: x - o, y }; case "top": return { x, y: y + o }; case "bottom": return { x, y: y - o }; }
}

export function estimateThicknessFromGsm(gsm: number): number { return Math.round(gsm * 0.00125 * 1000) / 1000; }
