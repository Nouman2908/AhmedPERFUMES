import React from 'react';

/**
 * GraphicDesignLabel
 * ─ Shows template image as full background.
 * ─ Name box: NO solid fill — the template image already has a white/cream
 *   rounded box drawn into it. We just overlay dark text inside that box.
 * ─ Bottom row (ml / price / origin): transparent — just text with shadow
 *   so it shows cleanly over the design's natural dark background.
 */
export default function GraphicDesignLabel({
  template,
  perfumeName = 'ROSE VANILLA',
  volume = '12 ml',
  price = 'M.R.P. 250/-',
  origin = 'Made in INDIA',
}) {
  const name = (perfumeName || '').trim().toUpperCase();
  const len  = name.length;

  // Font size responsive to name length using container-query height (cqh)
  let nameFontSize = '13.5cqh';
  if (len > 24)      nameFontSize = '7.5cqh';
  else if (len > 18) nameFontSize = '9.2cqh';
  else if (len > 14) nameFontSize = '10.8cqh';
  else if (len > 10) nameFontSize = '12.2cqh';

  const box    = template?.boxBounds    || { left: 41.5, top: 35.5, width: 52,   height: 28 };
  const bottom = template?.bottomBounds || { left: 40.5, top: 68.5, width: 54,   height: 26 };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        userSelect: 'none',
        backgroundColor: template?.bgColor || '#013D26',
        fontFamily: 'Arial, Helvetica, sans-serif',
        containerType: 'size',
      }}
    >
      {/* ── Full background artwork image ── */}
      <img
        src={template?.image}
        alt={template?.name || 'Perfume Label'}
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', height: '100%',
          objectFit: 'fill',
          pointerEvents: 'none',
          display: 'block',
        }}
        loading="eager"
      />

      {/* ── 1. PERFUME NAME — overlaid on the image's existing white/cream box ── */}
      {/* NO backgroundColor — the image already has the white rounded box there */}
      <div
        style={{
          position: 'absolute',
          left:   `${box.left}%`,
          top:    `${box.top}%`,
          width:  `${box.width}%`,
          height: `${box.height}%`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 4%',
          boxSizing: 'border-box',
          overflow: 'hidden',
          zIndex: 5,
        }}
      >
        <span
          style={{
            color: template?.bgColor === '#FFFFFF' ? (template?.nameTextColor || '#1F242D') : '#0A0A0A',
            fontWeight: template?.nameFontWeight || 700,
            fontSize: nameFontSize,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            textAlign: 'center',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: '100%',
          }}
        >
          {name || 'PERFUME NAME'}
        </span>
      </div>

      {/* ── 2. BOTTOM ROW — volume | price + origin ── */}
      {/* Transparent: text sits over the design's own dark background */}
      {!template?.nameOnly && (
      <div
        style={{
          position: 'absolute',
          left:   `${bottom.left}%`,
          top:    `${bottom.top}%`,
          width:  `${bottom.width}%`,
          height: `${bottom.height}%`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'stretch',
          padding: '0 2%',
          boxSizing: 'border-box',
          zIndex: 6,
        }}
      >
        {/* Line 1: Volume | Separator | Price */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '8.5cqh',
            lineHeight: 1,
            marginBottom: '2cqh',
          }}
        >
          <span
            style={{
              color: template?.volumeColor || '#FFFFFF',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              textShadow: '0 1px 3px rgba(0,0,0,0.9)',
            }}
          >
            {volume || '12 ml'}
          </span>

          <span
            style={{
              color: template?.priceColor || '#E6C875',
              fontSize: '7cqh',
              margin: '0 3px',
              textShadow: '0 1px 3px rgba(0,0,0,0.8)',
            }}
          >
            |
          </span>

          <span
            style={{
              color: template?.priceColor || '#E6C875',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              textShadow: '0 1px 3px rgba(0,0,0,0.9)',
            }}
          >
            {price || 'M.R.P. 250/-'}
          </span>
        </div>

        {/* Line 2: Origin */}
        <div
          style={{
            textAlign: 'center',
            fontSize: '6.5cqh',
            color: template?.originColor || '#96C2AC',
            lineHeight: 1,
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
            textShadow: '0 1px 3px rgba(0,0,0,0.9)',
          }}
        >
          — {origin || 'Made in INDIA'} —
        </div>
      </div>
      )}
    </div>
  );
}
