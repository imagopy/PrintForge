export const PT_PER_MM = 2.83464566929;
export const MM_PER_INCH = 25.4;
export const PT_PER_INCH = 72;
export const DEFAULT_SCREEN_DPI = 96;

export function mmToPt(mm: number): number { return mm * PT_PER_MM; }
export function ptToMm(pt: number): number { return pt / PT_PER_MM; }
export function mmToIn(mm: number): number { return mm / MM_PER_INCH; }
export function inToMm(inches: number): number { return inches * MM_PER_INCH; }
export function mmToPx(mm: number, dpi = DEFAULT_SCREEN_DPI): number { return (mm / MM_PER_INCH) * dpi; }
export function pxToMm(px: number, dpi = DEFAULT_SCREEN_DPI): number { return (px / dpi) * MM_PER_INCH; }
export function ptToIn(pt: number): number { return pt / PT_PER_INCH; }
export function inToPt(inches: number): number { return inches * PT_PER_INCH; }
export function ptToPx(pt: number, dpi = DEFAULT_SCREEN_DPI): number { return (pt / PT_PER_INCH) * dpi; }
export function pxToPt(px: number, dpi = DEFAULT_SCREEN_DPI): number { return (px / dpi) * PT_PER_INCH; }

type UnitType = "mm" | "pt" | "in" | "px";

export function convertUnit(value: number, from: UnitType, to: UnitType, dpi = DEFAULT_SCREEN_DPI): number {
  if (from === to) return value;
  let mm: number;
  switch (from) { case "mm": mm = value; break; case "pt": mm = ptToMm(value); break; case "in": mm = inToMm(value); break; case "px": mm = pxToMm(value, dpi); break; }
  switch (to) { case "mm": return mm; case "pt": return mmToPt(mm); case "in": return mmToIn(mm); case "px": return mmToPx(mm, dpi); }
}

export function roundTo(value: number, decimals: number): number {
  const f = Math.pow(10, decimals); return Math.round(value * f) / f;
}
export function formatMeasurement(value: number, unit: UnitType, decimals = 2): string {
  return `${roundTo(value, decimals)} ${unit}`;
}
