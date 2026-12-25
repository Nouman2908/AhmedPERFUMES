import React from 'react';
import { Maximize2, RotateCcw, Lock, Unlock, Minus, Plus } from 'lucide-react';

export const BOTTLE_SIZE_PRESETS = [
  { id: '77-fit', widthCm: 6.2, heightCm: 2.7, subtitle: '77 Sheet Fit', cols: 7, rows: 11, orientation: 'landscape' },
  { id: '100ml-wide', widthCm: 15.24, heightCm: 5.08, subtitle: '100 ml Wide', cols: 2, rows: 5, orientation: 'landscape' },
  { id: 'tall-bottle', widthCm: 15.24, heightCm: 6.35, subtitle: 'Tall Bottle', cols: 2, rows: 4, orientation: 'landscape' },
  { id: '50ml-wrap', widthCm: 10.16, heightCm: 3.81, subtitle: '50 ml Wrap', cols: 3, rows: 11, orientation: 'portrait' },
  { id: '25ml-bottle', widthCm: 7.62, heightCm: 3.81, subtitle: '25 ml Bottle', cols: 4, rows: 11, orientation: 'portrait' },
  { id: '6-8ml-attar', widthCm: 6.35, heightCm: 2.54, subtitle: '6–8 ml Attar', cols: 7, rows: 12, orientation: 'landscape' },
  { id: '126-fit', widthCm: 5.08, heightCm: 2.16, subtitle: '126 Sheet Fit', cols: 6, rows: 21, orientation: 'portrait' },
];

const UNIT_FACTORS = {
  cm: 1,
  mm: 10,
  inches: 1 / 2.54,
};

function formatInUnit(cmVal, unit) {
  const converted = cmVal * UNIT_FACTORS[unit];
  if (unit === 'mm') return converted.toFixed(1);
  return converted.toFixed(2);
}

/**
 * Computes optimal grid (cols x rows) on a 12"x18" (30.48x45.72cm) sheet,
 * automatically checking both Portrait (30.48x45.72) and Upright/Landscape (45.72x30.48)
 * to maximize sticker yield just like commercial print shops.
 */
export function computeOptimalSheetGrid(widthCm, heightCm, gapXMm = 0, gapYMm = 0) {
  const w = Math.max(0.5, widthCm) + gapXMm / 10;
  const h = Math.max(0.5, heightCm) + gapYMm / 10;

  // Portrait 12x18" (30.48 x 45.72 cm)
  const pCols = Math.max(1, Math.floor((30.48 + gapXMm / 10) / w));
  const pRows = Math.max(1, Math.floor((45.72 + gapYMm / 10) / h));
  const pTotal = pCols * pRows;

  // Upright / Landscape 18x12" (45.72 x 30.48 cm)
  const lCols = Math.max(1, Math.floor((45.72 + gapXMm / 10) / w));
  const lRows = Math.max(1, Math.floor((30.48 + gapYMm / 10) / h));
  const lTotal = lCols * lRows;

  if (lTotal > pTotal) {
    return { cols: lCols, rows: lRows, total: lTotal, orientation: 'landscape', sheetWmm: 457.2, sheetHmm: 304.8 };
  }
  return { cols: pCols, rows: pRows, total: pTotal, orientation: 'portrait', sheetWmm: 304.8, sheetHmm: 457.2 };
}

