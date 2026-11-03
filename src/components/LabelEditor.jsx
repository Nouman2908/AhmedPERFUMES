import React from 'react';
import { TEMPLATES } from './LabelRenderer';
import { Type, Tag, DollarSign, Sparkles, Layers, List, AlignCenter } from 'lucide-react';

const QUICK_PERFUME_NAMES = [
  'ROSE VANILLA',
  'ASEEL',
  'BLACK CURRANT',
  'BLUE FOR MEN',
  'CHOCOLATE MUSK',
  'COOL WATER WOMEN',
  'CR7',
  'DEEDS GREEN',
  'DOUBLE APPLE ALMAS',
  'FAWAKEH ZAM ZAM',
  'GREEN MUSK',
  'LABBAIK',
  'LAMSA',
  'LAVENDER',
  'MUKHALLAT GOLD',
  'MUSK JOVAN',
  'OUD AL ARAB',
  'OUD TAIF',
  'OUD VIOLET',
  'ROYAL PROPHECY',
  'SHAI OUD',
  'SHANAYA GOLD',
  'SIGNATURE',
  'SULTAN',
  'SWEET DREAM',
  'WHITE MUSK',
  'WHITE OUD ECO',
  'NOORA',
  'GUCCI FLORA',
  'GUCCI GUILTY',
  'KASHISH',
  'ARMANI SÌ',
  'BAKHOOR',
  'SABAYA',
  'AMIRAL OUD',
  'JANNATUL FIRDAUS',
  'PURPLE OUD',
  'DOVE',
  'ROYAL BLACK',
  'WHITE OUD'
];

export default function LabelEditor({
  labelData,
  onChange,
  templateId,
  onTemplateChange,
  showNumber,
  onShowNumberChange,
  borderRadius,
  onBorderRadiusChange,
}) {
  const handleChange = (field, value) => {
    onChange({ ...labelData, [field]: value });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-6 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-slate-100 flex items-center gap-2 font-serif">
          <Sparkles className="w-4 h-4 text-gold-400" />
          Label Customizer
        </h2>
        <span className="text-[11px] text-slate-400 font-mono bg-slate-800 px-2 py-0.5 rounded">
          Live Sync
        </span>
      </div>

      {/* Template Selector */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-gold-400" />
          Select Design Style (4 Luxury Designs)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => onTemplateChange(t.id)}
              className={`text-left p-2.5 rounded-xl border text-xs font-medium transition flex flex-col justify-between ${
                templateId === t.id
                  ? 'bg-gold-500/15 border-gold-500 text-gold-300 shadow-sm'
                  : 'bg-slate-850 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <span className="font-semibold">{t.name.split(' (')[0]}</span>
              <span className="text-[10px] text-slate-500">{t.name.split(' (')[1]?.replace(')', '')}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Text Customization Inputs */}
      <div className="space-y-4">
        {/* Perfume Name */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-gold-400" />
              Perfume Name (Center White Box)
            </label>
            <span className="text-[10px] text-slate-500">Auto font resize</span>
          </div>
          <input
            type="text"
            value={labelData.perfumeName}
            onChange={(e) => handleChange('perfumeName', e.target.value)}
            placeholder="e.g. ROSE VANILLA"
            className="w-full bg-slate-950 border border-slate-700 focus:border-gold-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-gold-500 transition font-sans font-bold"
          />

          {/* Quick Select Chips */}
          <div className="mt-2 space-y-1">
            <span className="text-[10px] text-slate-500 flex items-center gap-1 font-medium">
              <List className="w-3 h-3 text-slate-400" /> Quick Presets (Click to set):
            </span>
            <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pr-1">
              {QUICK_PERFUME_NAMES.map((name) => (
                <button
                  key={name}
                  onClick={() => handleChange('perfumeName', name)}
                  className={`text-[10px] px-2 py-0.5 rounded-md border transition ${
                    labelData.perfumeName === name
                      ? 'bg-gold-500 text-slate-950 font-bold border-gold-400'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price & Size Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1">
              <DollarSign className="w-3.5 h-3.5 text-gold-400" />
              Price (M.R.P.)
            </label>
            <input
              type="text"
              value={labelData.price}
              onChange={(e) => handleChange('price', e.target.value)}
              placeholder="e.g. M.R.P. 250/-"
              className="w-full bg-slate-950 border border-slate-700 focus:border-gold-500 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-gold-500 transition"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1">
              <Tag className="w-3.5 h-3.5 text-gold-400" />
              Size / Volume
            </label>
            <input
              type="text"
              value={labelData.volume}
              onChange={(e) => handleChange('volume', e.target.value)}
              placeholder="e.g. 12 ml"
              className="w-full bg-slate-950 border border-slate-700 focus:border-gold-500 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-gold-500 transition"
            />
          </div>
        </div>

        {/* Brand Name & Arabic Calligraphy */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 mb-1 block">
              Brand Name (English)
            </label>
            <input
              type="text"
              value={labelData.brandName}
              onChange={(e) => handleChange('brandName', e.target.value)}
              placeholder="AHMED"
              className="w-full bg-slate-950 border border-slate-700 focus:border-gold-500 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-gold-500 transition"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 mb-1 block">
              Brand Calligraphy (Arabic)
            </label>
            <input
              type="text"
              value={labelData.arabicBrand}
              onChange={(e) => handleChange('arabicBrand', e.target.value)}
              placeholder="احمد"
              className="w-full bg-slate-950 border border-slate-700 focus:border-gold-500 rounded-xl px-3 py-2 text-xs text-slate-100 font-arabic focus:outline-none focus:ring-1 focus:ring-gold-500 transition text-right"
            />
          </div>
        </div>

        {/* Tagline & Origin */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 mb-1 block">
              Tagline
            </label>
            <input
              type="text"
              value={labelData.tagline}
              onChange={(e) => handleChange('tagline', e.target.value)}
              placeholder="Our Fragrance Your Identity"
              className="w-full bg-slate-950 border border-slate-700 focus:border-gold-500 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-gold-500 transition"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 mb-1 block">
              Origin / Subtext
            </label>
            <input
              type="text"
              value={labelData.origin}
              onChange={(e) => handleChange('origin', e.target.value)}
              placeholder="Made in INDIA"
              className="w-full bg-slate-950 border border-slate-700 focus:border-gold-500 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-gold-500 transition"
            />
          </div>
        </div>
      </div>

      {/* Advanced Sticker Options */}
      <div className="pt-3 border-t border-slate-800 space-y-3">
        <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
          <span>Sticker Corner Radius (Preserves in PDF)</span>
          <span className="text-[11px] text-gold-400 font-mono">{borderRadius}</span>
        </label>
        <div className="flex items-center space-x-2">
          {['0px', '4px', '8px', '12px'].map((radius) => (
            <button
              key={radius}
              onClick={() => onBorderRadiusChange(radius)}
              className={`flex-1 py-1.5 rounded-lg border text-xs font-mono transition ${
                borderRadius === radius
                  ? 'bg-gold-500 text-slate-950 font-bold border-gold-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {radius === '0px' ? 'Square (0)' : radius}
            </button>
          ))}
        </div>

        {/* Toggle Numbering */}
        <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer pt-2">
          <span>Show Sticker Index Numbers (e.g. #01, #02 as in pb2.jpeg)</span>
          <input
            type="checkbox"
            checked={showNumber}
            onChange={(e) => onShowNumberChange(e.target.checked)}
            className="w-4 h-4 rounded border-slate-700 text-gold-500 focus:ring-gold-500 bg-slate-950"
          />
        </label>
      </div>
    </div>
  );
}
