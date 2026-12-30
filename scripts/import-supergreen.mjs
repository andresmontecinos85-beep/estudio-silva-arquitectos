import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR =
  'G:\\Mi unidad\\01 - Estudio Silva (Oficina)\\PAGINA ESTUDIO SILVA\\30.12.26\\supergreen';
const PDF_PATH = path.join(SOURCE_DIR, 'PRESENTACION COMPILADA.pdf');
const OUTPUT_DIR = path.resolve(
  process.cwd(),
  'public',
  'media',
  'studies',
  'centro-urbano-super-green'
);
const MANIFEST_PATH = path.resolve(process.cwd(), 'src', 'data', 'studiesMedia.json');
const STUDY_SLUG = 'centro-urbano-super-green';

const PDF_OBJECTS = [
  { file: 'hero-aerea.webp', objId: 245, maxWidth: 2400, quality: 84, toSrgb: true },
  { file: 'partido-acuarela.webp', objId: 42, maxWidth: 1600, quality: 84 },
  { file: 'par-01-modelo.webp', objId: 258, maxWidth: 1920, quality: 84 },
  { file: 'par-01-habitado.webp', objId: 232, maxWidth: 1920, quality: 84 },
  { file: 'par-02-modelo.webp', objId: 273, maxWidth: 1920, quality: 84 },
  { file: 'par-02-habitado.webp', objId: 236, maxWidth: 1920, quality: 84 },
  { file: 'par-03-modelo.webp', objId: 308, maxWidth: 1920, quality: 84 },
  { file: 'par-03-habitado.webp', objId: 240, maxWidth: 1920, quality: 84 },
  { file: 'par-04-modelo.webp', objId: 268, maxWidth: 1920, quality: 84 },
  { file: 'par-04-habitado.webp', objId: 249, maxWidth: 1920, quality: 84 },
  { file: 'par-05-modelo.webp', objId: 318, maxWidth: 1920, quality: 84 },
  { file: 'par-05-habitado.webp', objId: 253, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r1-cenital.webp', objId: 119, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r3-parque.webp', objId: 147, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r4-pasarela.webp', objId: 153, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r5-puentes.webp', objId: 159, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r7-oculo.webp', objId: 172, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r8-galeria.webp', objId: 177, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r9-luces.webp', objId: 182, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r10-agua.webp', objId: 186, maxWidth: 1920, quality: 84 },
  { file: 'galeria-r11-cubierta.webp', objId: 191, maxWidth: 1920, quality: 84 },
  { file: 'galeria-l26-terraza.webp', objId: 339, maxWidth: 1920, quality: 84 },
];