export default function StickerSizeManager({
  unit = 'cm',
  labelWidthCm = 5.08,
  labelHeightCm = 2.16,
  isLocked = false,
  onUnitChange,
  onSizeChange,
  onToggleLock,
  onSelectPreset,
  onResetDefault,
}) {
  const stepCm = unit === 'inches' ? 0.254 : unit === 'mm' ? 1 : 0.1;

  const adjustDimension = (dimension, delta) => {
    const ratio = labelHeightCm > 0 ? labelWidthCm / labelHeightCm : 2.35;
    if (dimension === 'width') {
      const nextW = Math.max(1.0, Math.min(30, +(labelWidthCm + delta).toFixed(3)));
      const nextH = isLocked ? Math.max(0.8, Math.min(30, +(nextW / ratio).toFixed(3))) : labelHeightCm;
      onSizeChange(nextW, nextH);
    } else {
      const nextH = Math.max(0.8, Math.min(30, +(labelHeightCm + delta).toFixed(3)));
      const nextW = isLocked ? Math.max(1.0, Math.min(30, +(nextH * ratio).toFixed(3))) : labelWidthCm;
      onSizeChange(nextW, nextH);
    }
  };

  const handleManualInput = (dimension, rawValue) => {
    const parsed = parseFloat(rawValue);
    if (isNaN(parsed) || parsed <= 0) return;
    const cmVal = parsed / UNIT_FACTORS[unit];
    const clamped = Math.max(0.8, Math.min(30, cmVal));
    const ratio = labelHeightCm > 0 ? labelWidthCm / labelHeightCm : 2.35;
    if (dimension === 'width') {
      onSizeChange(clamped, isLocked ? +(clamped / ratio).toFixed(3) : labelHeightCm);
    } else {
      onSizeChange(isLocked ? +(clamped * ratio).toFixed(3) : labelWidthCm, clamped);
    }
  };

  const unitLabel = unit === 'inches' ? 'in' : unit;

  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center">
            <Maximize2 className="w-4 h-4 text-[#C9A84C]" />
          </div>
          <h2 className="text-sm font-bold text-slate-100">Sticker Size Manager</h2>
        </div>
        <button
          type="button"
          onClick={onResetDefault}
          className="text-[11px] font-semibold text-[#C9A84C] hover:text-[#E6C875] flex items-center gap-1 transition"
        >
          <RotateCcw className="w-3 h-3" />
          Reset Default
        </button>
      </div>

      {/* Unit Switcher */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-300">Unit</span>
        <div className="flex items-center bg-[#090D15] border border-slate-800 rounded-xl p-1 gap-1">
          {['inches', 'cm', 'mm'].map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => onUnitChange(u)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                unit === u
                  ? 'bg-[#C9A84C] text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      {/* Width & Height Steppers */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[11px] text-slate-400 block mb-1">Width ({unit})</label>
          <div className="flex items-center bg-[#090D15] border border-slate-800 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => adjustDimension('width', -stepCm)}
              className="px-3 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 transition"
              title="Decrease Width"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              step="any"
              value={formatInUnit(labelWidthCm, unit)}
              onChange={(e) => handleManualInput('width', e.target.value)}
              className="w-full bg-transparent text-center text-sm font-mono font-bold text-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => adjustDimension('width', stepCm)}
              className="px-3 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 transition"
              title="Increase Width"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="text-[11px] text-slate-400 block mb-1">Height ({unit})</label>
          <div className="flex items-center bg-[#090D15] border border-slate-800 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => adjustDimension('height', -stepCm)}
              className="px-3 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 transition"
              title="Decrease Height"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              step="any"
              value={formatInUnit(labelHeightCm, unit)}
              onChange={(e) => handleManualInput('height', e.target.value)}
              className="w-full bg-transparent text-center text-sm font-mono font-bold text-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => adjustDimension('height', stepCm)}
              className="px-3 py-2.5 text-slate-300 hover:text-white hover:bg-slate-800 transition"
              title="Increase Height"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lock Aspect / Free Size Bar */}
      <button
        type="button"
        onClick={onToggleLock}
        className="w-full flex items-center justify-between bg-[#090D15] border border-slate-800 hover:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs transition"
      >
        <span className="flex items-center gap-2 text-slate-300 font-semibold">
          {isLocked ? (
            <Lock className="w-3.5 h-3.5 text-[#C9A84C]" />
          ) : (
            <Unlock className="w-3.5 h-3.5 text-slate-400" />
          )}
          {isLocked ? 'Aspect Ratio (Locked)' : 'Free Size (Unlocked)'}
        </span>
        <span className="font-mono font-bold text-[#C9A84C]">
          {formatInUnit(labelWidthCm, unit)} × {formatInUnit(labelHeightCm, unit)} {unitLabel}
        </span>
      </button>

      {/* Perfume Bottle Size Presets */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-300">Perfume Bottle Size Presets</p>
        <div className="grid grid-cols-2 gap-2">
          {BOTTLE_SIZE_PRESETS.map((preset) => {
            const isSelected =
              Math.abs(labelWidthCm - preset.widthCm) < 0.05 &&
              Math.abs(labelHeightCm - preset.heightCm) < 0.05;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`text-left p-2.5 rounded-xl border transition ${
                  isSelected
                    ? 'bg-slate-800 border-[#C9A84C] ring-1 ring-[#C9A84C]/50 shadow'
                    : 'bg-[#090D15] border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className={`text-xs font-bold font-mono ${isSelected ? 'text-[#C9A84C]' : 'text-slate-100'}`}>
                  {formatInUnit(preset.widthCm, unit)} × {formatInUnit(preset.heightCm, unit)} {unitLabel}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">{preset.subtitle}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* All Units Summary Bar */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <span className="text-slate-400">All units:</span>
        <span className="text-slate-200">
          {formatInUnit(labelWidthCm, 'inches')}" × {formatInUnit(labelHeightCm, 'inches')}" |{' '}
          {formatInUnit(labelWidthCm, 'cm')}×{formatInUnit(labelHeightCm, 'cm')} cm |{' '}
          {formatInUnit(labelWidthCm, 'mm')}×{formatInUnit(labelHeightCm, 'mm')} mm
        </span>
      </div>
    </div>
  );
}
