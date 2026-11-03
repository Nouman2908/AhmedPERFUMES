import React from 'react';

/**
 * Ahmed Perfumes Sticker Preview — matches original PDF exactly
 * Left: black panel with curved right edge, احمد + scroll + AHMED + scroll
 * Right: green, tagline italic, cream name box, 12ml+price, Made in INDIA
 */
export default function AhmedClassic({
  perfumeName = 'ROSE VANILLA',
  brandName = 'AHMED',
  arabicBrand = 'احمد',
  tagline = 'Our Fragrance Your Identity',
  volume = '12 ml',
  origin = 'Made in INDIA',
  price = 'M.R.P. 250/-',
}) {
  const len = (perfumeName || '').length;
  let nmFS = '36%';
  if (len > 22) nmFS = '21%';
  else if (len > 18) nmFS = '25%';
  else if (len > 14) nmFS = '29%';
  else if (len > 10) nmFS = '32%';

  return (
    <div style={{
      width: '100%', height: '100%',
      backgroundColor: '#1A4D28',
      display: 'flex', flexDirection: 'row',
      overflow: 'hidden', boxSizing: 'border-box',
      fontFamily: 'Arial, sans-serif',
      position: 'relative',
    }}>

      {/* ── LEFT BLACK PANEL with SVG curved right edge ── */}
      <div style={{
        position: 'relative',
        width: '33%',
        height: '100%',
        flexShrink: 0,
        zIndex: 2,
      }}>
        {/* SVG for the curved black panel shape */}
        <svg
          style={{ position: 'absolute', top: 0, left: 0, width: '155%', height: '100%' }}
          preserveAspectRatio="none"
          viewBox="0 0 155 100"
        >
          {/* Black fill with bezier curved right edge */}
          <path d="M0,0 L100,0 C150,0 150,100 100,100 L0,100 Z" fill="#000000" />
          {/* Gold border on the curved edge */}
          <path d="M100,0 C150,0 150,100 100,100" fill="none" stroke="#C9A84C" strokeWidth="2.5" />
        </svg>

        {/* Text content inside the panel */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '90%', height: '100%',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          zIndex: 3,
        }}>
          {/* Arabic */}
          <div style={{ color: '#C9A84C', fontSize: '34%', fontWeight: 700, lineHeight: 1, textAlign: 'center' }}>
            {arabicBrand}
          </div>

          {/* Scroll ornament (top) */}
          <div style={{ width: '70%', height: '1px', backgroundColor: '#C9A84C', margin: '5% 0 5%' }} />

          {/* AHMED */}
          <div style={{ color: '#FFFFFF', fontSize: '28%', fontWeight: 900, letterSpacing: '0.05em', textAlign: 'center' }}>
            {brandName}
          </div>

          {/* Scroll ornament (bottom) */}
          <div style={{ width: '70%', height: '1px', backgroundColor: '#C9A84C', margin: '5% 0 0' }} />
        </div>
      </div>

      {/* ── RIGHT GREEN PANEL ── */}
      <div style={{
        flex: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '3% 3% 3% 4%',
        boxSizing: 'border-box',
        overflow: 'hidden',
        zIndex: 1,
      }}>
        {/* Tagline */}
        <div style={{
          textAlign: 'right', fontStyle: 'italic',
          fontSize: '20%', color: '#EDE8C0',
          lineHeight: 1, flexShrink: 0, marginBottom: '2%',
        }}>
          {tagline}
        </div>

        {/* Cream name box */}
        <div style={{
          flex: 1,
          backgroundColor: '#FFFFF4',
          borderRadius: '3px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '2%', boxSizing: 'border-box',
          overflow: 'hidden', marginBottom: '3%',
        }}>
          <span style={{
            color: '#0A0A0A', fontWeight: 800, fontSize: nmFS,
            textTransform: 'uppercase', letterSpacing: '0.04em',
            textAlign: 'center', lineHeight: 1.1,
            whiteSpace: 'nowrap', overflow: 'hidden',
            textOverflow: 'ellipsis', maxWidth: '100%',
          }}>
            {perfumeName}
          </span>
        </div>

        {/* Bottom line 1: 12ml + M.R.P. */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: '21%', lineHeight: 1, flexShrink: 0,
        }}>
          <span style={{ fontWeight: 700, color: '#fff' }}>{volume}</span>
          <span style={{ fontWeight: 800, color: '#F5C430' }}>{price}</span>
        </div>

        {/* Bottom line 2: Made in INDIA */}
        <div style={{
          textAlign: 'center', fontSize: '16%', color: '#AAAAAA',
          lineHeight: 1, marginTop: '1%', flexShrink: 0,
        }}>
          {origin}
        </div>
      </div>
    </div>
  );
}
