import React, { useState } from 'react';
import NikkahStickerPreview from './NikkahStickerPreview';
import NikkahPouchMockup from './NikkahPouchMockup';
import { STICKER_SIZE_PRESETS } from '../utils/nikkahExportHelper';
import { ZoomIn, ZoomOut, Eye, Layers, CheckCircle, Download, ShoppingBag, FileText, Sparkles } from 'lucide-react';

export default function NikkahSheetPreview({
  groomInitial = 'Z',
  brideInitial = 'S',
  nikkahDate = '2026-11-26',
  stickerSizePreset = '3.5x3.5',
  onExportPdf,
  onExportPng,
  onExportSinglePng,
  isExporting = false,
}) {
  const [zoomScale, setZoomScale] = useState(0.6);
  const [activeTab, setActiveTab] = useState('sheet'); // 'sheet', 'single', 'pouch'

  const preset = STICKER_SIZE_PRESETS.find((p) => p.id === stickerSizePreset) || STICKER_SIZE_PRESETS[0];
  const { cols, rows, total, sizeCm } = preset;

  // Preview dimensions (simulating 12x18 inch sheet)
  const previewW = 600;
  const previewH = 900;

  // Per-sticker preview size
  const stickerW = previewW / cols;
  const stickerH = previewH / rows;
  const stickerSize = Math.min(stickerW, stickerH) * 0.94;

  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('sheet')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'sheet'
                ? 'bg-[#C9A84C] text-slate-950 font-bold shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            12×18" Sheet ({total})
          </button>
          <button
            onClick={() => setActiveTab('single')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'single'
                ? 'bg-[#C9A84C] text-slate-950 font-bold shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Single Sticker
          </button>
          <button
            onClick={() => setActiveTab('pouch')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'pouch'
                ? 'bg-[#C9A84C] text-slate-950 font-bold shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Velvet Pouches Mockup
          </button>
        </div>

        {activeTab === 'sheet' && (
          <div className="flex items-center space-x-1 bg-slate-800 border border-slate-700 rounded-lg p-1 text-xs">
            <button
              onClick={() => setZoomScale(Math.max(0.3, zoomScale - 0.1))}
              className="p-1 text-slate-400 hover:text-white"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[11px] text-slate-300 px-1">{Math.round(zoomScale * 100)}%</span>
            <button
              onClick={() => setZoomScale(Math.min(1.5, zoomScale + 0.1))}
              className="p-1 text-slate-400 hover:text-white"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* === SINGLE STICKER VIEW === */}
      {activeTab === 'single' && (
        <div className="flex flex-col items-center justify-center p-8 bg-[#090D15] border border-slate-800 rounded-xl min-h-[420px]">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#C9A84C]" />
            <p className="text-xs text-[#E6C875] font-mono">
              300 DPI High-Res Preview: <strong className="text-white">{groomInitial} ❤ {brideInitial}</strong>
              <span className="text-slate-400 ml-2">({sizeCm} × {sizeCm} cm)</span>
            </p>
          </div>

          <NikkahStickerPreview
            groomInitial={groomInitial}
            brideInitial={brideInitial}
            nikkahDate={nikkahDate}
            sizePx={320}
          />

          <div className="mt-5 flex items-center gap-3 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5 text-[#C9A84C]" /> 1024×1024 Master 3D Artwork
            </span>
            <span>•</span>
            <span>Round Die-Cut</span>
            <span>•</span>
            <span>Zero Quality Loss</span>
          </div>
        </div>
      )}

      {/* === SHEET VIEW === */}
      {activeTab === 'sheet' && (
        <div className="relative w-full overflow-auto bg-[#090D15] border border-slate-800 rounded-xl p-4 flex flex-col items-center" style={{ minHeight: '520px' }}>
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-3 px-1 flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>12" × 18" Print Grid — <strong className="text-white">{cols} × {rows}</strong> ({total} stickers)</span>
            </div>
            <span className="font-mono text-slate-400 text-[11px]">
              Round: {sizeCm} × {sizeCm} cm • Zero Gap
            </span>
          </div>

          <div style={{ transform: `scale(${zoomScale})`, transformOrigin: 'top center' }} className="transition-transform duration-200">
            <div
              style={{
                width: previewW,
                height: previewH,
                backgroundColor: '#ffffff',
                display: 'grid',
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gridTemplateRows: `repeat(${rows}, 1fr)`,
                overflow: 'hidden',
                boxSizing: 'border-box',
              }}
              className="shadow-2xl border border-slate-300"
            >
              {Array.from({ length: total }).map((_, idx) => (
                <div
                  key={`ns-${idx}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <NikkahStickerPreview
                    groomInitial={groomInitial}
                    brideInitial={brideInitial}
                    nikkahDate={nikkahDate}
                    sizePx={stickerSize}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === POUCH & BOTTLE MOCKUP VIEW === */}
      {activeTab === 'pouch' && (
        <NikkahPouchMockup
          groomInitial={groomInitial}
          brideInitial={brideInitial}
          nikkahDate={nikkahDate}
        />
      )}

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
        {onExportSinglePng && (
          <button
            onClick={onExportSinglePng}
            disabled={isExporting}
            className="flex items-center justify-center gap-1.5 text-xs font-medium px-3.5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-[#C9A84C]" />
            Single Sticker PNG
          </button>
        )}
        <button
          onClick={onExportPng}
          disabled={isExporting}
          className="flex items-center justify-center gap-1.5 text-xs font-medium px-3.5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5 text-[#C9A84C]" />
          Sheet PNG
        </button>
        <button
          onClick={onExportPdf}
          disabled={isExporting}
          className="flex-1 flex items-center justify-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg bg-[#C9A84C] hover:bg-[#B8973E] text-slate-950 shadow-md transition active:scale-95 disabled:opacity-50"
        >
          <FileText className="w-4 h-4" />
          {isExporting ? 'Generating 300 DPI PDF...' : 'Download 12×18" Sheet PDF'}
        </button>
      </div>
    </div>
  );
}
