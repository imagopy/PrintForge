export interface CostParams { sheetCostPerUnit: number; totalSheets: number; copies: number; impressionCost: number; isDuplex: boolean; setupCost: number; finishingCostPerUnit: number; unitsPerSheet: number; currency: string; }
export interface CostBreakdown { paperCost: number; impressionCost: number; setupCost: number; finishingCost: number; totalCost: number; costPerUnit: number; costPerSheet: number; totalImpressions: number; totalFinishedUnits: number; summary: string; }
export const DEFAULT_COST_PARAMS: CostParams = { sheetCostPerUnit: 0.05, totalSheets: 1, copies: 1, impressionCost: 0.03, isDuplex: false, setupCost: 0, finishingCostPerUnit: 0, unitsPerSheet: 1, currency: "$" };

function r2(n: number): number { return Math.round(n * 100) / 100; }

export function calculateCost(params: Partial<CostParams>): CostBreakdown {
  const p = { ...DEFAULT_COST_PARAMS, ...params };
  const ts = p.totalSheets * p.copies, ips = p.isDuplex ? 2 : 1, ti = ts * ips, tfu = ts * p.unitsPerSheet;
  const pc = ts * p.sheetCostPerUnit, ic = ti * p.impressionCost, fc = tfu * p.finishingCostPerUnit;
  const tc = pc + ic + p.setupCost + fc, cpu = tfu > 0 ? tc / tfu : 0, cps = ts > 0 ? tc / ts : 0;
  const fmt = (n: number) => `${p.currency}${n.toFixed(2)}`;
  const summary = [`Paper: ${fmt(pc)} (${ts} sheets)`, `Impressions: ${fmt(ic)} (${ti})`, p.setupCost > 0 ? `Setup: ${fmt(p.setupCost)}` : null, fc > 0 ? `Finishing: ${fmt(fc)}` : null, `Total: ${fmt(tc)} | Per unit: ${fmt(cpu)}`].filter(Boolean).join("\n");
  return { paperCost: r2(pc), impressionCost: r2(ic), setupCost: r2(p.setupCost), finishingCost: r2(fc), totalCost: r2(tc), costPerUnit: r2(cpu), costPerSheet: r2(cps), totalImpressions: ti, totalFinishedUnits: tfu, summary };
}

export function quickCostEstimate(sheetsPerCopy: number, copies: number, sheetCost: number, isDuplex: boolean, impressionCost = 0): { total: number; perCopy: number } {
  const ts = sheetsPerCopy * copies, imp = ts * (isDuplex ? 2 : 1), total = ts * sheetCost + imp * impressionCost;
  return { total: r2(total), perCopy: r2(copies > 0 ? total / copies : 0) };
}
