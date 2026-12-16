// Regenerates the demo placeholder images and PDF. Abstract shapes only: no people, no real school.
// Run from the repo root's workspace: node demo/make-images.mjs <path-to-sharp> <path-to-pdf-lib>
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const sharp = require(process.argv[2]);
const { PDFDocument, StandardFonts } = require(process.argv[3]);
const HERE = join(dirname(fileURLToPath(import.meta.url)), "images");
const SIZES = [2000, 1200];
const SCENES = [
  ["library", "#1f3a5f", "#c8772e"],
  ["garden", "#2f6b4f", "#e3c16f"],
  ["science", "#4b3f72", "#7fb7be"],
  ["sports", "#8a3b2e", "#f2b880"],
  ["music", "#22577a", "#d9a5b3"],
  ["lunch", "#7a5c2e", "#a8c686"],
];

for (const [name, dark, light] of SCENES) {
  for (const width of SIZES) {
    const height = (width * 2) / 3;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1200 800">
      <rect width="1200" height="800" fill="${dark}"/>
      <circle cx="930" cy="220" r="150" fill="${light}"/>
      <path d="M0 620 L330 320 L600 560 L820 400 L1200 700 L1200 800 L0 800 Z" fill="${light}" opacity="0.65"/>
      <text x="60" y="110" font-family="Arial" font-size="64" fill="#ffffff">Demo ${name}</text>
    </svg>`;
    await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(join(HERE, `${name}-${width}.webp`));
  }
}

const pdf = await PDFDocument.create();
const page = pdf.addPage([595, 842]);
const font = await pdf.embedFont(StandardFonts.Helvetica);
page.drawText("Demo Academy", { x: 60, y: 760, size: 28, font });
page.drawText("A placeholder document for screenshots.", { x: 60, y: 720, size: 14, font });
writeFileSync(join(HERE, "demo-document.pdf"), await pdf.save());
