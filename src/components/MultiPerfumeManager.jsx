import React from 'react';
import { Plus, Trash2, Sparkles, CheckCircle2, Tag, DollarSign } from 'lucide-react';

const QUICK_NAMES = [
  'AL HAMD', 'ASEEL', 'BLACK CURRANT', 'BLUE FOR MEN',
  'CHOCOLATE MUSK', 'COOL WATER WOMEN', 'CR7', 'DEEDS GREEN',
  'DOUBLE APPLE ALMAS', 'FAWAKEH ZAM ZAM', 'GREEN MUSK', 'LABBAIK',
  'LAMSA', 'LAVENDER', 'MUKHALLAT GOLD', 'MUSK JOVAN',
  'OUD AL ARAB', 'OUD TAIF', 'OUD VIOLET', 'ROYAL PROPHECY',
  'SHAI OUD', 'SHANAYA GOLD', 'SIGNATURE', 'SULTAN',
  'SWEET DREAM', 'WHITE MUSK', 'WHITE OUD ECO', 'NOORA',
  'GUCCI FLORA', 'GUCCI GUILTY', 'GUCCI OUD', 'KASHISH',
  'ARMANI SI', 'BAKHOOR', 'SABAYA', 'AMIRAL OUD',
  'JANNATUL FIRDAUS', 'PURPLE OUD', 'DOVE', 'ROYAL BLACK',
  'WHITE OUD', 'ROSE VANILLA', 'SILVER', 'HAIRE ASWAD',
  'MUSK AL RIJALI',
];

const BOTTLE_SIZES = ['6 ml', '8 ml', '12 ml', '25 ml', '50 ml', '100 ml'];
const PRICE_PRESETS = ['M.R.P. 199/-', 'M.R.P. 250/-', 'M.R.P. 299/-', 'M.R.P. 350/-', 'M.R.P. 500/-'];

