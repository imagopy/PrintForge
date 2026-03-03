export const APP_NAME = "PrintForge PDF";
export const APP_VERSION = "0.1.0";

export type { ImpositionType, BindingEdge, DuplexMode, Unit, Dimensions, Margins, Gutters, BleedSpec, CreepSpec, MarksSpec, MachineProfile, BookletConfig, GridConfig, CardsConfig, ImpositionSpec } from "./types/imposition-spec";
export { DEFAULT_MARKS, DEFAULT_BLEED, DEFAULT_MARGINS, DEFAULT_GUTTERS, DEFAULT_CREEP, createDefaultSpec } from "./types/imposition-spec";
export type { PlacedPage, SheetLayout, ImpositionResult, LayoutMetrics } from "./types/placed-page";
export type { JobStatus, JobType, SourceFile, JobResult, Job } from "./types/job";
export { createJob } from "./types/job";
export type { UserPlan, EditorMode, UserPreferences, UsageStats, User } from "./types/user";
export { DEFAULT_PREFERENCES, DEFAULT_USAGE, createUser } from "./types/user";
export { ISO_A_SIZES, ISO_B_SIZES, SRA_SIZES, ANSI_SIZES, CARD_SIZES, ALL_PAPER_SIZES, getPaperSize, MACHINE_PROFILES, getPrintableArea } from "./constants/paper-sizes";
export { PT_PER_MM, MM_PER_INCH, PT_PER_INCH, DEFAULT_SCREEN_DPI, mmToPt, ptToMm, mmToIn, inToMm, mmToPx, pxToMm, ptToIn, inToPt, ptToPx, pxToPt, convertUnit, roundTo, formatMeasurement } from "./utils/units";
export type { WasteLevel, WasteResult } from "./utils/waste-calc";
export { calculateSheetWaste, calculateJobWaste, calculateLayoutMetrics, getWasteLevel, getWasteColor } from "./utils/waste-calc";
export type { CostParams, CostBreakdown } from "./utils/cost-calc";
export { DEFAULT_COST_PARAMS, calculateCost, quickCostEstimate } from "./utils/cost-calc";
export type { CreepParams, CreepResult } from "./utils/creep";
export { DEFAULT_CREEP_PARAMS, calculateCreepOffsets, applyCreepToPosition, estimateThicknessFromGsm } from "./utils/creep";