const CLEAN_DIAGRAMS = [
  {
    file: 'diag-ubicacion.webp',
    page: 2,
    rects: [
      { left: 0, top: 95, width: 415, height: 130 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'diag-emplazamiento.webp',
    page: 3,
    rects: [
      { left: 0, top: 95, width: 385, height: 125 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'diag-zonificacion.webp',
    page: 4,
    rects: [
      { left: 0, top: 95, width: 385, height: 125 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-1a-explotada.webp',
    page: 6,
    rects: [
      { left: 0, top: 95, width: 420, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-1b-ensamblada.webp',
    page: 7,
    rects: [
      { left: 0, top: 95, width: 420, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-2a-explotada.webp',
    page: 8,
    rects: [
      { left: 0, top: 95, width: 420, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-2b-ensamblada.webp',
    page: 9,
    rects: [
      { left: 0, top: 95, width: 420, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-3a-explotada.webp',
    page: 10,
    rects: [
      { left: 0, top: 95, width: 530, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-3b-ensamblada.webp',
    page: 11,
    rects: [
      { left: 0, top: 95, width: 530, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-4a-explotada.webp',
    page: 12,
    rects: [
      { left: 0, top: 95, width: 720, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'etapa-4b-ensamblada.webp',
    page: 13,
    rects: [
      { left: 0, top: 95, width: 720, height: 168 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'corte-esquematico.webp',
    page: 14,
    rects: [
      { left: 0, top: 95, width: 465, height: 130 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
  {
    file: 'planta-niveles-0-1.webp',
    page: 33,
    rects: [
      { left: 0, top: 95, width: 220, height: 90 },
      { left: 0, top: 1297, width: 408, height: 76 },
    ],
  },
  {
    file: 'planta-niveles-2-3.webp',
    page: 34,
    rects: [
      { left: 0, top: 95, width: 220, height: 90 },
      { left: 0, top: 1295, width: 412, height: 85 },
    ],
  },
];

function extractPdfObjectStream(pdfBuf, objId) {
  const marker = Buffer.from(`${objId} 0 obj`, 'ascii');
  let searchFrom = 0;
  let objStart = -1;

  while (searchFrom < pdfBuf.length) {
    const idx = pdfBuf.indexOf(marker, searchFrom);
    if (idx === -1) break;
    const prev = idx === 0 ? 0x0a : pdfBuf[idx - 1];
    const next = pdfBuf[idx + marker.length];
    const validPrev = prev === 0x0a || prev === 0x0d || prev === 0x20 || prev === 0x09;
    const validNext = next === 0x0a || next === 0x0d || next === 0x20 || next === 0x3c;
    if (validPrev && validNext) {
      objStart = idx;
      break;
    }
    searchFrom = idx + 1;
  }

  if (objStart === -1) {
    throw new Error(`No se encontró el objeto ${objId} 0 obj en el PDF.`);
  }

  const streamMarker = Buffer.from('stream', 'ascii');
  const streamIdx = pdfBuf.indexOf(streamMarker, objStart);
  if (streamIdx === -1) {
    throw new Error(`El objeto ${objId} no contiene stream.`);
  }

  const header = pdfBuf.subarray(objStart, streamIdx).toString('latin1');
  const lenMatch = header.match(/\/Length\s+(\d+)\b/);
  if (!lenMatch) {
    throw new Error(`El objeto ${objId} no declara /Length directo.`);
  }
  const length = Number.parseInt(lenMatch[1], 10);

  let dataStart = streamIdx + streamMarker.length;
  if (pdfBuf[dataStart] === 0x0d && pdfBuf[dataStart + 1] === 0x0a) {
    dataStart += 2;
  } else if (pdfBuf[dataStart] === 0x0a || pdfBuf[dataStart] === 0x0d) {
    dataStart += 1;
  }

  const slice = pdfBuf.subarray(dataStart, dataStart + length);
  if (slice.length < 2 || slice[0] !== 0xff || slice[1] !== 0xd8) {
    throw new Error(
      `El stream del objeto ${objId} no empieza con cabecera JPEG (ffd8), recibido: ${slice
        .subarray(0, 4)
        .toString('hex')}`
    );
  }
  return slice;
}

function makeWhiteRect({ left, top, width, height }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="${width}" height="${height}" fill="#ffffff"/></svg>`;
  return { input: Buffer.from(svg), left, top };
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });

  console.log(`Leyendo PDF: ${PDF_PATH}`);
  const pdfBuf = await fs.readFile(PDF_PATH);

  const studyAssets = {};

  for (const item of PDF_OBJECTS) {
    const jpegBuf = extractPdfObjectStream(pdfBuf, item.objId);
    const destPath = path.join(OUTPUT_DIR, item.file);
    let pipeline = sharp(jpegBuf).rotate();
    if (item.toSrgb) {
      pipeline = pipeline.toColorspace('srgb');
    }
    const info = await pipeline
      .resize({ width: item.maxWidth, withoutEnlargement: true })
      .webp({ quality: item.quality })
      .toFile(destPath);

    const key = path.basename(item.file, '.webp');
    studyAssets[key] = {
      src: `/media/studies/${STUDY_SLUG}/${item.file}`,
      width: info.width,
      height: info.height,
    };
    console.log(`PDF obj ${item.objId} -> ${item.file} (${info.width}x${info.height})`);
  }

  for (const diag of CLEAN_DIAGRAMS) {
    const srcPath = path.join(SOURCE_DIR, `PRESENTACION COMPILADA_page_${diag.page}.jpg`);
    const destPath = path.join(OUTPUT_DIR, diag.file);
    const composites = diag.rects.map(makeWhiteRect);

    // Aplicar composite sobre las dimensiones originales antes de redimensionar
    // (sharp ejecuta resize antes que composite si se encadenan en un solo pipeline)
    const cleanedBuf = await sharp(srcPath).composite(composites).toBuffer();
    const info = await sharp(cleanedBuf)
      .resize({ width: 1920, withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(destPath);

    const key = path.basename(diag.file, '.webp');
    studyAssets[key] = {
      src: `/media/studies/${STUDY_SLUG}/${diag.file}`,
      width: info.width,
      height: info.height,
    };
    console.log(`JPG page ${diag.page} -> ${diag.file} (${info.width}x${info.height})`);
  }

  let existing = {};
  try {
    const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
    existing = JSON.parse(raw);
  } catch {
    existing = {};
  }

  existing[STUDY_SLUG] = studyAssets;
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(
    `Manifiesto actualizado: ${MANIFEST_PATH} (${Object.keys(studyAssets).length} recursos)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
