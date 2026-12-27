import React, { useRef } from 'react';
import { Image as ImageIcon, Upload, Trash2, RefreshCw, Check, X } from 'lucide-react';

/**
 * GalleryOption
 * Allows uploading custom label backgrounds or logo overlays from the device gallery,
 * configuring text placement (Name Only / Full Label, Right Golden Box / Center Box),
 * and fine-tuning position & width sliders.
 */
const TEXT_COLOR_SWATCHES = [
  { label: 'Light Dark (Recommended)', color: '#1F242D' },
  { label: 'Pure Black', color: '#000000' },
  { label: 'Royal Maroon', color: '#5C0A14' },
  { label: 'Antique Gold', color: '#9A6F18' },
  { label: 'Emerald', color: '#013D26' },
  { label: 'Royal Navy', color: '#0A182F' },
  { label: 'Pure White', color: '#FFFFFF' },
];

export default function GalleryOption({
  galleryImages = [],
  activeImageId = null,
  applyMode = 'background', // 'background' | 'overlay'
  textMode = 'name-only', // 'name-only' | 'full-label'
  textColor = '#1F242D',
  fontScale = 1.0,
  boxX = 70, // Left/Right %
  boxY = 43.5, // Up/Down %
  boxWidth = 51, // Box Width %
  onUploadImage,
  onSelectImage,
  onReplaceImage,
  onDeleteImage,
  onRemoveFromSticker,
  onApplyModeChange,
  onTextModeChange,
  onTextColorChange,
  onFontScaleChange,
  onBoxPositionChange,
}) {
  const uploadInputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const replaceTargetIdRef = useRef(null);

  const activeImage = galleryImages.find((img) => img.id === activeImageId) || null;

  const handleFileRead = (file, callback) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result;
      if (typeof dataUrl === 'string') {
        callback(dataUrl, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileRead(file, (dataUrl, name) => {
        onUploadImage({
          id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: name || 'Custom Label',
          dataUrl,
        });
      });
    }
    e.target.value = '';
  };

  const handleReplaceTrigger = (id) => {
    replaceTargetIdRef.current = id;
    replaceInputRef.current?.click();
  };

  const handleReplaceChange = (e) => {
    const file = e.target.files?.[0];
    const targetId = replaceTargetIdRef.current;
    if (file && targetId) {
      handleFileRead(file, (dataUrl, name) => {
        onReplaceImage(targetId, dataUrl, name);
      });
    }
    e.target.value = '';
  };

  return (
    <div className="bg-[#111622] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Hidden File Inputs */}
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        onChange={handleUploadChange}
        className="hidden"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        onChange={handleReplaceChange}
        className="hidden"
      />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center">
            <ImageIcon className="w-4 h-4 text-[#C9A84C]" />
          </div>
          <h2 className="text-sm font-bold text-slate-100">Gallery Option</h2>
        </div>
        <span className="text-[11px] font-mono text-slate-300 bg-slate-800/90 border border-slate-700 px-2.5 py-0.5 rounded-full">
          {galleryImages.length} {galleryImages.length === 1 ? 'image' : 'images'}
        </span>
      </div>

      {/* Upload from Gallery Button */}
      <button
        type="button"
        onClick={() => uploadInputRef.current?.click()}
        className="w-full py-2.5 px-4 rounded-xl bg-[#C9A84C] hover:bg-[#B8973E] text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition active:scale-[0.99]"
      >
        <Upload className="w-4 h-4" />
        Upload from Gallery
      </button>

      {/* Apply Mode Toggle */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-slate-300 leading-tight">
          Apply selected image as:
        </span>
        <div className="grid grid-cols-2 bg-[#090D15] border border-slate-800 rounded-xl p-1 gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onApplyModeChange('background')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              applyMode === 'background'
                ? 'bg-[#C9A84C] text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Background
          </button>
          <button
            type="button"
            onClick={() => onApplyModeChange('overlay')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition text-center leading-tight ${
              applyMode === 'overlay'
                ? 'bg-[#C9A84C] text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Logo / Overlay
          </button>
        </div>
      </div>

      {/* Active Image Placement Controls */}
      {activeImage && (
        <div className="bg-[#090D15] border border-slate-800 rounded-xl p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#C9A84C]">
              Image applied to stickers
            </span>
            <button
              type="button"
              onClick={onRemoveFromSticker}
              className="text-[11px] font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 transition"
            >
              <X className="w-3 h-3" />
              Remove from Sticker
            </button>
          </div>

          {/* Text on uploaded image */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-400">Text on uploaded image:</span>
            <div className="flex items-center bg-[#111622] border border-slate-800 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => onTextModeChange('name-only')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                  textMode === 'name-only'
                    ? 'bg-[#C9A84C] text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Name Only
              </button>
              <button
                type="button"
                onClick={() => onTextModeChange('full-label')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                  textMode === 'full-label'
                    ? 'bg-[#C9A84C] text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Full Label
              </button>
            </div>
          </div>

          {/* Box Position Presets */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onBoxPositionChange({ boxX: 70, boxY: 43.5, boxWidth: 51 })}
              className={`py-2 px-2.5 rounded-lg border text-xs font-semibold transition ${
                boxX === 70 && boxY === 43.5
                  ? 'bg-slate-800 border-[#C9A84C] text-[#E6C875]'
                  : 'bg-[#111622] border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              Right Golden Box
            </button>
            <button
              type="button"
              onClick={() => onBoxPositionChange({ boxX: 50, boxY: 50, boxWidth: 56 })}
              className={`py-2 px-2.5 rounded-lg border text-xs font-semibold transition ${
                boxX === 50 && boxY === 50
                  ? 'bg-slate-800 border-[#C9A84C] text-[#E6C875]'
                  : 'bg-[#111622] border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              Center Box
            </button>
          </div>

          {/* Font Size Slider */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-400 shrink-0">Name Size:</span>
            <div className="flex items-center gap-2 flex-1 max-w-[190px]">
              <input
                type="range"
                min="0.75"
                max="1.4"
                step="0.05"
                value={fontScale}
                onChange={(e) => onFontScaleChange?.(Number(e.target.value))}
                className="w-full accent-[#C9A84C] h-1.5 cursor-pointer"
              />
              <span className="text-[10px] font-mono text-slate-200 w-9 text-right">
                {Math.round(fontScale * 100)}%
              </span>
            </div>
          </div>

          {/* Text Color Picker & Swatches */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-xs text-slate-400">Text Color:</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {TEXT_COLOR_SWATCHES.map((sw) => {
                const isSelected = textColor.toLowerCase() === sw.color.toLowerCase();
                return (
                  <button
                    key={sw.color}
                    type="button"
                    title={sw.label}
                    onClick={() => onTextColorChange?.(sw.color)}
                    style={{ backgroundColor: sw.color }}
                    className={`w-5 h-5 rounded-full border transition ${
                      isSelected
                        ? 'ring-2 ring-[#C9A84C] ring-offset-1 ring-offset-[#090D15] border-white scale-110'
                        : 'border-slate-600 hover:scale-105'
                    }`}
                  />
                );
              })}
              <label
                className="flex items-center gap-1 bg-[#111622] border border-slate-700 hover:border-[#C9A84C] rounded-lg px-1.5 py-0.5 cursor-pointer"
                title="Pick Custom Color"
              >
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => onTextColorChange?.(e.target.value)}
                  className="w-4 h-4 bg-transparent border-0 p-0 cursor-pointer"
                />
                <span className="text-[10px] font-mono text-slate-300 uppercase">{textColor}</span>
              </label>
            </div>
          </div>

          {/* 3 Fine-Tuning Sliders */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                <span>Left/Right</span>
                <span className="font-mono text-slate-200">{boxX}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="1"
                value={boxX}
                onChange={(e) => onBoxPositionChange({ boxX: Number(e.target.value), boxY, boxWidth })}
                className="w-full accent-[#C9A84C] h-1.5 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                <span>Up/Down</span>
                <span className="font-mono text-slate-200">{boxY}%</span>
              </div>
              <input
                type="range"
                min="15"
                max="85"
                step="1"
                value={boxY}
                onChange={(e) => onBoxPositionChange({ boxX, boxY: Number(e.target.value), boxWidth })}
                className="w-full accent-[#C9A84C] h-1.5 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                <span>Box Width</span>
                <span className="font-mono text-slate-200">{boxWidth}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="90"
                step="1"
                value={boxWidth}
                onChange={(e) => onBoxPositionChange({ boxX, boxY, boxWidth: Number(e.target.value) })}
                className="w-full accent-[#C9A84C] h-1.5 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Uploaded Images Thumbnail Grid */}
      {galleryImages.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
          {galleryImages.map((img) => {
            const isInUse = img.id === activeImageId;
            return (
              <div
                key={img.id}
                className={`rounded-xl overflow-hidden border transition bg-[#090D15] ${
                  isInUse
                    ? 'border-[#C9A84C] ring-1 ring-[#C9A84C]/50 shadow-lg'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Clickable Image Preview */}
                <button
                  type="button"
                  onClick={() => onSelectImage(img.id)}
                  className="relative w-full aspect-[1.6/1] block overflow-hidden group"
                >
                  <img
                    src={img.dataUrl}
                    alt={img.name}
                    draggable={false}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  {isInUse ? (
                    <span className="absolute top-1.5 left-1.5 bg-[#C9A84C] text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow flex items-center gap-1">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                      In Use
                    </span>
                  ) : (
                    <span className="absolute top-1.5 left-1.5 bg-black/70 text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                      Use
                    </span>
                  )}
                </button>

                {/* Replace / Delete Bar */}
                <div className="grid grid-cols-2 divide-x divide-slate-800 border-t border-slate-800 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => handleReplaceTrigger(img.id)}
                    className="py-1.5 text-slate-300 hover:text-[#C9A84C] hover:bg-slate-800/60 transition flex items-center justify-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteImage(img.id)}
                    className="py-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
