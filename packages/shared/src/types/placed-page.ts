export interface PlacedPage {
  pageIndex: number; sheetIndex: number; side: "front" | "back";
  x: number; y: number; width: number; height: number;
  rotation: 0 | 90 | 180 | 270; scale: number;
  isRotatedToFit: boolean; row: number; col: number;
  creepOffset: number; isBlank: boolean;
}
export interface SheetLayout { sheetIndex: number; front: PlacedPage[]; back: PlacedPage[]; }
export interface ImpositionResult { pages: PlacedPage[]; sheets: SheetLayout[]; totalSheets: number; metrics: LayoutMetrics; }
export interface LayoutMetrics {
  efficiency: number; waste: number; totalSheets: number; totalPages: number;
  pagesPerSheet: number; paperSaved: { sheetsSaved: number; percentageSaved: number; };
}
