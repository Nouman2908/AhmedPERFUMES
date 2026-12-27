import { jsPDF } from 'jspdf';
import { GRAPHIC_TEMPLATES } from '../components/LabelRenderer';

/**
 * AHMED PERFUMES — Print Export Engine v4
 * - each UNIQUE sticker is rendered once at high DPI, then reused
 * - real gaps + margin (mm), no stretching
 * - text drawn once; baked-in artwork text is painted over first
 * - all 4 vector themes supported
 */

const SHEET_W_MM = 304.8;
const SHEET_H_MM = 457.2;
const PDF_DPI = 600;
const PNG_DPI = 300;
const FONT = 'Arial, sans-serif';
const mmToPx = (mm, dpi) => Math.round((mm / 25.4) * dpi);

// ── Fit font so text never overflows ────────────────────────────────────────
function fitFont(ctx, text, maxWidth, startSize, weight = 'bold') {
  let size = Math.min(startSize, 800);
  ctx.font = `${weight} ${size}px ${FONT}`;
  while (size > 3 && ctx.measureText(text).width > maxWidth) {
    size -= 0.5;
    ctx.font = `${weight} ${size}px ${FONT}`;
  }
  return size;
}

// ── Draw text dead-center vertically using glyph bounding box ───────────────
function drawCenteredText(ctx, text, cx, cy) {
  ctx.textBaseline = 'alphabetic';
  const m = ctx.measureText(text);
  const ascent = m.actualBoundingBoxAscent ?? 0;
  const descent = m.actualBoundingBoxDescent ?? 0;
  const y = ascent || descent ? cy + (ascent - descent) / 2 : cy;
  ctx.fillText(text, cx, y);
}

// ── Image loader (fetch → blob, no CORS taint; supports data: URLs directly) ─
const imageCache = new Map();
async function loadImage(src) {
  if (imageCache.has(src)) return imageCache.get(src);
  if (src.startsWith('data:')) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        imageCache.set(src, img);
        resolve(img);
      };
      img.onerror = () => reject(new Error('Custom image decode failed'));
      img.src = src;
    });
  }
  const resp = await fetch(src);
  if (!resp.ok) throw new Error(`Cannot load ${src}`);
  const blobUrl = URL.createObjectURL(await resp.blob());
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      imageCache.set(src, img);
      URL.revokeObjectURL(blobUrl); // no leak (BUG-10)
      resolve(img);
    };
    img.onerror = () => { URL.revokeObjectURL(blobUrl); reject(new Error('Image decode failed')); };
    img.src = blobUrl;
  });
}

// ── Flat sticker list ───────────────────────────────────────────────────────
function buildList(items, gs) {
  const list = [];
  items.forEach((item) => {
    const qty = parseInt(item.quantity) || 0;
    for (let i = 0; i < qty; i++) {
      list.push({
        perfumeName: (item.perfumeName || 'PERFUME').toUpperCase(),
        price: item.price || gs.price || 'M.R.P. 250/-',
        volume: item.volume || gs.volume || '12 ml',
        brandName: gs.brandName || 'AHMED',
        arabicBrand: gs.arabicBrand || 'احمد',
        tagline: gs.tagline || 'Our Fragrance Your Identity',
        origin: gs.origin || 'Made in INDIA',
      });
    }
  });
  return list;
}

const stickerKey = (o) =>
  [o.perfumeName, o.volume, o.price, o.brandName, o.arabicBrand, o.tagline, o.origin].join('|');

// ── Pixel helpers for graphic artwork ───────────────────────────────────────
function avgColor(ctx, x, y, w, h) {
  x = Math.max(0, Math.floor(x)); y = Math.max(0, Math.floor(y));
  w = Math.max(1, Math.min(Math.floor(w), ctx.canvas.width - x));
  h = Math.max(1, Math.min(Math.floor(h), ctx.canvas.height - y));
  const d = ctx.getImageData(x, y, w, h).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
  return { r: r / n, g: g / n, b: b / n };
}
const rgb = (c) => `rgb(${c.r | 0},${c.g | 0},${c.b | 0})`;
const luma = (c) => 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;

// Paint over baked-in text using colours sampled just above/below the area
function coverRegion(ctx, x, y, w, h) {
  const strip = Math.max(2, Math.round(h * 0.03));
  const top = avgColor(ctx, x, y - strip - 1, w, strip);
  const bot = avgColor(ctx, x, y + h + 1, w, strip);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, rgb(top));
  g.addColorStop(1, rgb(bot));
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

