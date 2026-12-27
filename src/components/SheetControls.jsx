import React from 'react';
import { Grid, CheckCircle2, MoveHorizontal } from 'lucide-react';

export const GRID_PRESETS = [
  { id: '6x21', label: '6 × 21 = 126 stickers', cols: 6, rows: 21 },
  { id: '7x11', label: '7 × 11 = 77 stickers', cols: 7, rows: 11 },
  { id: '5x18', label: '5 × 18 = 90 stickers', cols: 5, rows: 18 },
  { id: '4x15', label: '4 × 15 = 60 stickers', cols: 4, rows: 15 },
  { id: '3x14', label: '3 × 14 = 42 stickers', cols: 3, rows: 14 },
];

export default function SheetControls({
  presetId,
  onPresetChange,
  cols,
  rows,
  onColsChange,
  onRowsChange,
  gapXMm,
  onGapXChange,
  gapYMm,
  onGapYChange,
}) {
  const isZeroGap = gapXMm === 0 && gapYMm === 0;

  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 space-y-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <Grid className="w-4 h-4 text-[#C9A84C]" />
          Grid Layout (12" × 18")
        </h2>
        <span className="text-xs font-mono text-[#C9A84C] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded">
          {cols} × {rows} = {cols * rows}
        </span>
      </div>

      {/* Grid presets */}
      <div className="grid grid-cols-2 gap-2">
        {GRID_PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => onPresetChange(p)}
            className={`p-2.5 rounded-xl border text-xs font-medium transition ${
              presetId === p.id
                ? 'bg-slate-800 border-[#C9A84C] text-[#C9A84C] font-bold'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Manual cols/rows */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] text-slate-400 block mb-1">Columns</label>
          <input
            type="number"
            min="1"
            max="12"
            value={cols}
            onChange={(e) => onColsChange(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full bg-[#090D15] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-[#C9A84C]"
          />
        </div>
        <div>
          <label className="text-[10px] text-slate-400 block mb-1">Rows</label>
          <input
            type="number"
            min="1"
            max="40"
            value={rows}
            onChange={(e) => onRowsChange(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full bg-[#090D15] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-[#C9A84C]"
          />
        </div>
      </div>

      {/* Gap controls */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <MoveHorizontal className="w-3.5 h-3.5 text-[#C9A84C]" />
            Spacing
          </span>
          <button
            onClick={() => { onGapXChange(0); onGapYChange(0); }}
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 transition ${
              isZeroGap
                ? 'bg-[#C9A84C] text-slate-950 border-[#C9A84C]'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            Zero Gap
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="text-[10px] text-slate-500 block mb-1">X: {gapXMm}mm</span>
            <input type="range" min="0" max="10" step="0.5" value={gapXMm} onChange={(e) => onGapXChange(parseFloat(e.target.value))} className="w-full accent-[#C9A84C] h-1.5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block mb-1">Y: {gapYMm}mm</span>
            <input type="range" min="0" max="10" step="0.5" value={gapYMm} onChange={(e) => onGapYChange(parseFloat(e.target.value))} className="w-full accent-[#C9A84C] h-1.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
