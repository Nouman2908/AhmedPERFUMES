import React from 'react';

/**
 * Template 3: Velvet Rose Gold
 * Rich deep burgundy / ruby tone with rose gold filigree accents.
 */
export default function VelvetRose({
  perfumeName = 'ROYAL ROSE OUD',
  brandName = 'AHMED',
  arabicBrand = 'احمد',
  tagline = 'Exquisite Fragrance',
  volume = '12 ml',
  origin = 'Made in INDIA',
  price = 'M.R.P. 280/-',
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
      className="relative w-full h-full bg-gradient-to-br from-[#4a0e17] via-[#2d080e] to-[#1a0408] text-rose-100 flex overflow-hidden border border-rose-400/40 shadow-md select-none box-border p-1"
    >
      {showNumber && (
        <div className="absolute top-0.5 left-0.5 z-20 bg-rose-950 text-rose-200 font-mono text-[8px] px-1 rounded border border-rose-500/30">
          #{numberIndex}
        </div>
      )}

      <div className="relative w-full h-full flex flex-col justify-between p-1 bg-black/20 rounded">
        {/* Header */}
        <div className="flex items-center justify-between text-rose-200">
          <div className="flex items-baseline space-x-1">
            <span className="font-arabic text-sm font-bold text-rose-300">{arabicBrand}</span>
            <span className="font-serif text-[10px] font-bold tracking-wider">{brandName}</span>
          </div>
          <span className="font-serif italic text-[8.5px] text-rose-200/80">{tagline}</span>
        </div>

        {/* Center Pill Box */}
        <div className="my-auto w-full bg-rose-50 text-slate-900 rounded-md py-1 px-1 flex items-center justify-center text-center shadow border border-rose-300 h-[40%]">
          <span className={`uppercase font-sans ${fontSizeClass} text-slate-950 leading-tight truncate`}>
            {perfumeName}
          </span>
        </div>

        {/* Footer Details */}
        <div className="flex items-center justify-between text-[8.5px] font-sans text-rose-200 pt-0.5">
          <span className="font-medium text-rose-100">{volume}</span>
          <span className="text-[7.5px] text-rose-300/70 uppercase">{origin}</span>
          <span className="font-bold text-rose-300">{price}</span>
        </div>
      </div>
    </div>
  );
}
