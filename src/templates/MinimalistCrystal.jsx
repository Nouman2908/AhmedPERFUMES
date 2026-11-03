import React from 'react';

/**
 * Template 4: Minimalist Crystal White
 * Crisp high-contrast monochrome design for modern niche fragrance bottles.
 */
export default function MinimalistCrystal({
  perfumeName = 'WHITE MUSK ECO',
  brandName = 'AHMED',
  arabicBrand = 'احمد',
  tagline = 'Pure Essence',
  volume = '12 ml',
  origin = 'Made in INDIA',
  price = 'M.R.P. 250/-',
  showNumber = false,
  numberIndex = 1,
  borderRadius = '8px',
}) {
  const nameLength = perfumeName.length;
  let fontSizeClass = 'text-xs font-bold';
  if (nameLength > 20) {
    fontSizeClass = 'text-[9px] font-bold tracking-tight';
  } else if (nameLength > 14) {
    fontSizeClass = 'text-[10px] font-bold';
  } else {
    fontSizeClass = 'text-xs font-extrabold tracking-wider';
  }

  return (
    <div
      style={{ borderRadius }}
      className="relative w-full h-full bg-white text-slate-900 flex overflow-hidden border-2 border-slate-900 shadow-sm select-none box-border p-1"
    >
      {showNumber && (
        <div className="absolute top-0.5 left-0.5 z-20 bg-slate-900 text-white font-mono text-[8px] px-1 rounded-sm">
          #{numberIndex}
        </div>
      )}

      <div className="relative w-full h-full flex flex-col justify-between p-1 bg-slate-50 border border-slate-200 rounded">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-0.5">
          <div className="flex items-center space-x-1">
            <span className="font-arabic text-sm font-bold text-slate-900">{arabicBrand}</span>
            <span className="font-sans text-[10px] font-extrabold tracking-widest text-slate-900">{brandName}</span>
          </div>
          <span className="font-sans text-[8px] uppercase tracking-widest text-slate-500 font-semibold">{tagline}</span>
        </div>

        {/* Center Pill Box */}
        <div className="my-auto w-full bg-slate-900 text-white rounded py-1 px-1 flex items-center justify-center text-center shadow-md h-[40%]">
          <span className={`uppercase font-sans ${fontSizeClass} text-white leading-tight truncate`}>
            {perfumeName}
          </span>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between text-[8.5px] font-sans text-slate-800 pt-0.5 border-t border-slate-200">
          <span className="font-bold text-slate-900">{volume}</span>
          <span className="text-[7.5px] text-slate-500 uppercase font-medium">{origin}</span>
          <span className="font-extrabold text-slate-950">{price}</span>
        </div>
      </div>
    </div>
  );
}
