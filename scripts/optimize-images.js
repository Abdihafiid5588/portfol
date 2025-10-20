#!/usr/bin/env node
/*
  Simple image optimizer using sharp.
  - Input dir: public/images/src
  - Output dir: public/images
  - Outputs AVIF and WebP at sizes: 480, 768, 1024, 1600
*/
const fs = require('fs');
const path = require('path');

async function ensureDir(p) { await fs.promises.mkdir(p, { recursive: true }); }

async function run() {
  const inDir = path.resolve(process.cwd(), 'public/images/src');
  const outDir = path.resolve(process.cwd(), 'public/images');
  const widths = [480, 768, 1024, 1600];
  try {
    await ensureDir(outDir);
    const files = (await fs.promises.readdir(inDir)).filter(f => /\.(jpe?g|png|tiff?|webp)$/i.test(f));
    if (files.length === 0) {
      console.log('No source images found in', inDir);
      return;
    }
    const sharp = require('sharp');
    for (const file of files) {
      const inputPath = path.join(inDir, file);
      const base = file.replace(/\.[^.]+$/, '');
      for (const w of widths) {
        const pipeline = sharp(inputPath).resize({ width: w, withoutEnlargement: true });
        const outAvif = path.join(outDir, `${base}-${w}.avif`);
        const outWebp = path.join(outDir, `${base}-${w}.webp`);
        await pipeline.clone().avif({ quality: 55 }).toFile(outAvif);
        await pipeline.clone().webp({ quality: 70 }).toFile(outWebp);
        console.log('Wrote', outAvif, 'and', outWebp);
      }
    }
  } catch (err) {
    console.error('optimize-images failed:', err.message);
    process.exitCode = 1;
  }
}
run();