export default function MultiPerfumeManager({
  perfumeItems,
  onPerfumeItemsChange,
  globalPrice = 'M.R.P. 250/-',
  globalVolume = '12 ml',
  onGlobalPriceChange,
  onGlobalVolumeChange,
  globalBrand,
  globalArabicBrand,
  globalTagline,
  globalOrigin,
  onGlobalConfigChange,
  sheetCapacity = 126,
}) {
  const totalAllocated = perfumeItems.reduce((sum, item) => sum + (parseInt(item.quantity) || 0), 0);

  const addItem = (name = '') => {
    onPerfumeItemsChange([
      ...perfumeItems,
      {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 4),
        perfumeName: name || 'NEW PERFUME',
        quantity: 21,
        price: globalPrice,
        volume: globalVolume,
      },
    ]);
  };

  const updateItem = (id, field, value) => {
    onPerfumeItemsChange(
      perfumeItems.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const deleteItem = (id) => {
    if (perfumeItems.length <= 1) return;
    onPerfumeItemsChange(perfumeItems.filter((item) => item.id !== id));
  };

  // Apply global price & volume to all current items
  const applyGlobalSizeAndPriceToAll = (newVol = globalVolume, newPrice = globalPrice) => {
    onPerfumeItemsChange(
      perfumeItems.map((item) => ({
        ...item,
        volume: newVol,
        price: newPrice,
      }))
    );
  };

  // Dealer preset: 6 perfumes x 21 = 126
  const setDealerPreset = () => {
    onPerfumeItemsChange([
      { id: '1', perfumeName: 'ROSE VANILLA', quantity: 21, price: globalPrice, volume: globalVolume },
      { id: '2', perfumeName: 'ASEEL', quantity: 21, price: globalPrice, volume: globalVolume },
      { id: '3', perfumeName: 'BLACK CURRANT', quantity: 21, price: globalPrice, volume: globalVolume },
      { id: '4', perfumeName: 'BLUE FOR MEN', quantity: 21, price: globalPrice, volume: globalVolume },
      { id: '5', perfumeName: 'GUCCI OUD', quantity: 21, price: globalPrice, volume: globalVolume },
      { id: '6', perfumeName: 'WHITE MUSK', quantity: 21, price: globalPrice, volume: globalVolume },
    ]);
  };

  const setSinglePreset = () => {
    onPerfumeItemsChange([
      { id: '1', perfumeName: 'ROSE VANILLA', quantity: sheetCapacity, price: globalPrice, volume: globalVolume },
    ]);
  };

  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C9A84C]" />
          Perfume & Sticker Manager
        </h2>
        <span
          className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${
            totalAllocated === sheetCapacity
              ? 'bg-slate-800 text-[#C9A84C] border-[#C9A84C]/50'
              : 'bg-slate-800 text-slate-300 border-slate-700'
          }`}
        >
          {totalAllocated} / {sheetCapacity} stickers
        </span>
      </div>

      {/* ── CUSTOMIZE BOTTLE SIZE & PRICE (GLOBAL DEFAULTS) ── */}
      <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-[#C9A84C]" />
            Bottle Size & Price Customizer
          </span>
          <button
            type="button"
            onClick={() => applyGlobalSizeAndPriceToAll()}
            className="text-[10px] text-[#C9A84C] hover:text-[#e4c264] bg-[#C9A84C]/10 border border-[#C9A84C]/30 px-2 py-0.5 rounded font-semibold transition"
            title="Update all existing items with these values"
          >
            Apply to All Items
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Bottle Size / Volume */}
          <div>
            <label className="text-[10px] font-semibold text-slate-400 block mb-1">
              Bottle Size (Volume)
            </label>
            <input
              type="text"
              value={globalVolume}
              onChange={(e) => {
                const val = e.target.value;
                onGlobalVolumeChange(val);
                applyGlobalSizeAndPriceToAll(val, globalPrice);
              }}
              placeholder="e.g. 12 ml, 6 ml, 50 ml"
              className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none"
            />
            {/* Quick Size Chips */}
            <div className="flex flex-wrap gap-1 mt-1.5">
              {BOTTLE_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    onGlobalVolumeChange(sz);
                    applyGlobalSizeAndPriceToAll(sz, globalPrice);
                  }}
                  className={`text-[9.5px] px-1.5 py-0.5 rounded border transition ${
                    globalVolume === sz
                      ? 'bg-[#C9A84C] text-slate-950 font-bold border-[#C9A84C]'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Price (M.R.P.) */}
          <div>
            <label className="text-[10px] font-semibold text-slate-400 block mb-1">
              Price (M.R.P.)
            </label>
            <input
              type="text"
              value={globalPrice}
              onChange={(e) => {
                const val = e.target.value;
                onGlobalPriceChange(val);
                applyGlobalSizeAndPriceToAll(globalVolume, val);
              }}
              placeholder="e.g. M.R.P. 250/-"
              className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-2.5 py-1.5 text-xs text-[#E6C875] font-bold focus:outline-none"
            />
            {/* Quick Price Chips */}
            <div className="flex flex-wrap gap-1 mt-1.5">
              {PRICE_PRESETS.map((pr) => (
                <button
                  key={pr}
                  type="button"
                  onClick={() => {
                    onGlobalPriceChange(pr);
                    applyGlobalSizeAndPriceToAll(globalVolume, pr);
                  }}
                  className={`text-[9.5px] px-1.5 py-0.5 rounded border transition ${
                    globalPrice === pr
                      ? 'bg-[#C9A84C] text-slate-950 font-bold border-[#C9A84C]'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {pr.replace('M.R.P. ', '')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={setDealerPreset}
          className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-[#C9A84C]/40 text-[#C9A84C] font-semibold flex items-center gap-1.5 transition"
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> 6 Items × 21 = 126
        </button>
        <button
          onClick={setSinglePreset}
          className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition"
        >
          1 Item × {sheetCapacity}
        </button>
      </div>

      {/* Items List */}
      <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
        {perfumeItems.map((item, i) => (
          <div key={item.id} className="bg-[#090D15] border border-slate-800 hover:border-slate-700 rounded-xl p-3 space-y-2 transition">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-[#C9A84C]">#{i + 1} Perfume</span>
              <button
                onClick={() => deleteItem(item.id)}
                className="text-slate-500 hover:text-red-400 p-0.5 transition"
                title="Delete item"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Perfume Name + Quantity */}
            <div className="flex gap-2">
              <div className="flex-1">
                <input
                  type="text"
                  value={(item.perfumeName || '').toUpperCase()}
                  onChange={(e) => updateItem(item.id, 'perfumeName', e.target.value.toUpperCase())}
                  placeholder="PERFUME NAME"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-2.5 py-1.5 text-xs text-white font-bold uppercase focus:outline-none"
                />
              </div>
              <div className="w-20">
                <input
                  type="number"
                  min="1"
                  max={sheetCapacity}
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, 'quantity', Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-slate-900 border border-slate-700 focus:border-[#C9A84C] rounded-lg px-2 py-1.5 text-xs text-white font-mono font-bold text-center focus:outline-none"
                  title="Sticker quantity"
                />
              </div>
            </div>

            {/* Price & Bottle Size for this item */}
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/60">
              <div>
                <label className="text-[9px] text-slate-400 block mb-0.5">Bottle Size</label>
                <input
                  type="text"
                  value={item.volume !== undefined ? item.volume : globalVolume}
                  onChange={(e) => updateItem(item.id, 'volume', e.target.value)}
                  placeholder="e.g. 12 ml"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 font-semibold focus:outline-none focus:border-[#C9A84C]"
                />
              </div>
              <div>
                <label className="text-[9px] text-slate-400 block mb-0.5">Price</label>
                <input
                  type="text"
                  value={item.price !== undefined ? item.price : globalPrice}
                  onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                  placeholder="e.g. M.R.P. 250/-"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-[#E6C875] font-semibold focus:outline-none focus:border-[#C9A84C]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add */}
      <button
        onClick={() => addItem()}
        className="w-full py-2.5 rounded-xl border border-dashed border-[#C9A84C]/50 hover:border-[#C9A84C] bg-slate-800/50 hover:bg-slate-800 text-[#C9A84C] font-semibold text-xs flex items-center justify-center gap-1.5 transition"
      >
        <Plus className="w-4 h-4" /> Add Perfume Item
      </button>

      {/* Quick add chips */}
      <div className="pt-2 border-t border-slate-800">
        <p className="text-[10px] text-slate-400 mb-1.5 font-semibold">Quick Add Fragrances (+ click to add):</p>
        <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
          {QUICK_NAMES.map((n) => (
            <button
              key={n}
              onClick={() => addItem(n)}
              className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
            >
              +{n}
            </button>
          ))}
        </div>
      </div>

      {/* Global brand settings */}
      <div className="pt-3 border-t border-slate-800 space-y-2">
        <p className="text-xs font-semibold text-slate-300">Brand & Origin Settings</p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-400 block mb-0.5">Brand (English)</label>
            <input
              type="text"
              value={globalBrand}
              onChange={(e) => onGlobalConfigChange('globalBrand', e.target.value)}
              className="w-full bg-[#090D15] border border-slate-700 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-[#C9A84C]"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-400 block mb-0.5">Arabic Calligraphy</label>
            <input
              type="text"
              value={globalArabicBrand}
              onChange={(e) => onGlobalConfigChange('globalArabicBrand', e.target.value)}
              className="w-full bg-[#090D15] border border-slate-700 rounded-lg px-2 py-1 text-xs text-white text-right focus:outline-none focus:border-[#C9A84C]"
            />
          </div>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 block mb-0.5">Origin / Subtext</label>
          <input
            type="text"
            value={globalOrigin}
            onChange={(e) => onGlobalConfigChange('globalOrigin', e.target.value)}
            className="w-full bg-[#090D15] border border-slate-700 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-[#C9A84C]"
          />
        </div>
      </div>
    </div>
  );
}
