import React, { useState } from 'react';
import Header from './components/Header';
import TemplateSelector from './components/TemplateSelector';
import MultiPerfumeManager from './components/MultiPerfumeManager';
import SheetControls from './components/SheetControls';
import SheetPreview from './components/SheetPreview';
import { exportSheetToPdf, exportSheetToPng, exportSingleLabelToPng } from './utils/exportHelper';

const INITIAL_ITEMS = [
  { id: '1', perfumeName: 'ROSE VANILLA', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '2', perfumeName: 'ASEEL', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '3', perfumeName: 'BLACK CURRANT', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '4', perfumeName: 'BLUE FOR MEN', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '5', perfumeName: 'GUCCI OUD', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '6', perfumeName: 'WHITE MUSK', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
];

export default function App() {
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

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100 font-sans">
      <Header
        onExportPdf={handleExportPdf}
        onExportSheetPng={handleExportSheetPng}
        onExportSinglePng={handleExportSinglePng}
        isExporting={isExporting}
        totalStickers={sheetCapacity}
      />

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
    </div>
  );
}
