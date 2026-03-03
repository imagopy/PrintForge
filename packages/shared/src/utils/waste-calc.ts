import type { Dimensions } from "../types/imposition-spec";
import type { PlacedPage, LayoutMetrics } from "../types/placed-page";

export type WasteLevel = "low" | "medium" | "high";
export interface WasteResult { efficiency: number; waste: number; totalSheetArea: number; usedArea: number; wastedArea: number; level: WasteLevel; }

export function calculateSheetWaste(sheetSize: Dimensions, placedPages: PlacedPage[]): WasteResult {
  const total = sheetSize.width * sheetSize.height;
  const used = placedPages.reduce((s, p) => p.isBlank ? s : s + p.width * p.height, 0);
  const w = 100 - (used / total) * 100;
  return { efficiency: Math.round((100 - w) * 100) / 100, waste: Math.round(w * 100) / 100, totalSheetArea: total, usedArea: used, wastedArea: total - used, level: getWasteLevel(w) };
}

export function calculateJobWaste(sheetSize: Dimensions, allPages: PlacedPage[], totalSheets: number): WasteResult {
  const total = sheetSize.width * sheetSize.height * totalSheets;
  const used = allPages.reduce((s, p) => p.isBlank ? s : s + p.width * p.height, 0);
  const eff = total > 0 ? (used / total) * 100 : 0;
  const w = 100 - eff;
  return { efficiency: Math.round(eff * 100) / 100, waste: Math.round(w * 100) / 100, totalSheetArea: total, usedArea: used, wastedArea: total - used, level: getWasteLevel(w) };
}

export function calculateLayoutMetrics(sheetSize: Dimensions, allPages: PlacedPage[], totalSheets: number, totalSourcePages: number): LayoutMetrics {
  const wr = calculateJobWaste(sheetSize, allPages, totalSheets);
  const front = allPages.filter((p) => p.side === "front" && !p.isBlank);
  const pps = totalSheets > 0 ? Math.ceil(front.length / totalSheets) : 0;
  const saved = Math.max(0, totalSourcePages - totalSheets);
  const pctSaved = totalSourcePages > 0 ? Math.round((saved / totalSourcePages) * 10000) / 100 : 0;
  return { efficiency: wr.efficiency, waste: wr.waste, totalSheets, totalPages: totalSourcePages, pagesPerSheet: pps, paperSaved: { sheetsSaved: saved, percentageSaved: pctSaved } };
}

export function getWasteLevel(w: number): WasteLevel { if (w < 10) return "low"; if (w < 20) return "medium"; return "high"; }
export function getWasteColor(level: WasteLevel): string { switch (level) { case "low": return "text-green-500"; case "medium": return "text-yellow-500"; case "high": return "text-red-500"; } }
