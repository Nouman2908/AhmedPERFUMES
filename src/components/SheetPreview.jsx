import React, { useState } from 'react';
import LabelRenderer from './LabelRenderer';
import { ZoomIn, ZoomOut, Eye, Layers, CheckCircle } from 'lucide-react';

export default function SheetPreview({
  perfumeItems = [],
  selectedTemplateId = 'emerald-filigree',
  globalBrand = 'AHMED',
  globalArabicBrand = 'احمد',
  globalTagline = 'Our Fragrance Your Identity',
  globalOrigin = 'Made in INDIA',
  cols = 6,
  rows = 21,
  gapXMm = 0,
  gapYMm = 0,
}) {
  const [zoomScale, setZoomScale] = useState(0.65);
  const [activeTab, setActiveTab] = useState('sheet');

  // Build flat list of all stickers
  const allStickers = [];
  perfumeItems.forEach((item) => {
    const qty = parseInt(item.quantity) || 0;
    for (let i = 0; i < qty; i++) {
      allStickers.push({
        perfumeName: item.perfumeName || 'PERFUME',
        price: item.price || 'M.R.P. 250/-',
        volume: item.volume || '12 ml',
      });
    }
  });

  const capacity = cols * rows;
  const totalRendered = Math.min(allStickers.length, capacity);
  const firstItem = perfumeItems[0] || { perfumeName: 'ROSE VANILLA', price: 'M.R.P. 250/-', volume: '12 ml' };

  const previewW = 600;
  const previewH = 900;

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
            12×18" Sheet ({totalRendered})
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
            Single Label
          </button>
        </div>

        {activeTab === 'sheet' && (
          <div className="flex items-center space-x-1 bg-slate-800 border border-slate-700 rounded-lg p-1 text-xs">
            <button onClick={() => setZoomScale(Math.max(0.3, zoomScale - 0.1))} className="p-1 text-slate-400 hover:text-white" title="Zoom Out">
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[11px] text-slate-300 px-1">{Math.round(zoomScale * 100)}%</span>
            <button onClick={() => setZoomScale(Math.min(1.5, zoomScale + 0.1))} className="p-1 text-slate-400 hover:text-white" title="Zoom In">
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* === SINGLE LABEL VIEW === */}
      {activeTab === 'single' && (
        <div className="flex flex-col items-center justify-center p-8 bg-[#090D15] border border-slate-800 rounded-xl min-h-[350px]">
          <p className="text-xs text-[#C9A84C] font-mono mb-4">
            Live Preview: <strong className="text-white">{firstItem.perfumeName}</strong>
            <span className="text-slate-400 ml-2">({firstItem.volume || '12 ml'} • {firstItem.price || 'M.R.P. 250/-'})</span>
          </p>
          <div style={{ width: 340, height: 146 }} className="shadow-2xl rounded-lg overflow-hidden border border-slate-800">
            <LabelRenderer
              templateId={selectedTemplateId}
              perfumeName={firstItem.perfumeName}
              brandName={globalBrand}
              arabicBrand={globalArabicBrand}
              tagline={globalTagline}
              volume={firstItem.volume}
              origin={globalOrigin}
              price={firstItem.price}
            />
          </div>
        </div>
      )}

      {/* === SHEET VIEW === */}
      {activeTab === 'sheet' && (
        <div className="relative w-full overflow-auto bg-[#090D15] border border-slate-800 rounded-xl p-4 flex flex-col items-center" style={{ minHeight: '500px' }}>
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-3 px-1 flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>12" × 18" Print Grid — <strong className="text-white">{cols}×{rows}</strong> ({capacity} stickers)</span>
            </div>
            <span className="font-mono text-slate-400 text-[11px]">Gap: {gapXMm}mm × {gapYMm}mm</span>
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
                columnGap: gapXMm > 0 ? `${gapXMm * 0.8}px` : '0px',
                rowGap: gapYMm > 0 ? `${gapYMm * 0.8}px` : '0px',
                overflow: 'hidden',
                boxSizing: 'border-box',
              }}
              className="shadow-2xl border border-slate-300"
            >
              {Array.from({ length: capacity }).map((_, idx) => {
                const sticker = allStickers[idx];
                if (!sticker) {
                  return <div key={`e-${idx}`} style={{ border: '0.5px dashed #ddd', backgroundColor: '#fafafa' }} />;
                }
                return (
                  <div key={`s-${idx}`} style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                    <LabelRenderer
                      templateId={selectedTemplateId}
                      perfumeName={sticker.perfumeName}
                      brandName={globalBrand}
                      arabicBrand={globalArabicBrand}
                      tagline={globalTagline}
                      volume={sticker.volume}
                      origin={globalOrigin}
                      price={sticker.price}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
