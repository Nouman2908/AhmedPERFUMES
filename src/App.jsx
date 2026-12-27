import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import TemplateSelector from './components/TemplateSelector';
import GalleryOption from './components/GalleryOption';
import StickerSizeManager, { computeOptimalSheetGrid } from './components/StickerSizeManager';
import MultiPerfumeManager from './components/MultiPerfumeManager';
import SheetControls from './components/SheetControls';
import SheetPreview from './components/SheetPreview';
import NikkahStickerEditor from './components/NikkahStickerEditor';
import NikkahSheetPreview from './components/NikkahSheetPreview';
import { exportSheetToPdf, exportSheetToPng, exportSingleLabelToPng } from './utils/exportHelper';
import { exportNikkahSheetToPdf, exportNikkahSheetToPng, exportNikkahSingleToPng } from './utils/nikkahExportHelper';
import { initSecurityGuard } from './utils/securityGuard';

const INITIAL_ITEMS = [
  { id: '1', perfumeName: 'ROSE VANILLA', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '2', perfumeName: 'ASEEL', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '3', perfumeName: 'BLACK CURRANT', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '4', perfumeName: 'BLUE FOR MEN', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '5', perfumeName: 'GUCCI OUD', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
  { id: '6', perfumeName: 'WHITE MUSK', quantity: 21, price: 'M.R.P. 250/-', volume: '12 ml' },
];

export default function App() {
  useEffect(() => initSecurityGuard(), []);

  // === APP MODE: 'perfume' or 'nikkah' ===
  const [appMode, setAppMode] = useState('perfume');
  // Mobile view switcher ('controls' | 'preview')
  const [mobileTab, setMobileTab] = useState('controls');

  const [selectedTemplateId, setSelectedTemplateId] = useState('emerald-filigree');
  const [perfumeItems, setPerfumeItems] = useState(INITIAL_ITEMS);

  // === GALLERY OPTION STATE ===
  const [galleryImages, setGalleryImages] = useState([]);
  const [activeGalleryImageId, setActiveGalleryImageId] = useState(null);
  const [galleryApplyMode, setGalleryApplyMode] = useState('background');
  const [galleryTextMode, setGalleryTextMode] = useState('name-only');
  const [galleryTextColor, setGalleryTextColor] = useState('#1F242D');
  const [galleryFontScale, setGalleryFontScale] = useState(1.0);
  const [galleryBoxPos, setGalleryBoxPos] = useState({ boxX: 70, boxY: 43.5, boxWidth: 51 });

  // === STICKER SIZE MANAGER STATE ===
  const [sizeUnit, setSizeUnit] = useState('cm');
  const [labelWidthCm, setLabelWidthCm] = useState(5.08);
  const [labelHeightCm, setLabelHeightCm] = useState(2.16);
  const [isSizeLocked, setIsSizeLocked] = useState(false);
  const [sheetOrientation, setSheetOrientation] = useState('portrait');
  const [sheetWidthMm, setSheetWidthMm] = useState(304.8);
  const [sheetHeightMm, setSheetHeightMm] = useState(457.2);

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

  const activeGalleryConfig = useMemo(() => {
    const imgObj = galleryImages.find((g) => g.id === activeGalleryImageId);
    if (!imgObj) return null;
    return {
      image: imgObj.dataUrl,
      applyMode: galleryApplyMode,
      textMode: galleryTextMode,
      textColor: galleryTextColor,
      fontScale: galleryFontScale,
      boxX: galleryBoxPos.boxX,
      boxY: galleryBoxPos.boxY,
      boxWidth: galleryBoxPos.boxWidth,
    };
  }, [galleryImages, activeGalleryImageId, galleryApplyMode, galleryTextMode, galleryTextColor, galleryFontScale, galleryBoxPos]);

  const globalSettings = {
    brandName: globalBrand,
    arabicBrand: globalArabicBrand,
    tagline: globalTagline,
    origin: globalOrigin,
    volume: globalVolume,
    price: globalPrice,
  };

  // === GALLERY HANDLERS ===
  const handleUploadGalleryImage = (newImg) => {
    setGalleryImages((prev) => [newImg, ...prev]);
    setActiveGalleryImageId(newImg.id);
  };

  const handleReplaceGalleryImage = (id, dataUrl, name) => {
    setGalleryImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, dataUrl, name: name || img.name } : img))
    );
  };

  const handleDeleteGalleryImage = (id) => {
    setGalleryImages((prev) => prev.filter((img) => img.id !== id));
    if (activeGalleryImageId === id) {
      setActiveGalleryImageId(null);
    }
  };

  // === STICKER SIZE MANAGER HANDLERS ===
  const handleOrientationChange = (nextOrientation) => {
    setSheetOrientation(nextOrientation);
    const grid = computeOptimalSheetGrid(labelWidthCm, labelHeightCm, gapXMm, gapYMm, nextOrientation);
    setCols(grid.cols);
    setRows(grid.rows);
    setSheetWidthMm(grid.sheetWmm);
    setSheetHeightMm(grid.sheetHmm);
  };

  const handleStickerSizeChange = (nextWcm, nextHcm) => {
    setLabelWidthCm(nextWcm);
    setLabelHeightCm(nextHcm);
    const grid = computeOptimalSheetGrid(nextWcm, nextHcm, gapXMm, gapYMm, sheetOrientation);
    setCols(grid.cols);
    setRows(grid.rows);
    setSheetOrientation(grid.orientation);
    setSheetWidthMm(grid.sheetWmm);
    setSheetHeightMm(grid.sheetHmm);
    setPresetId('custom');
  };

  const handleSelectBottlePreset = (preset) => {
    setLabelWidthCm(preset.widthCm);
    setLabelHeightCm(preset.heightCm);
    const targetOrientation = preset.orientation || sheetOrientation;
    if (preset.orientation) {
      setSheetOrientation(preset.orientation);
    }
    if (preset.gapXMm !== undefined) setGapXMm(preset.gapXMm);
    if (preset.gapYMm !== undefined) setGapYMm(preset.gapYMm);

    if (preset.cols && preset.rows) {
      setCols(preset.cols);
      setRows(preset.rows);
      setSheetWidthMm(targetOrientation === 'landscape' ? 457.2 : 304.8);
      setSheetHeightMm(targetOrientation === 'landscape' ? 304.8 : 457.2);
    } else {
      const grid = computeOptimalSheetGrid(preset.widthCm, preset.heightCm, gapXMm, gapYMm, targetOrientation);
      setCols(grid.cols);
      setRows(grid.rows);
      setSheetWidthMm(grid.sheetWmm);
      setSheetHeightMm(grid.sheetHmm);
    }
    setPresetId(preset.id);
  };

  const handleDailyNeedPreset = () => {
    setAppMode('perfume');
    setSelectedTemplateId('ahmed-royal-ivory');
    setLabelWidthCm(6.2);
    setLabelHeightCm(2.7);
    setCols(7);
    setRows(11);
    setSheetOrientation('landscape');
    setSheetWidthMm(457.2);
    setSheetHeightMm(304.8);
    setGapXMm(2.5);
    setGapYMm(0.5);
    setPresetId('daily-7x11');
  };

  const handleResetDefaultSize = () => {
    setLabelWidthCm(5.08);
    setLabelHeightCm(2.16);
    setCols(6);
    setRows(21);
    setSheetOrientation('portrait');
    setSheetWidthMm(304.8);
    setSheetHeightMm(457.2);
    setPresetId('6x21');
    setGapXMm(0);
    setGapYMm(0);
  };

  const handlePresetChange = (preset) => {
    setPresetId(preset.id);
    setCols(preset.cols);
    setRows(preset.rows);
    setSheetOrientation('portrait');
    setSheetWidthMm(304.8);
    setSheetHeightMm(457.2);
    setLabelWidthCm(+(30.48 / preset.cols).toFixed(2));
    setLabelHeightCm(+(45.72 / preset.rows).toFixed(2));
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
        gapXMm,
        gapYMm,
        sheetWidthMm,
        sheetHeightMm,
        templateId: selectedTemplateId,
        galleryConfig: activeGalleryConfig,
        filename: `Ahmed_Perfumes_${selectedTemplateId}_${cols}x${rows}.pdf`,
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
        gapXMm,
        gapYMm,
        sheetWidthMm,
        sheetHeightMm,
        templateId: selectedTemplateId,
        galleryConfig: activeGalleryConfig,
        filename: `Ahmed_Perfumes_${selectedTemplateId}_${cols}x${rows}_Sheet.png`,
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
        galleryConfig: activeGalleryConfig,
        labelWidthCm,
        labelHeightCm,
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
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100 font-sans select-none" data-protected="true">
      <Header
        onExportPdf={appMode === 'perfume' ? handleExportPdf : handleNikkahExportPdf}
        onExportSheetPng={appMode === 'perfume' ? handleExportSheetPng : handleNikkahExportPng}
        onExportSinglePng={appMode === 'perfume' ? handleExportSinglePng : handleNikkahSinglePng}
        isExporting={isExporting}
        totalStickers={sheetCapacity}
        appMode={appMode}
      />

      {/* === STUDIO CATEGORY NAVIGATION & MOBILE TABS === */}
      <div className="max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 bg-[#111622] border border-slate-800 rounded-xl p-1 w-fit shadow-md">
            <button
              type="button"
              onClick={() => setAppMode('perfume')}
              className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                appMode === 'perfume'
                  ? 'bg-[#C9A84C] text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <span>Perfume Bottle Labels</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                appMode === 'perfume' ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
              }`}>
                {sheetCapacity}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setAppMode('nikkah')}
              className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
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

          {/* One-Tap Daily Need Tag */}
          <button
            type="button"
            onClick={handleDailyNeedPreset}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 shadow-md active:scale-95 ${
              presetId === 'daily-7x11' && appMode === 'perfume'
                ? 'bg-[#C9A84C]/20 border-[#C9A84C] text-[#E6C875] ring-1 ring-[#C9A84C]/50'
                : 'bg-[#111622] border-slate-700 text-slate-200 hover:border-[#C9A84C] hover:text-[#E6C875]'
            }`}
            title="Apply Daily Need: 12×18 sheet, 7×11 = 77 stickers, 6.20×2.70 cm"
          >
            <span className="text-[#C9A84C]">★</span>
            <span>Daily Need: 7×11</span>
            <span className="text-[10px] font-mono bg-[#090D15] border border-slate-700 px-1.5 py-0.5 rounded text-[#C9A84C]">
              6.2×2.7 cm
            </span>
          </button>
        </div>

        {/* Mobile View Switcher (Hidden on Desktop lg+) */}
        <div className="grid grid-cols-2 gap-1.5 bg-[#111622] border border-slate-800 rounded-xl p-1 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileTab('controls')}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              mobileTab === 'controls'
                ? 'bg-[#C9A84C] text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Controls & Templates
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              mobileTab === 'preview'
                ? 'bg-[#C9A84C] text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Preview
          </button>
        </div>
      </div>

      {/* === PERFUME LABELS MODE === */}
      {appMode === 'perfume' && (
        <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Controls & Template Selection */}
          <div className={`lg:col-span-5 space-y-5 ${mobileTab === 'controls' ? 'block' : 'hidden lg:block'}`}>
            {/* Template Gallery */}
            <TemplateSelector
              selectedTemplateId={selectedTemplateId}
              onSelectTemplate={setSelectedTemplateId}
            />

            {/* Upload from Gallery Option */}
            <GalleryOption
              galleryImages={galleryImages}
              activeImageId={activeGalleryImageId}
              applyMode={galleryApplyMode}
              textMode={galleryTextMode}
              textColor={galleryTextColor}
              fontScale={galleryFontScale}
              boxX={galleryBoxPos.boxX}
              boxY={galleryBoxPos.boxY}
              boxWidth={galleryBoxPos.boxWidth}
              onUploadImage={handleUploadGalleryImage}
              onSelectImage={setActiveGalleryImageId}
              onReplaceImage={handleReplaceGalleryImage}
              onDeleteImage={handleDeleteGalleryImage}
              onRemoveFromSticker={() => setActiveGalleryImageId(null)}
              onApplyModeChange={setGalleryApplyMode}
              onTextModeChange={setGalleryTextMode}
              onTextColorChange={setGalleryTextColor}
              onFontScaleChange={setGalleryFontScale}
              onBoxPositionChange={setGalleryBoxPos}
            />

            {/* Custom Sticker Size Manager */}
            <StickerSizeManager
              unit={sizeUnit}
              labelWidthCm={labelWidthCm}
              labelHeightCm={labelHeightCm}
              isLocked={isSizeLocked}
              sheetOrientation={sheetOrientation}
              onUnitChange={setSizeUnit}
              onSizeChange={handleStickerSizeChange}
              onOrientationChange={handleOrientationChange}
              onToggleLock={() => setIsSizeLocked((prev) => !prev)}
              onSelectPreset={handleSelectBottlePreset}
              onResetDefault={handleResetDefaultSize}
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
          <div className={`lg:col-span-7 ${mobileTab === 'preview' ? 'block' : 'hidden lg:block'}`}>
            <SheetPreview
              perfumeItems={perfumeItems}
              selectedTemplateId={selectedTemplateId}
              galleryConfig={activeGalleryConfig}
              globalBrand={globalBrand}
              globalArabicBrand={globalArabicBrand}
              globalTagline={globalTagline}
              globalOrigin={globalOrigin}
              cols={cols}
              rows={rows}
              gapXMm={gapXMm}
              gapYMm={gapYMm}
              labelWidthCm={labelWidthCm}
              labelHeightCm={labelHeightCm}
              sheetOrientation={sheetOrientation}
            />
          </div>
        </main>
      )}

      {/* === NIKKAH POUCH STICKER MODE === */}
      {appMode === 'nikkah' && (
        <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Nikkah Sticker Controls */}
          <div className={`lg:col-span-5 space-y-5 ${mobileTab === 'controls' ? 'block' : 'hidden lg:block'}`}>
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
          <div className={`lg:col-span-7 ${mobileTab === 'preview' ? 'block' : 'hidden lg:block'}`}>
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

      {/* Copyright & Legal Notice Footer */}
      <footer className="border-t border-slate-800/80 bg-[#090D15] py-3 px-4 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} <strong className="text-[#C9A84C]">Ahmed Perfumes Studio</strong>. All Rights Reserved. Proprietary design &amp; print layout system — unauthorized copying, cloning, or automated modification prohibited.
      </footer>
    </div>
  );
}
