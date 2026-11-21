import { jsPDF } from 'jspdf';

export const STICKER_SIZE_PRESETS = [
  { id: '3.5x3.5', label: '3.5 × 3.5 cm', sizeCm: 3.5, cols: 8, rows: 13, total: 104, badge: 'Recommended' },
  { id: '4x4', label: '4.0 × 4.0 cm', sizeCm: 4.0, cols: 7, rows: 11, total: 77, badge: 'Medium' },
  { id: '5x5', label: '5.0 × 5.0 cm', sizeCm: 5.0, cols: 6, rows: 9, total: 54, badge: 'Large' },
];

/**
 * AHMED PERFUMES — Nikkah Pouch Sticker Export Engine (300 DPI Commercial Grade)
 * ─────────────────────────────────────────────────────────────────────────────
 * Renders circular Nikkah Mubarak stickers onto a 12×18" canvas at 300 DPI.
 * When using master artwork, draws the pristine 1024×1024 artwork with zero
 * degradation. If custom initials/date are supplied, overlays sharp typography.
 */

const imageCache = new Map();
async function loadImage(src) {
  if (imageCache.has(src)) return imageCache.get(src);
  const resp = await fetch(src);
  const blob = await resp.blob();
  const blobUrl = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      imageCache.set(src, img);
      resolve(img);
    };
    img.onerror = reject;
    img.src = blobUrl;
  });
}

function fitFont(ctx, text, maxWidth, startSize, weight = 'bold') {
  let size = Math.min(startSize, 500);
  ctx.font = `${weight} ${size}px Arial, sans-serif`;
  while (size > 3 && ctx.measureText(text).width > maxWidth) {
    size -= 0.5;
    ctx.font = `${weight} ${size}px Arial, sans-serif`;
  }
  return size;
}

// ── Draw one circular Nikkah sticker at ultra-high resolution ────────────────
function drawNikkahSticker(ctx, img, cx, cy, radius, opts) {
  const { groomInitial = 'Z', brideInitial = 'S', dateDisplay = '26 | 11 | 2026' } = opts;

  const isOriginal =
    groomInitial.trim().toUpperCase() === 'Z' &&
    brideInitial.trim().toUpperCase() === 'S' &&
    (dateDisplay === '26 | 11 | 2026' || dateDisplay.replace(/\s+/g, '') === '26|11|2026');

  ctx.save();

  // Circular clipping mask
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  // Draw master artwork filling the circle
  const d = radius * 2;
  ctx.drawImage(img, cx - radius, cy - radius, d, d);

  // If custom initials or date are provided, overlay with crisp typography
  if (!isOriginal) {
    const initialsY = cy + radius * 0.33;
    const heartText = '❤';
    const initFS = radius * 0.27;
    const heartFS = radius * 0.20;

    // Mask area under initials so new letters are completely clean
    const patchW = radius * 1.05;
    const patchH = radius * 0.30;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(cx - patchW / 2, initialsY - patchH / 2, patchW, patchH, patchH / 2);
    } else {
      ctx.rect(cx - patchW / 2, initialsY - patchH / 2, patchW, patchH);
    }
    ctx.fill();

    // Measure widths
    ctx.font = `normal ${heartFS}px Arial, sans-serif`;
    const heartWidth = ctx.measureText(heartText).width;

    ctx.font = `900 ${initFS}px 'Georgia', serif`;
    const groomWidth = ctx.measureText(groomInitial).width;
    const brideWidth = ctx.measureText(brideInitial).width;

    const totalWidth = groomWidth + heartWidth + brideWidth + radius * 0.08;
    const startX = cx - totalWidth / 2;

    // Groom Initial
    ctx.fillStyle = '#0A0A0A';
    ctx.font = `900 ${initFS}px 'Georgia', serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(groomInitial, startX, initialsY);

    // Red Heart
    ctx.fillStyle = '#C71B29';
    ctx.font = `normal ${heartFS}px Arial, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(heartText, startX + groomWidth + radius * 0.02, initialsY);

    // Bride Initial
    ctx.fillStyle = '#0A0A0A';
    ctx.font = `900 ${initFS}px 'Georgia', serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(brideInitial, startX + groomWidth + heartWidth + radius * 0.06, initialsY);

    // Date Pill Mask & Text
    const dateY = cy + radius * 0.60;
    const dateBoxW = radius * 0.94;
    const dateBoxH = radius * 0.16;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(cx - dateBoxW / 2, dateY - dateBoxH / 2, dateBoxW, dateBoxH, dateBoxH / 2);
    } else {
      ctx.rect(cx - dateBoxW / 2, dateY - dateBoxH / 2, dateBoxW, dateBoxH);
    }
    ctx.fill();

    const dateFS = fitFont(ctx, dateDisplay, radius * 1.1, radius * 0.125, '700');
    ctx.fillStyle = '#1A1A1A';
    ctx.font = `700 ${dateFS}px 'Georgia', serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '0.06em';
    ctx.fillText(dateDisplay, cx, dateY);
  }

  // Draw crisp circular cut guideline in subtle metallic gold
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = Math.max(1, radius * 0.008);
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

