export type ImpositionType = "grid" | "booklet-saddle" | "booklet-perfect" | "cards" | "step-repeat" | "cut-and-stack" | "dutch-cut";
export type BindingEdge = "left" | "top" | "right" | "bottom";
export type DuplexMode = "none" | "long-edge" | "short-edge";
export type Unit = "mm" | "pt" | "in" | "px";

export interface Dimensions { width: number; height: number; }
export interface Margins { top: number; right: number; bottom: number; left: number; }
export interface Gutters { horizontal: number; vertical: number; }
export interface BleedSpec { top: number; right: number; bottom: number; left: number; }
export interface CreepSpec { enabled: boolean; increment: number; direction: "inward" | "outward"; }

export interface MarksSpec {
  cropMarks: boolean; registrationMarks: boolean; colorBars: boolean;
  foldMarks: boolean; bleedMarks: boolean; slugs: boolean;
  cropMarkLength: number; cropMarkOffset: number; slugTemplate: string;
}

export interface MachineProfile {
  name: string; type: "offset" | "digital";
  maxSheet: Dimensions; minSheet: Dimensions;
  gripMargin: number; tailMargin: number; sideMargin: number;
  maxColors: number; duplexCapable: boolean; duplexGripAdjustment?: number;
}

export interface BookletConfig { pagesPerSignature: number; bindingEdge: BindingEdge; creep: CreepSpec; }
export interface GridConfig { rows: number; cols: number; }
export interface CardsConfig { cardSize: Dimensions; autoFit: boolean; rows?: number; cols?: number; }

export interface ImpositionSpec {
  id: string; name: string; type: ImpositionType; unit: Unit;
  sheetSize: Dimensions; pageSize: Dimensions;
  bleed: BleedSpec; margins: Margins; gutters: Gutters;
  duplex: DuplexMode; marks: MarksSpec;
  machineProfile?: MachineProfile;
  gridConfig?: GridConfig; bookletConfig?: BookletConfig; cardsConfig?: CardsConfig;
  pageSelection: "all" | number[]; totalPages: number; allowRotation: boolean;
  createdAt: string; updatedAt: string;
}

export const DEFAULT_MARKS: MarksSpec = {
  cropMarks: true, registrationMarks: true, colorBars: false,
  foldMarks: false, bleedMarks: false, slugs: true,
  cropMarkLength: 5, cropMarkOffset: 3,
  slugTemplate: "{filename} | {date} | Sheet {sheet}/{total}",
};
export const DEFAULT_BLEED: BleedSpec = { top: 3, right: 3, bottom: 3, left: 3 };
export const DEFAULT_MARGINS: Margins = { top: 10, right: 10, bottom: 10, left: 10 };
export const DEFAULT_GUTTERS: Gutters = { horizontal: 0, vertical: 0 };
export const DEFAULT_CREEP: CreepSpec = { enabled: false, increment: 0, direction: "inward" };

export function createDefaultSpec(overrides?: Partial<ImpositionSpec>): ImpositionSpec {
  const now = new Date().toISOString();
  return {
    id: "", name: "Untitled Imposition", type: "grid", unit: "mm",
    sheetSize: { width: 320, height: 450 }, pageSize: { width: 210, height: 297 },
    bleed: { ...DEFAULT_BLEED }, margins: { ...DEFAULT_MARGINS }, gutters: { ...DEFAULT_GUTTERS },
    duplex: "none", marks: { ...DEFAULT_MARKS },
    pageSelection: "all", totalPages: 0, allowRotation: false,
    createdAt: now, updatedAt: now, ...overrides,
  };
}
