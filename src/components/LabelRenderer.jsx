import React from 'react';
import GraphicDesignLabel from './GraphicDesignLabel';
import AhmedClassic from '../templates/AhmedClassic';
import ImperialNoir from '../templates/ImperialNoir';
import VelvetRose from '../templates/VelvetRose';
import MinimalistCrystal from '../templates/MinimalistCrystal';

export const GRAPHIC_TEMPLATES = [
  {
    id: 'emerald-filigree',
    name: 'Emerald Royal Filigree',
    subtitle: 'Islamic Geometric & Floral Gold',
    badge: 'Luxury',
    image: '/designs/emerald-filigree.jpg',
    bgColor: '#013D26',
    nameTextColor: '#FFF0BA',
    nameFontWeight: 800,
    nameShadow: '0 1px 3px rgba(0,0,0,0.8)',
    priceColor: '#E6C875',
    volumeColor: '#FFFFFF',
    originColor: '#96C2AC',
    boxBounds: { left: 41.5, top: 35.5, width: 52, height: 28 },
    bottomBounds: { left: 40.5, top: 68.5, width: 54, height: 26 },
  },
  {
    id: 'imperial-onyx',
    name: 'Imperial Onyx & Gold',
    subtitle: 'Jet Black 3D Metallic Gold',
    badge: 'Bestseller',
    image: '/designs/imperial-onyx.jpg',
    bgColor: '#0C0D10',
    nameTextColor: '#FDE495',
    nameFontWeight: 800,
    nameShadow: '0 1px 3px rgba(0,0,0,0.9)',
    priceColor: '#E6C875',
    volumeColor: '#FFFFFF',
    originColor: '#C4A860',
    boxBounds: { left: 41.5, top: 34, width: 55, height: 30 },
    bottomBounds: { left: 40.5, top: 68.5, width: 56, height: 27 },
  },
  {
    id: 'velvet-burgundy',
    name: 'Velvet Burgundy & Gold',
    subtitle: 'Royal Wine Floral Flourish',
    badge: 'Royal',
    image: '/designs/velvet-burgundy.jpg',
    bgColor: '#38000D',
    nameTextColor: '#FDE8A6',
    nameFontWeight: 800,
    nameShadow: '0 1px 3px rgba(0,0,0,0.8)',
    priceColor: '#E6C875',
    volumeColor: '#FFFFFF',
    originColor: '#D4AF37',
    boxBounds: { left: 42.5, top: 37, width: 49.5, height: 28 },
    bottomBounds: { left: 42, top: 68.5, width: 50.5, height: 26 },
  },
  {
    id: 'royal-sapphire',
    name: 'Royal Sapphire & Gold',
    subtitle: 'Deep Midnight Navy & Gold',
    badge: 'Premium',
    image: '/designs/royal-sapphire.jpg',
    bgColor: '#0A182F',
    nameTextColor: '#FDE495',
    nameFontWeight: 800,
    nameShadow: '0 1px 3px rgba(0,0,0,0.85)',
    priceColor: '#E6C875',
    volumeColor: '#FFFFFF',
    originColor: '#98B4D4',
    boxBounds: { left: 40.5, top: 33, width: 56, height: 31 },
    bottomBounds: { left: 39.5, top: 68.5, width: 57.5, height: 27 },
  },
  {
    id: 'ahmed-royal-ivory',
    name: 'Ahmed Royal Ivory & Gold',
    subtitle: 'Classic White & Gold Crest',
    badge: 'New',
    image: '/designs/ahmed-royal-ivory.jpg',
    bgColor: '#FFFFFF',
    nameTextColor: '#1F242D',
    nameFontWeight: 700,
    nameShadow: 'none',
    priceColor: '#1F242D',
    volumeColor: '#1F242D',
    originColor: '#1F242D',
    coverBakedText: false,
    nameOnly: true,
    boxBounds: { left: 44, top: 28.5, width: 52, height: 30 },
    bottomBounds: { left: 44, top: 65, width: 52, height: 28 },
  },
];

