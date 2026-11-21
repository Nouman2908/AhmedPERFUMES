import React from 'react';
import { FileText, Image as ImageIcon } from 'lucide-react';

export default function Header({
  onExportPdf,
  onExportSheetPng,
  onExportSinglePng,
  isExporting,
  totalStickers = 126,
  appMode = 'perfume',
}) {
  const isNikkah = appMode === 'nikkah';

  return (
    <header className="bg-[#111622]/95 backdrop-blur border-b border-slate-800 sticky top-0 z-50 px-3 sm:px-6 py-3 shadow-xl">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Title & Brand */}
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="w-9 h-9 rounded-lg bg-[#C9A84C] flex items-center justify-center text-slate-950 font-bold text-lg shadow shrink-0">
            A
          </div>
          <div>
            <h1 className="text-base font-bold text-white flex items-center gap-2">
              Ahmed Perfumes Studio
              <span className="text-[9px] uppercase font-mono bg-slate-800 text-[#C9A84C] border border-[#C9A84C]/30 px-1.5 py-0.5 rounded">
                {isNikkah ? '12×18" Nikkah Edition' : '12×18"'}
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">
              {isNikkah
                ? 'Nikkah Pouch & Attar Stickers • 300 DPI Print Ready'
                : 'Customize stickers → Download print-ready PDF/PNG'}
            </p>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center justify-end flex-wrap gap-2 w-full sm:w-auto">
          <button
            onClick={onExportSinglePng}
            disabled={isExporting}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition active:scale-95 disabled:opacity-50"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span className="hidden sm:inline">Single</span> PNG
          </button>
          <button
            onClick={onExportSheetPng}
            disabled={isExporting}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition active:scale-95 disabled:opacity-50"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#C9A84C]" />
            Sheet PNG
          </button>
          <button
            onClick={onExportPdf}
            disabled={isExporting}
            className="flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg bg-[#C9A84C] hover:bg-[#B8973E] text-slate-950 shadow-md transition active:scale-95 disabled:opacity-50"
          >
            <FileText className="w-4 h-4" />
            {isExporting ? 'Generating...' : 'Download PDF'}
          </button>
        </div>
      </div>
    </header>
  );
}
