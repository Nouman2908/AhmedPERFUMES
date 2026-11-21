import React, { useState } from 'react';
import NikkahStickerPreview from './NikkahStickerPreview';
import { Sparkles, Eye, Check } from 'lucide-react';

export default function NikkahPouchMockup({
  groomInitial = 'Z',
  brideInitial = 'S',
  nikkahDate = '2026-11-26',
}) {
  const [activePouchPosition, setActivePouchPosition] = useState('center'); // 'left' (red), 'center' (cream), 'right' (black)

  // Positions on the real reference photo
  const positions = {
    left: { label: 'Crimson Red Velvet', left: '19.5%', top: '56%', size: 105 },
    center: { label: 'Royal Ivory Cream', left: '50%', top: '58%', size: 112 },
    right: { label: 'Imperial Black Velvet', left: '80.5%', top: '56%', size: 105 },
  };

  const current = positions[activePouchPosition] || positions.center;

  return (
    <div className="space-y-4">
      {/* Pouch Selection Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#090D15] p-2.5 rounded-xl border border-slate-800">
        <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5 pl-1">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
          Velvet Pouch Placement:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(positions).map(([key, item]) => {
            const isSelected = activePouchPosition === key;
            return (
              <button
                key={key}
                onClick={() => setActivePouchPosition(key)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-slate-800 text-[#C9A84C] border border-[#C9A84C]/50 shadow'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-[#C9A84C]" />}
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Photorealistic Presentation */}
      <div className="bg-[#090D15] border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col items-center">
        <div className="relative w-full max-w-xl aspect-square rounded-2xl overflow-hidden shadow-2xl border border-slate-800 group">
          {/* Real High-Resolution Velvet Pouches Photo */}
          <img
            src="/nikkah/nikkah-pouch-reference.jpg"
            alt="Velvet Nikkah Pouches"
            className="w-full h-full object-cover"
          />

          {/* Ambient Lighting Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

          {/* Realistic Mounted Sticker */}
          <div
            style={{
              position: 'absolute',
              left: current.left,
              top: current.top,
              transform: 'translate(-50%, -50%)',
              filter: 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.75))',
              transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            className="hover:scale-105 cursor-pointer"
          >
            <NikkahStickerPreview
              groomInitial={groomInitial}
              brideInitial={brideInitial}
              nikkahDate={nikkahDate}
              sizePx={current.size}
            />
          </div>

          {/* Bottom Floating Caption */}
          <div className="absolute bottom-3 inset-x-3 bg-[#0B0F17]/85 backdrop-blur-md border border-slate-700/60 rounded-xl px-3 py-2 flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium">
              Mounted on <strong className="text-[#C9A84C]">{current.label}</strong>
            </span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60">
              3.5 cm Round Die-Cut
            </span>
          </div>
        </div>

        <p className="text-[11px] text-slate-400 mt-3 text-center max-w-md">
          Realistic staging on genuine wedding velvet gift pouches. Click the buttons above to preview placement across Red, Ivory Cream, or Imperial Black velvet.
        </p>
      </div>
    </div>
  );
}
