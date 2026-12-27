import React from 'react';
import { GRAPHIC_TEMPLATES, CLASSIC_TEMPLATES } from './LabelRenderer';
import { Palette, Sparkles, Check } from 'lucide-react';

export default function TemplateSelector({ selectedTemplateId, onSelectTemplate }) {
  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-[#C9A84C]" />
          <h2 className="text-sm font-bold text-slate-100">
            Select Label Design
          </h2>
        </div>
        <span className="text-[11px] font-mono text-[#C9A84C] bg-[#C9A84C]/10 border border-[#C9A84C]/30 px-2 py-0.5 rounded-full flex items-center gap-1 font-semibold">
          <Sparkles className="w-3 h-3" /> {GRAPHIC_TEMPLATES.length + CLASSIC_TEMPLATES.length} Luxury Artworks
        </span>
      </div>

      {/* 8 Luxury Graphic Designs Grid */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          New Luxury Collection (High-Res 2K Artworks)
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {GRAPHIC_TEMPLATES.map((t) => {
            const isSelected = selectedTemplateId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onSelectTemplate(t.id)}
                type="button"
                className={`group relative text-left rounded-xl p-2 border transition-all duration-200 flex flex-col justify-between overflow-hidden ${
                  isSelected
                    ? 'bg-slate-800/90 border-[#C9A84C] ring-2 ring-[#C9A84C]/40 shadow-lg shadow-[#C9A84C]/10'
                    : 'bg-[#090D15] border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                {/* Thumbnail Preview */}
                <div className="relative w-full aspect-[2.3/1] rounded-lg overflow-hidden mb-2 border border-slate-800/60 shadow-inner">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {isSelected && (
                    <div className="absolute top-1 right-1 bg-[#C9A84C] text-slate-950 p-0.5 rounded-full shadow">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                  {t.badge && (
                    <span className="absolute bottom-1 left-1 bg-black/70 backdrop-blur-xs text-[9px] font-bold text-[#E6C875] px-1.5 py-0.2 rounded">
                      {t.badge}
                    </span>
                  )}
                </div>

                {/* Text Labels */}
                <div>
                  <h3 className={`text-xs font-bold leading-tight line-clamp-1 ${
                    isSelected ? 'text-[#C9A84C]' : 'text-slate-200'
                  }`}>
                    {t.name}
                  </h3>
                  <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                    {t.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Classic Vector Templates */}
      <div className="pt-2 border-t border-slate-800/80 space-y-2">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Classic Vector Templates
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CLASSIC_TEMPLATES.map((t) => {
            const isSelected = selectedTemplateId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onSelectTemplate(t.id)}
                type="button"
                className={`text-left p-2 rounded-xl border text-xs transition flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800 border-[#C9A84C] text-[#C9A84C] ring-1 ring-[#C9A84C]/50'
                    : 'bg-[#090D15] border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <span className="font-bold truncate text-[11px]">{t.name.split(' (')[0]}</span>
                <span className="text-[9.5px] text-slate-400 truncate">{t.subtitle}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
