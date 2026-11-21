import React, { useState } from 'react';
import Header from './components/Header';
import TemplateSelector from './components/TemplateSelector';
import MultiPerfumeManager from './components/MultiPerfumeManager';
import SheetControls from './components/SheetControls';
import SheetPreview from './components/SheetPreview';
import NikkahStickerEditor from './components/NikkahStickerEditor';
import NikkahSheetPreview from './components/NikkahSheetPreview';
import { exportSheetToPdf, exportSheetToPng, exportSingleLabelToPng } from './utils/exportHelper';
import { exportNikkahSheetToPdf, exportNikkahSheetToPng, exportNikkahSingleToPng } from './utils/nikkahExportHelper';

const INITIAL_ITEMS = [
  { id: '1', perfumeName: 'ROSE VANILLA', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '2', perfumeName: 'ASEEL', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '3', perfumeName: 'BLACK CURRANT', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '4', perfumeName: 'BLUE FOR MEN', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '5', perfumeName: 'GUCCI OUD', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '6', perfumeName: 'WHITE MUSK', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
];

export default function App() {
  // === APP MODE: 'perfume' or 'nikkah' ===
  const [appMode, setAppMode] = useState('perfume');

  const [selectedTemplateId, setSelectedTemplateId] = useState('emerald-filigree');
  const [perfumeItems, setPerfumeItems] = useState(INITIAL_ITEMS);

  // Global Bottle Size & Price customizers
  const [globalPrice, setGlobalPrice] = useState('M.R.P. 250/-');
  const [globalVolume, setGlobalVolume] = useState('12 ml');

  // Brand Info
  const [globalBrand, setGlobalBrand] = useState('AHMED');
  const [globalArabicBrand, setGlobalArabicBrand] = useState('احمد');
  const [globalTagline, setGlobalTagline] = useState('Our Fragrance Your Identity');
  const [globalOrigin, setGlobalOrigin] = useState('Made in INDIA');

  // Grid layout
  const [presetId, setPresetId] = useState('6x21');
  const [cols, setCols] = useState(6);
  const [rows, setRows] = useState(21);
  const [gapXMm, setGapXMm] = useState(0);
  const [gapYMm, setGapYMm] = useState(0);

  // === NIKKAH STICKER STATE ===
  const [groomInitial, setGroomInitial] = useState('Z');
  const [brideInitial, setBrideInitial] = useState('S');
  const [nikkahDate, setNikkahDate] = useState('2026-11-26');
  const [stickerQuantity, setStickerQuantity] = useState(1);
  const [stickerSizePreset, setStickerSizePreset] = useState('3.5x3.5');

  const [isExporting, setIsExporting] = useState(false);

  const sheetCapacity = cols * rows;

  const globalSettings = {
    brandName: globalBrand,
    arabicBrand: globalArabicBrand,
    tagline: globalTagline,
    origin: globalOrigin,
    volume: globalVolume,
    price: globalPrice,
  };

  const handlePresetChange = (preset) => {
    setPresetId(preset.id);
    setCols(preset.cols);
    setRows(preset.rows);
  };

  const handleGlobalConfigChange = (field, value) => {
    if (field === 'globalBrand') setGlobalBrand(value);
    if (field === 'globalArabicBrand') setGlobalArabicBrand(value);
    if (field === 'globalTagline') setGlobalTagline(value);
    if (field === 'globalOrigin') setGlobalOrigin(value);
  };

  // === EXPORT HANDLERS ===
  const handleExportPdf = async () => {
    setIsExporting(true);
    try {
      await exportSheetToPdf({
        perfumeItems,
        globalSettings,
        cols,
        rows,
        gapXMm: gapXMm,
        gapYMm: gapYMm,
        templateId: selectedTemplateId,
        filename: `Ahmed_Perfumes_${selectedTemplateId}_12x18.pdf`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportSheetPng = async () => {
    setIsExporting(true);
    try {
      await exportSheetToPng({
        perfumeItems,
        globalSettings,
        cols,
        rows,
        gapXMm: Math.max(0.5, gapXMm),
        gapYMm: Math.max(0.5, gapYMm),
        templateId: selectedTemplateId,
        filename: `Ahmed_Perfumes_${selectedTemplateId}_Sheet.png`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportSinglePng = async () => {
    setIsExporting(true);
    try {
      await exportSingleLabelToPng({
        perfumeItems,
        globalSettings,
        templateId: selectedTemplateId,
        filename: `Ahmed_Perfumes_${selectedTemplateId}_Label.png`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  // === NIKKAH EXPORT HANDLERS ===
  const handleNikkahExportPdf = async () => {
    setIsExporting(true);
    try {
      await exportNikkahSheetToPdf({
        groomInitial,
        brideInitial,
        nikkahDate,
        stickerSizePreset,
        filename: `Nikkah_${groomInitial}_${brideInitial}_${stickerSizePreset}_12x18.pdf`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleNikkahExportPng = async () => {
    setIsExporting(true);
    try {
      await exportNikkahSheetToPng({
        groomInitial,
        brideInitial,
        nikkahDate,
        stickerSizePreset,
        filename: `Nikkah_${groomInitial}_${brideInitial}_${stickerSizePreset}_Sheet.png`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleNikkahSinglePng = async () => {
    setIsExporting(true);
    try {
      await exportNikkahSingleToPng({
        groomInitial,
        brideInitial,
        nikkahDate,
        filename: `Nikkah_Sticker_${groomInitial}_${brideInitial}_Single.png`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100 font-sans">
      <Header
        onExportPdf={appMode === 'perfume' ? handleExportPdf : handleNikkahExportPdf}
        onExportSheetPng={appMode === 'perfume' ? handleExportSheetPng : handleNikkahExportPng}
        onExportSinglePng={appMode === 'perfume' ? handleExportSinglePng : handleNikkahSinglePng}
        isExporting={isExporting}
        totalStickers={sheetCapacity}
        appMode={appMode}
      />

      {/* === STUDIO CATEGORY NAVIGATION === */}
      <div className="max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5">
        <div className="flex items-center gap-1.5 bg-[#111622] border border-slate-800 rounded-xl p-1 w-fit shadow-md">
          <button
            onClick={() => setAppMode('perfume')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              appMode === 'perfume'
                ? 'bg-[#C9A84C] text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <span>Perfume Bottle Labels</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
              appMode === 'perfume' ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
            }`}>
              126
            </span>
          </button>
          <button
            onClick={() => setAppMode('nikkah')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              appMode === 'nikkah'
                ? 'bg-[#C9A84C] text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <span>Nikkah Pouch Stickers</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
              appMode === 'nikkah' ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
            }`}>
              104
            </span>
          </button>
        </div>
      </div>

      {/* === PERFUME LABELS MODE === */}
      {appMode === 'perfume' && (
        <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Controls & Template Selection */}
          <div className="lg:col-span-5 space-y-5">
            {/* Template Gallery */}
            <TemplateSelector
              selectedTemplateId={selectedTemplateId}
              onSelectTemplate={setSelectedTemplateId}
            />

            {/* Perfume Items & Bottle Size / Price customizer */}
            <MultiPerfumeManager
              perfumeItems={perfumeItems}
              onPerfumeItemsChange={setPerfumeItems}
              globalPrice={globalPrice}
              globalVolume={globalVolume}
              onGlobalPriceChange={setGlobalPrice}
              onGlobalVolumeChange={setGlobalVolume}
              globalBrand={globalBrand}
              globalArabicBrand={globalArabicBrand}
              globalTagline={globalTagline}
              globalOrigin={globalOrigin}
              onGlobalConfigChange={handleGlobalConfigChange}
              sheetCapacity={sheetCapacity}
            />

            {/* Sheet Grid Settings */}
            <SheetControls
              presetId={presetId}
              onPresetChange={handlePresetChange}
              cols={cols}
              rows={rows}
              onColsChange={setCols}
              onRowsChange={setRows}
              gapXMm={gapXMm}
              onGapXChange={setGapXMm}
              gapYMm={gapYMm}
              onGapYChange={setGapYMm}
            />
          </div>

          {/* Right: Live Preview */}
          <div className="lg:col-span-7">
            <SheetPreview
              perfumeItems={perfumeItems}
              selectedTemplateId={selectedTemplateId}
              globalBrand={globalBrand}
              globalArabicBrand={globalArabicBrand}
              globalTagline={globalTagline}
              globalOrigin={globalOrigin}
              cols={cols}
              rows={rows}
              gapXMm={gapXMm}
              gapYMm={gapYMm}
            />
          </div>
        </main>
      )}

      {/* === NIKKAH POUCH STICKER MODE === */}
      {appMode === 'nikkah' && (
        <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Nikkah Sticker Controls */}
          <div className="lg:col-span-5 space-y-5">
            <NikkahStickerEditor
              groomInitial={groomInitial}
              brideInitial={brideInitial}
              nikkahDate={nikkahDate}
              stickerQuantity={stickerQuantity}
              stickerSizePreset={stickerSizePreset}
              onGroomInitialChange={setGroomInitial}
              onBrideInitialChange={setBrideInitial}
              onNikkahDateChange={setNikkahDate}
              onStickerQuantityChange={setStickerQuantity}
              onStickerSizePresetChange={setStickerSizePreset}
            />
          </div>

          {/* Right: Nikkah Sticker Preview */}
          <div className="lg:col-span-7">
            <NikkahSheetPreview
              groomInitial={groomInitial}
              brideInitial={brideInitial}
              nikkahDate={nikkahDate}
              stickerSizePreset={stickerSizePreset}
              onExportPdf={handleNikkahExportPdf}
              onExportPng={handleNikkahExportPng}
              onExportSinglePng={handleNikkahSinglePng}
              isExporting={isExporting}
            />
          </div>
        </main>
      )}
    </div>
  );
}
