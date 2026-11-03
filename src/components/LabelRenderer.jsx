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

export default function LabelRenderer({ templateId = 'emerald-filigree', ...props }) {
  // Check if it's one of the 8 graphic templates
  const graphic = GRAPHIC_TEMPLATES.find((t) => t.id === templateId);
  if (graphic) {
    return <GraphicDesignLabel template={graphic} {...props} />;
  }

  // Otherwise check classic vector templates
  const classic = CLASSIC_TEMPLATES.find((t) => t.id === templateId) || CLASSIC_TEMPLATES[0];
  const Component = classic.component;
  return <Component {...props} />;
}
