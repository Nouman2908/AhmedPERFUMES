import React from 'react';

/**
 * NikkahStickerPreview
 * Renders the circular Nikkah Mubarak sticker in pristine 1024×1024 quality.
 * Default: Pure, untouched 3D master artwork (zero patches, zero degradation).
 * Custom mode: Seamlessly overlays new initials/date while preserving the
 * surrounding golden filigree and dome artwork.
 */
export default function NikkahStickerPreview({
  groomInitial = 'Z',
  brideInitial = 'S',
  nikkahDate = '2026-11-26',
  sizePx = 300,
  useCustomOverlay = false,
}) {
  // Check if initials/date match the original master artwork
  const isOriginalArtwork =
    !useCustomOverlay &&
    groomInitial.trim().toUpperCase() === 'Z' &&
    brideInitial.trim().toUpperCase() === 'S' &&
    (!nikkahDate || nikkahDate === '2026-11-26');

  // Format date as "DD | MM | YYYY"
  let dateDisplay = '26 | 11 | 2026';
  if (nikkahDate) {
    const d = new Date(nikkahDate + 'T00:00:00');
    if (!isNaN(d.getTime())) {
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const yyyy = d.getFullYear();
      dateDisplay = `${dd} | ${mm} | ${yyyy}`;
    }
  }

  return (
    <div
      style={{
        width: sizePx,
        height: sizePx,
        borderRadius: '50%',
        overflow: 'hidden',
        position: 'relative',
        userSelect: 'none',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(201, 168, 76, 0.4)',
        flexShrink: 0,
        backgroundColor: '#FFFFFF',
      }}
      className="group"
    >
      {/* ── 1. Pristine Full-Resolution 1024×1024 Master Artwork ── */}
      <img
        src="/nikkah/nikkah-mubarak-sticker.jpg"
        alt="Nikkah Mubarak Sticker"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'absolute',
          top: 0,
          left: 0,
          display: 'block',
          pointerEvents: 'none',
          imageRendering: 'auto',
        }}
        loading="eager"
      />

      {/* ── 2. Custom Typography Overlay (ONLY when initials or date are changed) ── */}
      {!isOriginalArtwork && (
        <>
          {/* Couple Initials Overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: '22%',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: sizePx * 0.015,
              zIndex: 10,
              background: '#FFFFFF',
              padding: `0 ${sizePx * 0.04}px`,
              borderRadius: '999px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
              lineHeight: 1,
            }}
          >
            <span
              style={{
                fontSize: sizePx * 0.13,
                fontWeight: 900,
                color: '#0A0A0A',
                fontFamily: "'Playfair Display', Georgia, serif",
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              {groomInitial || 'Z'}
            </span>
            <span
              style={{
                fontSize: sizePx * 0.09,
                color: '#C71B29',
                lineHeight: 1,
                padding: `0 ${sizePx * 0.005}px`,
                display: 'inline-block',
                transform: 'translateY(-1px)',
              }}
            >
              ❤
            </span>
            <span
              style={{
                fontSize: sizePx * 0.13,
                fontWeight: 900,
                color: '#0A0A0A',
                fontFamily: "'Playfair Display', Georgia, serif",
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              {brideInitial || 'S'}
            </span>
          </div>

          {/* Date Pill Overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: '10.2%',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: sizePx * 0.05,
              fontWeight: 800,
              color: '#0A0A0A',
              fontFamily: "'Cinzel', 'Georgia', serif",
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
              zIndex: 10,
              background: '#FFFFFF',
              padding: `1px ${sizePx * 0.035}px`,
              borderRadius: '999px',
              lineHeight: 1.15,
            }}
          >
            {dateDisplay}
          </div>
        </>
      )}

      {/* Subtle Circular Highlight Rim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          pointerEvents: 'none',
          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.4)',
        }}
      />
    </div>
  );
}
