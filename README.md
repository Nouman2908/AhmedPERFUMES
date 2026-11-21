# 🌸 Ahmed Perfumes Studio (12" × 18" Label Customizer)

A modern React + Vite application for customizing, batch-allocating, previewing, and exporting high-resolution commercial perfume bottle labels and sticker sheets for standard **12" × 18" print sheets**.

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `pnpm`

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/Nouman2908/AhmedPERFUMES.git
cd AhmedPERFUMES
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 4. Build for Production
```bash
npm run build
```
The compiled, optimized production files will be output to the `dist/` directory.

---

## ✨ Features

- **8 Luxury Graphic Artworks & Classic Vectors**: High-resolution 2K label artworks (Emerald Filigree, Imperial Onyx, Velvet Burgundy, Royal Sapphire, etc.) and SVG vector templates.
- **Batch Inventory & Dealer Packs**: Allocate custom quantities across 45+ perfume fragrances with one-click dealer presets (e.g. 6 perfumes × 21 stickers = 126 stickers).
- **12" × 18" Sheet Geometry**: Customizable rows, columns, and cutting gap spacing with Zero-Gap mode.
- **Press-Ready Exports**:
  - **12×18 Print PDF** (`jsPDF`) with dynamic font fitting (`fitFont`).
  - **Full Sheet PNG** for digital proofs.
  - **Single Label PNG** for packaging previews.

---

## 🛠️ Tech Stack
- **Framework:** React 18 + Vite 5
- **Styling:** Tailwind CSS + PostCSS
- **Icons:** Lucide React
- **Export Engine:** Native HTML5 Canvas 2D + jsPDF