// ── Render 12×18" sheet at 300 DPI (3600 × 5400 px) ─────────────────────────
async function renderNikkahSheetCanvas({ groomInitial, brideInitial, nikkahDate, stickerSizePreset }) {
  const DPI = 300; // Professional print quality
  const CW = 12 * DPI; // 3600 px
  const CH = 18 * DPI; // 5400 px

  const presets = {
    '3.5x3.5': { sizeCm: 3.5, cols: 8, rows: 13 },
    '4x4':     { sizeCm: 4,   cols: 7, rows: 11 },
    '5x5':     { sizeCm: 5,   cols: 6, rows: 9 },
  };

  const preset = presets[stickerSizePreset] || presets['3.5x3.5'];
  const { cols, rows } = preset;

  const canvas = document.createElement('canvas');
  canvas.width = CW;
  canvas.height = CH;
  const ctx = canvas.getContext('2d');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, CW, CH);

  const img = await loadImage('/nikkah/nikkah-mubarak-sticker.jpg');

  const cellW = CW / cols;
  const cellH = CH / rows;
  const radius = Math.min(cellW, cellH) * 0.485;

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

  const total = cols * rows;
  for (let i = 0; i < total; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = col * cellW + cellW / 2;
    const cy = row * cellH + cellH / 2;

    drawNikkahSticker(ctx, img, cx, cy, radius, {
      groomInitial,
      brideInitial,
      dateDisplay,
    });
  }

  return canvas;
}

// ── Render single sticker at 1200×1200 px ───────────────────────────────────
async function renderSingleNikkahCanvas({ groomInitial, brideInitial, nikkahDate }) {
  const size = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);

  const img = await loadImage('/nikkah/nikkah-mubarak-sticker.jpg');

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

  const radius = size * 0.475;
  drawNikkahSticker(ctx, img, size / 2, size / 2, radius, {
    groomInitial,
    brideInitial,
    dateDisplay,
  });

  return canvas;
}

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

export async function exportNikkahSheetToPdf(opts) {
  try {
    const canvas = await renderNikkahSheetCanvas(opts);
    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'in', format: [12, 18], compress: true });
    pdf.addImage(imgData, 'JPEG', 0, 0, 12, 18);
    pdf.save(opts.filename || `Nikkah_Stickers_12x18.pdf`);
  } catch (e) {
    console.error('Nikkah PDF export failed:', e);
    alert('Nikkah PDF export failed: ' + e.message);
  }
}

export async function exportNikkahSheetToPng(opts) {
  try {
    const canvas = await renderNikkahSheetCanvas(opts);
    canvas.toBlob((b) => dl(b, opts.filename || `Nikkah_Stickers_Sheet.png`), 'image/png');
  } catch (e) {
    console.error('Nikkah PNG export failed:', e);
    alert('Nikkah PNG export failed: ' + e.message);
  }
}

export async function exportNikkahSingleToPng(opts) {
  try {
    const canvas = await renderSingleNikkahCanvas(opts);
    canvas.toBlob((b) => dl(b, opts.filename || `Nikkah_Sticker_Single.png`), 'image/png');
  } catch (e) {
    console.error('Nikkah single sticker export failed:', e);
    alert('Single sticker export failed: ' + e.message);
  }
}
