import React from 'react';
import { Sparkles, Calendar, User, Grid, Check, Award } from 'lucide-react';
import { STICKER_SIZE_PRESETS } from '../utils/nikkahExportHelper';

export default function NikkahStickerEditor({
  groomInitial,
  brideInitial,
  nikkahDate,
  stickerQuantity,
  stickerSizePreset,
  onGroomInitialChange,
  onBrideInitialChange,
  onNikkahDateChange,
  onStickerQuantityChange,
  onStickerSizePresetChange,
}) {
  const activePreset = STICKER_SIZE_PRESETS.find((p) => p.id === stickerSizePreset) || STICKER_SIZE_PRESETS[0];

  const isDefaultArtwork =
    groomInitial.trim().toUpperCase() === 'Z' &&
    brideInitial.trim().toUpperCase() === 'S' &&
    (!nikkahDate || nikkahDate === '2026-11-26');

  const handleResetToMaster = () => {
    onGroomInitialChange('Z');
    onBrideInitialChange('S');
    onNikkahDateChange('2026-11-26');
  };

  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C9A84C]" />
          <h2 className="text-sm font-bold text-slate-100">
            Nikkah Pouch Sticker Studio
          </h2>
        </div>
        <span className="text-[11px] font-mono text-[#C9A84C] bg-[#C9A84C]/10 border border-[#C9A84C]/30 px-2 py-0.5 rounded-full flex items-center gap-1 font-semibold">
          نکاح مبارک • 300 DPI
        </span>
      </div>

      {/* Master Artwork Quality Status */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center shrink-0">
            <Award className="w-4 h-4 text-[#C9A84C]" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-200">
              {isDefaultArtwork ? 'Master Artwork (Original 2K Quality)' : 'Custom Typography Active'}
            </div>
            <div className="text-[10px] text-slate-400">
              {isDefaultArtwork
                ? 'Using untouched 1024×1024 master 3D gold filigree artwork'
                : 'Custom couple initials & date formatted seamlessly'}
            </div>
          </div>
        </div>

        {!isDefaultArtwork && (
          <button
            onClick={handleResetToMaster}
            className="text-[10px] font-semibold text-[#C9A84C] hover:text-white bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded-lg border border-slate-700 transition"
          >
            Reset to Master
          </button>
        )}
      </div>

      {/* Couple Initials */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#C9A84C]" />
            Couple Initials (Z ❤ S)
          </span>
          <span className="text-[10px] font-mono text-slate-400">
            Preview: <strong className="text-white">{groomInitial || 'Z'} ❤ {brideInitial || 'S'}</strong>
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-semibold text-slate-400 block mb-1">
              Groom Initial
            </label>
            <input
              type="text"
              maxLength={2}
              value={groomInitial}
              onChange={(e) => onGroomInitialChange(e.target.value.toUpperCase())}
              placeholder="Z"
              className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-3 py-2 text-base text-center text-white font-bold focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[10px] font-semibold text-slate-400 block mb-1">
              Bride Initial
            </label>
            <input
              type="text"
              maxLength={2}
              value={brideInitial}
              onChange={(e) => onBrideInitialChange(e.target.value.toUpperCase())}
              placeholder="S"
              className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-3 py-2 text-base text-center text-white font-bold focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Nikkah Date */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
            Nikkah Date
          </span>
          <span className="text-[10px] font-mono text-[#E6C875]">
            {nikkahDate ? new Date(nikkahDate + 'T00:00:00').toLocaleDateString('en-GB', {
              day: '2-digit', month: '2-digit', year: 'numeric'
            }).replace(/\//g, ' | ') : '26 | 11 | 2026'}
          </span>
        </div>
        <input
          type="date"
          value={nikkahDate}
          onChange={(e) => onNikkahDateChange(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
        />
      </div>

      {/* Sticker Size Presets */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3.5 space-y-2.5">
        <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
          <Grid className="w-3.5 h-3.5 text-[#C9A84C]" />
          Sticker Size (12" × 18" Print Grid)
        </span>
        <div className="grid grid-cols-3 gap-2">
          {STICKER_SIZE_PRESETS.map((preset) => {
            const isSelected = stickerSizePreset === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => onStickerSizePresetChange(preset.id)}
                className={`p-2.5 rounded-xl border text-center transition flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800 border-[#C9A84C] text-[#C9A84C] font-bold ring-1 ring-[#C9A84C]/50 shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <div>
                  <div className="text-xs font-bold">{preset.label}</div>
                  <div className="text-[10px] mt-0.5 opacity-80 font-mono">{preset.total} / sheet</div>
                </div>
                <span className={`text-[9px] mt-1 px-1 py-0.2 rounded font-medium ${
                  isSelected ? 'bg-[#C9A84C]/20 text-[#E6C875]' : 'bg-slate-800 text-slate-500'
                }`}>
                  {preset.badge}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span>Grid: <strong className="text-white">{activePreset.cols} cols × {activePreset.rows} rows</strong></span>
          <span>Yield: <strong className="text-[#C9A84C]">{activePreset.total} stickers/sheet</strong></span>
        </div>
      </div>

      {/* Quantity & Total */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-200">
            Print Sheet Quantity
          </label>
          <span className="text-xs font-mono font-bold text-[#C9A84C]">
            {stickerQuantity * activePreset.total} Total Stickers
          </span>
        </div>
        <input
          type="number"
          min="1"
          max="100"
          value={stickerQuantity}
          onChange={(e) => onStickerQuantityChange(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-3 py-2 text-xs text-white font-mono font-bold text-center focus:outline-none"
        />
        <p className="text-[10px] text-slate-400 text-center">
          {stickerQuantity} sheet{stickerQuantity > 1 ? 's' : ''} × {activePreset.total} = <strong className="text-white">{stickerQuantity * activePreset.total} die-cut round stickers</strong>
        </p>
      </div>

      {/* ChatGPT Sheet Calculation Analysis */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
            12×18" Sheet Calculation Summary
          </span>
          <span className="text-[9px] bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/30 px-2 py-0.5 rounded-full font-bold">
            Zero Gap • 300 DPI
          </span>
        </div>

        <div className="space-y-1.5 text-[11px]">
          <div className={`p-2 rounded-lg border transition ${
            stickerSizePreset === '3.5x3.5'
              ? 'bg-slate-800/90 border-[#C9A84C]/60 text-white'
              : 'bg-slate-900/40 border-slate-800 text-slate-400'
          }`}>
            <div className="flex justify-between font-bold">
              <span>3.5 × 3.5 cm (Recommended)</span>
              <span className="text-[#C9A84C] font-mono">104 Stickers</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">
              8 across × 13 down • Ideal for 6ml/12ml attar bottles & velvet pouches.
            </p>
          </div>

          <div className={`p-2 rounded-lg border transition ${
            stickerSizePreset === '4x4'
              ? 'bg-slate-800/90 border-[#C9A84C]/60 text-white'
              : 'bg-slate-900/40 border-slate-800 text-slate-400'
          }`}>
            <div className="flex justify-between font-bold">
              <span>4.0 × 4.0 cm (Medium)</span>
              <span className="text-[#C9A84C] font-mono">77 Stickers</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">
              7 across × 11 down • Ideal for medium velvet pouches & gift boxes.
            </p>
          </div>

          <div className={`p-2 rounded-lg border transition ${
            stickerSizePreset === '5x5'
              ? 'bg-slate-800/90 border-[#C9A84C]/60 text-white'
              : 'bg-slate-900/40 border-slate-800 text-slate-400'
          }`}>
            <div className="flex justify-between font-bold">
              <span>5.0 × 5.0 cm (Large)</span>
              <span className="text-[#C9A84C] font-mono">54 Stickers</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">
              6 across × 9 down • Ideal for large wedding gift bags & favor packs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