// ── GRAPHIC sticker (JPEG artwork + live text) ──────────────────────────────
function drawGraphicSticker(ctx, img, tpl, w, h, o) {
  ctx.drawImage(img, 0, 0, w, h);

  const box = tpl.boxBounds;
  const bx = (w * box.left) / 100, by = (h * box.top) / 100;
  const bw = (w * box.width) / 100, bh = (h * box.height) / 100;

  const bot = tpl.bottomBounds;
  const boX = (w * bot.left) / 100, boY = (h * bot.top) / 100;
  const boW = (w * bot.width) / 100, boH = (h * bot.height) / 100;

  // 1) Remove text that is baked into the JPEG (this causes the ghost/double text)
  if (tpl.coverBakedText !== false) {
    coverRegion(ctx, boX, boY, boW, boH);
  }

  // 2) Perfume name — pick readable colour from the badge itself
  const badge = avgColor(ctx, bx + bw * 0.1, by + bh * 0.1, bw * 0.8, bh * 0.8);
  const nameColor = luma(badge) > 140 ? '#1F242D' : (tpl.nameTextColor || '#FDE495');

  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  const nmFS = fitFont(ctx, o.perfumeName, bw * 0.9, bh * 0.44, '700');
  ctx.fillStyle = nameColor;
  ctx.font = `700 ${nmFS}px ${FONT}`;
  ctx.textAlign = 'center';
  drawCenteredText(ctx, o.perfumeName, bx + bw / 2, by + bh / 2);

  if (tpl.nameOnly) return;

  // 3) Bottom row
  const line1Y = boY + boH * 0.38;
  const line2Y = boY + boH * 0.8;
  const btFS = Math.max(4, h * 0.09);
  const padX = Math.max(2, w * 0.006);

  ctx.shadowColor = 'rgba(0,0,0,0.7)';
  ctx.shadowBlur = Math.max(1, h * 0.008);
  ctx.shadowOffsetY = Math.max(0.5, h * 0.003);

  const volFS = fitFont(ctx, o.volume, boW * 0.38, btFS, 'bold');
  ctx.fillStyle = tpl.volumeColor || '#FFFFFF';
  ctx.font = `bold ${volFS}px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText(o.volume, boX + padX, line1Y);

  ctx.fillStyle = tpl.priceColor || '#E6C875';
  ctx.font = `normal ${btFS * 0.85}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('|', boX + boW * 0.45, line1Y);

  const prFS = fitFont(ctx, o.price, boW * 0.5, btFS, 'bold');
  ctx.fillStyle = tpl.priceColor || '#E6C875';
  ctx.font = `bold ${prFS}px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.fillText(o.price, boX + boW - padX, line1Y);

  const orgTxt = `\u2014 ${o.origin} \u2014`;
  const orgFS = fitFont(ctx, orgTxt, boW * 0.86, btFS * 0.72, 'normal');
  ctx.fillStyle = tpl.originColor || '#96C2AC';
  ctx.font = `normal ${orgFS}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(orgTxt, boX + boW / 2, line2Y);

  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

// ── CLASSIC vector themes (BUG-01) ──────────────────────────────────────────
const CLASSIC_THEMES = {
  'ahmed-classic': { bg: '#1A4D28', panel: '#000000', gold: '#C9A84C', brand: '#FFFFFF', tag: '#EDE8C0', box: '#1A4D28', boxText: '#F5D97A', vol: '#FFFFFF', price: '#F5C430', origin: '#AAAAAA' },
  'imperial-noir': { bg: '#0B0B0D', panel: '#000000', gold: '#D4AF37', brand: '#FDE495', tag: '#E6C875', box: '#17171C', boxText: '#FDE495', vol: '#FFFFFF', price: '#E6C875', origin: '#C4A860' },
  'velvet-rose': { bg: '#4A0E1C', panel: '#2A0610', gold: '#D4AF37', brand: '#FDE8A6', tag: '#FDE8A6', box: '#38000D', boxText: '#FDE8A6', vol: '#FFFFFF', price: '#F0D58A', origin: '#D4AF37' },
  'minimalist-crystal': { bg: '#F4F6F8', panel: '#1C2430', gold: '#9AA5B4', brand: '#FFFFFF', tag: '#4A5563', box: '#FFFFFF', boxText: '#111827', vol: '#111827', price: '#111827', origin: '#6B7280' },
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function drawClassicSticker(ctx, w, h, o, themeId) {
  const T = CLASSIC_THEMES[themeId] || CLASSIC_THEMES['ahmed-classic'];
  const brand = o.brandName.toUpperCase();
  const LP = Math.floor(w * 0.28);
  const CURVE = h * 0.22;
  const RX = LP + CURVE * 0.3;
  const RE = w;
  const RW = RE - RX;
  const PAD = Math.max(2, w * 0.01);

  ctx.fillStyle = T.bg;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = T.panel;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(LP, 0);
  ctx.bezierCurveTo(LP + CURVE, 0, LP + CURVE, h, LP, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = T.gold;
  ctx.lineWidth = Math.max(1, h * 0.02);
  ctx.beginPath();
  ctx.moveTo(LP, 0);
  ctx.bezierCurveTo(LP + CURVE, 0, LP + CURVE, h, LP, h);
  ctx.stroke();

  const PCX = LP * 0.46;
  const lineW = LP * 0.7;
  const lh = Math.max(0.7, h * 0.009);

  const arFS = fitFont(ctx, o.arabicBrand, LP * 0.82, h * 0.2);
  ctx.fillStyle = T.gold;
  ctx.font = `bold ${arFS}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(o.arabicBrand, PCX, h * 0.24);
  ctx.fillRect(PCX - lineW / 2, h * 0.41, lineW, lh);

  const brFS = fitFont(ctx, brand, LP * 0.9, h * 0.24);
  ctx.fillStyle = T.brand;
  ctx.font = `bold ${brFS}px ${FONT}`;
  ctx.fillText(brand, PCX, h * 0.6);
  ctx.fillStyle = T.gold;
  ctx.fillRect(PCX - lineW / 2, h * 0.78, lineW, lh);

  const tlFS = fitFont(ctx, o.tagline, RW - PAD * 2, h * 0.12, 'italic');
  ctx.fillStyle = T.tag;
  ctx.font = `italic ${tlFS}px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText(o.tagline, RE - PAD, h * 0.04);

  const bPad = Math.max(2, RW * 0.035);
  const bx = RX + bPad, bw = RW - bPad * 2 - PAD;
  const by = h * 0.2, bh = h * 0.46;
  roundRect(ctx, bx, by, bw, bh, Math.max(2, h * 0.05));
  ctx.fillStyle = T.box;
  ctx.fill();
  ctx.strokeStyle = T.gold;
  ctx.lineWidth = Math.max(1, h * 0.012);
  ctx.stroke();

  const nmFS = fitFont(ctx, o.perfumeName, bw * 0.9, bh * 0.52, 'bold');
  ctx.fillStyle = T.boxText;
  ctx.font = `bold ${nmFS}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(o.perfumeName, bx + bw / 2, by + bh / 2);

  const btFS = Math.max(5, h * 0.115);
  const l1 = h * 0.83, l2 = h * 0.93;
  ctx.fillStyle = T.vol;
  ctx.font = `bold ${btFS}px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText(o.volume, bx, l1);

  const prFS = fitFont(ctx, o.price, RW * 0.55, btFS);
  ctx.fillStyle = T.price;
  ctx.font = `bold ${prFS}px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.fillText(o.price, RE - PAD, l1);

  const orgFS = fitFont(ctx, o.origin, RW * 0.8, btFS * 0.8, 'normal');
  ctx.fillStyle = T.origin;
  ctx.font = `normal ${orgFS}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(o.origin, RX + RW / 2, l2);
}

// ── CUSTOM GALLERY BACKGROUND sticker ─────────────────────────────────────────
function drawGalleryBackgroundSticker(ctx, img, w, h, o, galleryConfig) {
  ctx.drawImage(img, 0, 0, w, h);

  const boxX = galleryConfig.boxX ?? 70;
  const boxY = galleryConfig.boxY ?? 43.5;
  const boxWidth = galleryConfig.boxWidth ?? 51;
  const textMode = galleryConfig.textMode || 'name-only';
  const textColor = galleryConfig.textColor || '#1F242D';
  const fontScale = galleryConfig.fontScale ?? 1.0;

  const cx = (w * boxX) / 100;
  const cy = (h * boxY) / 100;
  const bw = (w * boxWidth) / 100;

  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;

  if (textMode === 'full-label') {
    const nmFS = fitFont(ctx, o.perfumeName, bw * 0.92, Math.min(h * 0.15, bw * 0.18) * fontScale, '700');
    ctx.fillStyle = textColor;
    ctx.font = `700 ${nmFS}px ${FONT}`;
    ctx.textAlign = 'center';
    drawCenteredText(ctx, o.perfumeName, cx, cy - h * 0.08);

    const subFS = Math.max(4, h * 0.078);
    const leftX = cx - bw * 0.45;
    const rightX = cx + bw * 0.45;
    const l1Y = cy + h * 0.06;

    const volFS = fitFont(ctx, o.volume, bw * 0.36, subFS, '700');
    ctx.fillStyle = '#1F242D';
    ctx.font = `700 ${volFS}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(o.volume, leftX, l1Y);

    ctx.textAlign = 'center';
    ctx.fillText('|', cx, l1Y);

    const prFS = fitFont(ctx, o.price, bw * 0.46, subFS, '700');
    ctx.font = `700 ${prFS}px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(o.price, rightX, l1Y);

    const orgTxt = `\u2014 ${o.origin} \u2014`;
    const orgFS = fitFont(ctx, orgTxt, bw * 0.9, h * 0.062, '600');
    ctx.fillStyle = '#333333';
    ctx.font = `600 ${orgFS}px ${FONT}`;
    ctx.textAlign = 'center';
    drawCenteredText(ctx, orgTxt, cx, cy + h * 0.16);
  } else {
    const nmFS = fitFont(ctx, o.perfumeName, bw * 0.92, Math.min(h * 0.165, bw * 0.20) * fontScale, '700');
    ctx.fillStyle = textColor;
    ctx.font = `700 ${nmFS}px ${FONT}`;
    ctx.textAlign = 'center';
    drawCenteredText(ctx, o.perfumeName, cx, cy);
  }
}

// ── Render ONE sticker canvas ───────────────────────────────────────────────
function renderSticker(o, tpl, img, wPx, hPx, templateId, galleryConfig = null, galleryImg = null) {
  const c = document.createElement('canvas');
  c.width = wPx;
  c.height = hPx;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (galleryImg && galleryConfig?.applyMode === 'background') {
    drawGalleryBackgroundSticker(ctx, galleryImg, wPx, hPx, o, galleryConfig);
  } else {
    if (tpl && img) drawGraphicSticker(ctx, img, tpl, wPx, hPx, o);
    else drawClassicSticker(ctx, wPx, hPx, o, templateId);

    // Optional Logo / Overlay
    if (galleryImg && galleryConfig?.applyMode === 'overlay') {
      const boxX = galleryConfig.boxX ?? 18;
      const boxY = galleryConfig.boxY ?? 50;
      const boxWidth = Math.min(60, galleryConfig.boxWidth ?? 26);
      const maxW = (wPx * boxWidth) / 100;
      const maxH = hPx * 0.75;
      const ratio = galleryImg.width / galleryImg.height || 1;
      let drawW = maxW;
      let drawH = drawW / ratio;
      if (drawH > maxH) {
        drawH = maxH;
        drawW = drawH * ratio;
      }
      const dx = (wPx * boxX) / 100 - drawW / 2;
      const dy = (hPx * boxY) / 100 - drawH / 2;
      ctx.drawImage(galleryImg, dx, dy, drawW, drawH);
    }
  }
  return c;
}

async function prepare(templateId, galleryConfig = null) {
  if (document.fonts?.ready) await document.fonts.ready;
  const tpl = GRAPHIC_TEMPLATES.find((t) => t.id === templateId) || null;
  let img = null;
  if (tpl && !(galleryConfig?.image && galleryConfig.applyMode === 'background')) {
    try { img = await loadImage(tpl.image); }
    catch (err) { console.warn('Artwork failed, using classic fallback:', err); }
  }
  let galleryImg = null;
  if (galleryConfig?.image) {
    try { galleryImg = await loadImage(galleryConfig.image); }
    catch (err) { console.warn('Gallery image load failed:', err); }
  }
  return { tpl: img ? tpl : null, img, galleryImg };
}

function layout({ cols, rows, gapXMm = 0, gapYMm = 0, marginMm = 0, sheetWidthMm = SHEET_W_MM, sheetHeightMm = SHEET_H_MM }) {
  return {
    sWmm: (sheetWidthMm - 2 * marginMm - gapXMm * (cols - 1)) / cols,
    sHmm: (sheetHeightMm - 2 * marginMm - gapYMm * (rows - 1)) / rows,
  };
}

function checkCapacity(list, cap) {
  if (list.length > cap) {
    return window.confirm(
      `${list.length - cap} stickers do not fit on this sheet (capacity ${cap}). Export anyway without them?`
    );
  }
  return true;
}

// ── Download helper ─────────────────────────────────────────────────────────
function dl(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// ─── PUBLIC EXPORTS ─────────────────────────────────────────────────────────

export async function exportSheetToPdf({
  perfumeItems, globalSettings, cols, rows, gapXMm = 0, gapYMm = 0, marginMm = 0,
  sheetWidthMm = SHEET_W_MM, sheetHeightMm = SHEET_H_MM,
  templateId, galleryConfig = null, filename,
}) {
  try {
    const list = buildList(perfumeItems, globalSettings);
    if (!checkCapacity(list, cols * rows)) return;
    const { tpl, img, galleryImg } = await prepare(templateId, galleryConfig);
    const { sWmm, sHmm } = layout({ cols, rows, gapXMm, gapYMm, marginMm, sheetWidthMm, sheetHeightMm });
    const wPx = mmToPx(sWmm, PDF_DPI), hPx = mmToPx(sHmm, PDF_DPI);

    const orientation = sheetWidthMm > sheetHeightMm ? 'landscape' : 'portrait';
    const pdf = new jsPDF({ orientation, unit: 'mm', format: [sheetWidthMm, sheetHeightMm], compress: true });
    const cache = new Map();

    const total = Math.min(list.length, cols * rows);
    for (let i = 0; i < total; i++) {
      const o = list[i];
      const key = stickerKey(o);
      if (!cache.has(key)) {
        const c = renderSticker(o, tpl, img, wPx, hPx, templateId, galleryConfig, galleryImg);
        cache.set(key, c.toDataURL('image/jpeg', 0.95));
        // yield so the browser does not freeze
        await new Promise((r) => setTimeout(r, 0));
      }
      const col = i % cols, row = Math.floor(i / cols);
      pdf.addImage(
        cache.get(key), 'JPEG',
        marginMm + col * (sWmm + gapXMm),
        marginMm + row * (sHmm + gapYMm),
        sWmm, sHmm, key, 'FAST'
      );
    }
    pdf.save(filename || 'Ahmed_Perfumes_12x18.pdf');
  } catch (e) {
    console.error('PDF export failed:', e);
    alert('PDF export failed: ' + e.message);
  }
}

export async function exportSheetToPng({
  perfumeItems, globalSettings, cols, rows, gapXMm = 0, gapYMm = 0, marginMm = 0,
  sheetWidthMm = SHEET_W_MM, sheetHeightMm = SHEET_H_MM,
  templateId, galleryConfig = null, filename,
}) {
  try {
    const list = buildList(perfumeItems, globalSettings);
    if (!checkCapacity(list, cols * rows)) return;
    const { tpl, img, galleryImg } = await prepare(templateId, galleryConfig);
    const { sWmm, sHmm } = layout({ cols, rows, gapXMm, gapYMm, marginMm, sheetWidthMm, sheetHeightMm });

    const CW = mmToPx(sheetWidthMm, PNG_DPI), CH = mmToPx(sheetHeightMm, PNG_DPI);
    const canvas = document.createElement('canvas');
    canvas.width = CW;
    canvas.height = CH;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CW, CH);

    const wPx = mmToPx(sWmm, PNG_DPI), hPx = mmToPx(sHmm, PNG_DPI);
    const cache = new Map();
    const total = Math.min(list.length, cols * rows);
    for (let i = 0; i < total; i++) {
      const o = list[i];
      const key = stickerKey(o);
      if (!cache.has(key)) cache.set(key, renderSticker(o, tpl, img, wPx, hPx, templateId, galleryConfig, galleryImg));
      const col = i % cols, row = Math.floor(i / cols);
      ctx.drawImage(
        cache.get(key),
        Math.round(mmToPx(marginMm + col * (sWmm + gapXMm), PNG_DPI)),
        Math.round(mmToPx(marginMm + row * (sHmm + gapYMm), PNG_DPI)),
        wPx, hPx
      );
    }
    canvas.toBlob((b) => dl(b, filename || 'Ahmed_Perfumes_Sheet.png'), 'image/png');
  } catch (e) {
    console.error('PNG export failed:', e);
    alert('PNG export failed: ' + e.message);
  }
}

export async function exportSingleLabelToPng({
  perfumeItems, globalSettings, templateId, galleryConfig = null, filename, itemIndex = 0,
  labelWidthCm = 5.08, labelHeightCm = 2.16,
}) {
  try {
    const { tpl, img, galleryImg } = await prepare(templateId, galleryConfig);
    const item = perfumeItems[itemIndex] || perfumeItems[0] || {};
    const o = buildList([{ ...item, quantity: 1 }], globalSettings)[0];
    const W = 2400;
    const aspect = labelHeightCm && labelWidthCm ? labelHeightCm / labelWidthCm : (img ? img.height / img.width : 0.4286);
    const H = Math.round(W * aspect);
    const c = renderSticker(o, tpl, img, W, H, templateId, galleryConfig, galleryImg);
    c.toBlob((b) => dl(b, filename || 'Ahmed_Label.png'), 'image/png');
  } catch (e) {
    console.error('Label PNG export failed:', e);
    alert('Label export failed: ' + e.message);
  }
}