/**
 * Sheet layout calculator for sticker grid arrangement
 */

export const PRESET_SHEET_SIZES = {
  '12x18': {
    name: '12" x 18" (Standard Print Sheet)',
    widthMm: 304.8,  // 12 inches
    heightMm: 457.2, // 18 inches
    aspectRatio: 18 / 12,
  },
  '18x12': {
    name: '18" x 12" (Landscape Print Sheet)',
    widthMm: 457.2,
    heightMm: 304.8,
    aspectRatio: 12 / 18,
  },
  'A4': {
    name: 'A4 (210 x 297 mm)',
    widthMm: 210,
    heightMm: 297,
    aspectRatio: 297 / 210,
  },
  'A3': {
    name: 'A3 (297 x 420 mm)',
    widthMm: 297,
    heightMm: 420,
    aspectRatio: 420 / 297,
  }
};

export const DEFAULT_LABEL_SIZES = [
  { name: 'Standard Ahmed Label (75 x 30 mm)', widthMm: 75, heightMm: 30 },
  { name: 'Compact Bottle (60 x 25 mm)', widthMm: 60, heightMm: 25 },
  { name: 'Medium Bottle (80 x 35 mm)', widthMm: 80, heightMm: 35 },
  { name: 'Large Bottle (90 x 40 mm)', widthMm: 90, heightMm: 40 },
];

export function calculateGrid({
  sheetKey = '12x18',
  customSheetWidthMm = 304.8,
  customSheetHeightMm = 457.2,
  labelWidthMm = 75,
  labelHeightMm = 30,
  gapXMm = 0, // Default 0mm gap matching pb3.jpeg
  gapYMm = 0, // Default 0mm gap matching pb3.jpeg
  marginMm = 5,
  totalQuantity = 50,
}) {
  const sheet = PRESET_SHEET_SIZES[sheetKey] || {
    widthMm: customSheetWidthMm,
    heightMm: customSheetHeightMm,
  };

  const availableW = Math.max(0, sheet.widthMm - (marginMm * 2));
  const availableH = Math.max(0, sheet.heightMm - (marginMm * 2));

  // Max labels per row and col
  const cols = Math.max(1, Math.floor((availableW + gapXMm) / (labelWidthMm + gapXMm)));
  const rows = Math.max(1, Math.floor((availableH + gapYMm) / (labelHeightMm + gapYMm)));

  const perPage = cols * rows;
  const totalPages = Math.max(1, Math.ceil(totalQuantity / perPage));

  return {
    sheetWidthMm: sheet.widthMm,
    sheetHeightMm: sheet.heightMm,
    availableW,
    availableH,
    cols,
    rows,
    perPage,
    totalPages,
  };
}