export const CLASSIC_TEMPLATES = [
  { id: 'ahmed-classic', name: 'Ahmed Classic (Green & Gold)', subtitle: 'Original Vector Sheet', component: AhmedClassic },
  { id: 'imperial-noir', name: 'Imperial Noir (Black & Gold)', subtitle: 'Geometric Vector', component: ImperialNoir },
  { id: 'velvet-rose', name: 'Velvet Rose (Burgundy & Gold)', subtitle: 'Vector Luxury', component: VelvetRose },
  { id: 'minimalist-crystal', name: 'Minimalist Crystal (Monochrome)', subtitle: 'Clean Vector', component: MinimalistCrystal },
];

export const TEMPLATES = [
  ...GRAPHIC_TEMPLATES,
  ...CLASSIC_TEMPLATES,
];

function CustomGalleryBackgroundLabel({
  galleryConfig,
  perfumeName = 'ROSE VANILLA',
  volume = '12 ml',
  price = 'M.R.P. 250/-',
  origin = 'Made in INDIA',
}) {
  const {
    image,
    textMode = 'name-only',
    textColor = '#1F242D',
    fontScale = 1.0,
    boxX = 70,
    boxY = 43.5,
    boxWidth = 51,
  } = galleryConfig;
  const name = (perfumeName || '').trim().toUpperCase();
  const len = name.length;

  // Consistent size using container query height (cqh) so text scales automatically with sticker size
  const baseCqh = (textMode === 'full-label' ? 14 : 15.5) * fontScale;
  let nameFontSize = `${baseCqh.toFixed(1)}cqh`;
  if (len > 22) nameFontSize = `${(baseCqh * 0.56).toFixed(1)}cqh`;
  else if (len > 17) nameFontSize = `${(baseCqh * 0.68).toFixed(1)}cqh`;
  else if (len > 13) nameFontSize = `${(baseCqh * 0.80).toFixed(1)}cqh`;
  else if (len > 10) nameFontSize = `${(baseCqh * 0.90).toFixed(1)}cqh`;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        userSelect: 'none',
        backgroundColor: '#FFFFFF',
        fontFamily: 'Arial, Helvetica, sans-serif',
        containerType: 'size',
      }}
    >
      <img
        src={image}
        alt="Custom Label"
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'fill',
          pointerEvents: 'none',
          display: 'block',
        }}
      />

      {/* Name Box */}
      <div
        style={{
          position: 'absolute',
          left: `${boxX}%`,
          top: `${boxY}%`,
          width: `${boxWidth}%`,
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 5,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            color: textColor,
            fontWeight: 700,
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

        {textMode === 'full-label' && (
          <div
            style={{
              width: '100%',
              marginTop: '4cqh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2cqh',
            }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '8cqh',
                fontWeight: 700,
                color: '#111111',
                lineHeight: 1,
              }}
            >
              <span>{volume || '12 ml'}</span>
              <span>|</span>
              <span>{price || 'M.R.P. 250/-'}</span>
            </div>
            <div
              style={{
                fontSize: '6.5cqh',
                color: '#333333',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              — {origin || 'Made in INDIA'} —
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LabelRenderer({ templateId = 'emerald-filigree', galleryConfig = null, ...props }) {
  // Custom uploaded background overrides template background
  if (galleryConfig?.image && galleryConfig.applyMode === 'background') {
    return <CustomGalleryBackgroundLabel galleryConfig={galleryConfig} {...props} />;
  }

  const graphic = GRAPHIC_TEMPLATES.find((t) => t.id === templateId);
  const classic = CLASSIC_TEMPLATES.find((t) => t.id === templateId) || CLASSIC_TEMPLATES[0];
  const ClassicComponent = classic.component;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {graphic ? (
        <GraphicDesignLabel template={graphic} {...props} />
      ) : (
        <ClassicComponent {...props} />
      )}

      {/* Logo / Overlay mode */}
      {galleryConfig?.image && galleryConfig.applyMode === 'overlay' && (
        <img
          src={galleryConfig.image}
          alt="Logo Overlay"
          draggable={false}
          style={{
            position: 'absolute',
            left: `${galleryConfig.boxX ?? 18}%`,
            top: `${galleryConfig.boxY ?? 50}%`,
            width: `${Math.min(60, galleryConfig.boxWidth ?? 26)}%`,
            maxHeight: '75%',
            transform: 'translate(-50%, -50%)',
            objectFit: 'contain',
            pointerEvents: 'none',
            zIndex: 15,
            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.45))',
          }}
        />
      )}
    </div>
  );
}
