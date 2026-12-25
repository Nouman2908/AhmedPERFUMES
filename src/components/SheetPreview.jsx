import React, { useState } from 'react';
import LabelRenderer from './LabelRenderer';
import { ZoomIn, ZoomOut, Eye, Layers } from 'lucide-react';

export default function SheetPreview({
  perfumeItems = [],
  selectedTemplateId = 'emerald-filigree',
  galleryConfig = null,
  globalBrand = 'AHMED',
  globalArabicBrand = 'احمد',
  globalTagline = 'Our Fragrance Your Identity',
  globalOrigin = 'Made in INDIA',
  cols = 6,
  rows = 21,
  gapXMm = 0,
  gapYMm = 0,
  marginMm = 0,
  labelWidthCm = 5.08,
  labelHeightCm = 2.16,
  sheetOrientation = 'portrait',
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

  const isLandscape = sheetOrientation === 'landscape';
  const previewW = isLandscape ? 780 : 600;
  const previewH = isLandscape ? 520 : 900;

  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Top Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setActiveTab('sheet')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'sheet'
                ? 'bg-[#C9A84C] text-slate-950 font-bold shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            12×18" Sheet ({capacity})
          </button>
          <button
            type="button"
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

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-mono text-[#E6C875] bg-[#090D15] border border-slate-800 px-2.5 py-1 rounded-lg">
            Label: {labelWidthCm.toFixed(2)} × {labelHeightCm.toFixed(2)} cm
          </span>

          {activeTab === 'sheet' && (
            <div className="flex items-center space-x-1 bg-[#090D15] border border-slate-800 rounded-lg p-1 text-xs">
              <button
                type="button"
                onClick={() => setZoomScale(Math.max(0.3, +(zoomScale - 0.1).toFixed(2)))}
                className="p-1 text-slate-400 hover:text-white"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[11px] text-slate-200 px-1.5">{Math.round(zoomScale * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoomScale(Math.min(1.5, +(zoomScale + 0.1).toFixed(2)))}
                className="p-1 text-slate-400 hover:text-white"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* === SINGLE LABEL VIEW === */}
      {activeTab === 'single' && (
        <div className="flex flex-col items-center justify-center p-6 sm:p-8 bg-[#090D15] border border-slate-800 rounded-xl min-h-[350px]">
          <p className="text-xs text-[#C9A84C] font-mono mb-4 text-center">
            Live Preview: <strong className="text-white">{firstItem.perfumeName}</strong>
            <span className="text-slate-400 ml-2">({firstItem.volume || '12 ml'} • {firstItem.price || 'M.R.P. 250/-'})</span>
          </p>
          <div
            style={{
              width: 340,
              height: Math.max(90, Math.min(280, Math.round(340 * (labelHeightCm / labelWidthCm)))),
            }}
            className="shadow-2xl rounded-lg overflow-hidden border border-slate-800"
          >
            <LabelRenderer
              templateId={selectedTemplateId}
              galleryConfig={galleryConfig}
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
        <div
          className="relative w-full overflow-auto border border-slate-800 rounded-xl p-4 flex flex-col items-center"
          style={{
            minHeight: '500px',
            backgroundColor: '#090D15',
            backgroundImage:
              'linear-gradient(45deg, #0E1420 25%, transparent 25%), linear-gradient(-45deg, #0E1420 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #0E1420 75%), linear-gradient(-45deg, transparent 75%, #0E1420 75%)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
          }}
        >
          <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-300 mb-3 px-1 gap-1.5">
            <div>
              12" × 18" Sheet — <strong className="text-white">{cols}×{rows} = {capacity} stickers</strong>{' '}
              <span className="text-slate-400">
                ({labelWidthCm.toFixed(2)}×{labelHeightCm.toFixed(2)} cm • {isLandscape ? 'Upright (18×12" sheet)' : 'Portrait (12×18" sheet)'})
              </span>
            </div>
            <span className="font-mono text-[#C9A84C] text-[11px]">
              Gap: {gapXMm}×{gapYMm}mm • Margin: {marginMm}mm • Filled: {totalRendered}/{capacity}
            </span>
          </div>

          <div
            style={{
              transform: `scale(${zoomScale})`,
              transformOrigin: 'top center',
              marginBottom: `-${Math.round(previewH * (1 - zoomScale))}px`,
            }}
            className="transition-transform duration-200"
          >
            <div
              style={{
                width: previewW,
                height: previewH,
                backgroundColor: '#ffffff',
                display: 'grid',
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gridTemplateRows: `repeat(${rows}, 1fr)`,
                columnGap: gapXMm > 0 ? `${gapXMm * 1.2}px` : '0px',
                rowGap: gapYMm > 0 ? `${gapYMm * 1.2}px` : '0px',
                padding: marginMm > 0 ? `${marginMm * 1.2}px` : '0px',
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
                      galleryConfig={galleryConfig}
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
