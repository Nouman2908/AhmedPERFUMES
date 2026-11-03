import React from 'react';

/**
 * Template 2: Imperial Noir Gold
 * Sleek dark luxury design with metallic gold borders and elegant typography.
 */
export default function ImperialNoir({
  perfumeName = 'BLACK OUD',
  brandName = 'AHMED',
  arabicBrand = 'احمد',
  tagline = 'Luxury Eau de Parfum',
  volume = '12 ml',
  origin = 'Made in INDIA',
  price = 'M.R.P. 300/-',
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
      className="relative w-full h-full bg-slate-950 text-amber-400 flex overflow-hidden border-2 border-amber-500/80 shadow-md select-none box-border p-1"
    >
      {showNumber && (
        <div className="absolute top-0.5 left-0.5 z-20 bg-amber-600 text-slate-950 font-mono text-[8px] font-bold px-1 rounded-sm">
          #{numberIndex}
        </div>
      )}

      {/* Inner Decorative Frame */}
      <div className="relative w-full h-full border border-amber-500/30 rounded flex flex-col justify-between p-1 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
        {/* Header Row */}
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-0.5">
          <div className="flex items-center space-x-1">
            <span className="font-arabic text-amber-400 text-sm font-bold">{arabicBrand}</span>
            <span className="font-serif text-slate-200 text-[10px] font-bold tracking-widest uppercase">{brandName}</span>
          </div>
          <span className="font-serif text-[8.5px] text-amber-400/80 italic tracking-wider">{tagline}</span>
        </div>

        {/* Center: White/Gold Name Box */}
        <div className="my-auto w-full bg-slate-100 text-slate-950 rounded py-1 px-1 flex items-center justify-center text-center shadow border border-amber-500/50 h-[42%]">
          <span className={`uppercase font-serif ${fontSizeClass} text-slate-950 leading-tight truncate`}>
            {perfumeName}
          </span>
        </div>

        {/* Bottom Details */}
        <div className="flex items-center justify-between text-[8.5px] font-sans text-amber-400 pt-0.5 border-t border-amber-500/20">
          <span className="font-semibold text-slate-300">{volume}</span>
          <span className="text-[7.5px] text-slate-400 uppercase">{origin}</span>
          <span className="font-bold text-amber-400">{price}</span>
        </div>
      </div>
    </div>
  );
}
