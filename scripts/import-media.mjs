import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_ROOT = 'C:\\Users\\amont\\Desktop\\proyectos para web';
const OUTPUT_PUBLIC = path.resolve(process.cwd(), 'public', 'media');
const MANIFEST_PATH = path.resolve(process.cwd(), 'src', 'data', 'mediaManifest.json');

const ALLOWED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function toAsciiSlug(input) {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^\d+\s*-\s*/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const FOTOS_MAPPING = [
  { prefix: 'Albamar', slug: 'edificios-albamar', priority: ['Albamar 1.jpg', 'Albamar 2.jpg', 'Albamar 3.jpg', 'Albamar 4.jpg', 'Albamar 5.jpg', 'Albamar 6.jpg', 'Albamar 7.jpg', 'Albamar 8.jpg'] },
  { prefix: 'BALMACEDA', slug: 'edificio-balmaceda', priority: ['BALMACEDA 10.JPG', 'BALMACEDA 1.jpg', 'BALMACEDA 2.jpg', 'BALMACEDA 5.jpg'] },
  { prefix: 'Foresta del Mar', slug: 'edificio-la-foresta-del-mar', priority: ['Foresta del Mar- Hall 1.jpg', 'Foresta del Mar- Hall 2.jpg', 'Foresta del Mar.JPG'] },
  { prefix: 'LA FORESTA', slug: 'edificio-la-foresta-i', priority: ['LA FORESTA 2.jpg', 'LA FORESTA 4.jpg', 'LA FORESTA 5.jpg', 'LA FORESTA 7.jpg'] },
  { prefix: 'PALMAS DE REÑACA', slug: 'edificio-palmas-de-renaca', priority: ['PALMAS DE REÑACA 4.jpg', 'PALMAS DE REÑACA 5.jpg', 'PALMAS DE REÑACA 8.jpg', 'PALMAS DE REÑACA 1.JPG', 'PALMAS DE REÑACA 2.JPG', 'PALMAS DE REÑACA 3.jpg'] },
  { prefix: 'PLAYAMAR', slug: 'edificios-playa-mar-i-y-ii', priority: ['PLAYAMAR 1.JPG', 'Playamar 3.JPG', 'PLAYAMAR 7.jpg', 'PLAYAMAR 8.jpg', 'PLAYAMAR 9.jpg', 'PLAYAMAR 10.JPG', 'PLAYAMAR 2.jpeg'] },
];

async function convertToWebp(srcPath, destPath, maxWidth = 1920, quality = 82) {
  await fs.mkdir(path.dirname(destPath), { recursive: true });
  const info = await sharp(srcPath)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality })
    .toFile(destPath);
  return { width: info.width, height: info.height };
}

async function main() {
  await fs.mkdir(OUTPUT_PUBLIC, { recursive: true });
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });

  const entries = await fs.readdir(SOURCE_ROOT, { withFileTypes: true });
  const projectDirs = entries
    .filter((e) => e.isDirectory() && /^\d{2}\s*-\s*/.test(e.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  const fotosDir = path.join(SOURCE_ROOT, 'fotos para pagina');
  const fotosFiles = (await fs.readdir(fotosDir)).filter((f) =>
    ALLOWED_EXTS.has(path.extname(f).toLowerCase())
  );

  const manifest = {
    projects: {},
    studio: {},
    extras: {},
  };

  // Track which files from "fotos para pagina" are merged into numbered projects
  const usedFotos = new Set();

  for (const dir of projectDirs) {
    const slug = toAsciiSlug(dir.name);
    const dirPath = path.join(SOURCE_ROOT, dir.name);
    const rawFiles = (await fs.readdir(dirPath))
      .filter((f) => ALLOWED_EXTS.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

    // Check high-res matches from "fotos para pagina"
    const mapping = FOTOS_MAPPING.find((m) => m.slug === slug);
    const orderedSources = [];

    if (mapping) {
      const matched = fotosFiles.filter((f) =>
        f.toLowerCase().startsWith(mapping.prefix.toLowerCase())
      );
      // Sort according to priority list first
      matched.sort((a, b) => {
        const ia = mapping.priority.findIndex((p) => p.toLowerCase() === a.toLowerCase());
        const ib = mapping.priority.findIndex((p) => p.toLowerCase() === b.toLowerCase());
        const va = ia === -1 ? 999 : ia;
        const vb = ib === -1 ? 999 : ib;
        return va - vb || a.localeCompare(b);
      });
      for (const f of matched) {
        usedFotos.add(f);
        orderedSources.push({ srcPath: path.join(fotosDir, f), label: f, highRes: true });
      }
    }

    for (const f of rawFiles) {
      orderedSources.push({ srcPath: path.join(dirPath, f), label: f, highRes: false });
    }

    if (orderedSources.length === 0) {
      continue;
    }

    const items = [];
    for (let i = 0; i < orderedSources.length; i++) {
      const item = orderedSources[i];
      const indexStr = String(i + 1).padStart(2, '0');
      const fileName = `${indexStr}.webp`;
      const destPath = path.join(OUTPUT_PUBLIC, 'projects', slug, fileName);
      try {
        const dims = await convertToWebp(item.srcPath, destPath, 1920, 82);
        items.push({
          src: `/media/projects/${slug}/${fileName}`,
          width: dims.width,
          height: dims.height,
          highRes: item.highRes,
        });
      } catch (err) {
        console.warn(`Warning: failed converting ${item.srcPath}: ${err.message}`);
      }
    }

    manifest.projects[slug] = items;
    console.log(`Processed ${slug}: ${items.length} images`);
  }

  // Remaining photos in "fotos para pagina" (e.g. Bordemar, Coraceros, Reina Victoria, Torremar, etc.)
  const remainingFotos = fotosFiles.filter((f) => !usedFotos.has(f)).sort();
  for (const f of remainingFotos) {
    const base = path.basename(f, path.extname(f));
    const groupSlug = toAsciiSlug(base.replace(/\s+\d+$/, ''));
    const fileSlug = toAsciiSlug(base) + '.webp';
    const destPath = path.join(OUTPUT_PUBLIC, 'extras', fileSlug);
    try {
      const dims = await convertToWebp(path.join(fotosDir, f), destPath, 1920, 82);
      if (!manifest.extras[groupSlug]) manifest.extras[groupSlug] = [];
      manifest.extras[groupSlug].push({
        src: `/media/extras/${fileSlug}`,
        width: dims.width,
        height: dims.height,
        name: base,
      });
    } catch (err) {
      console.warn(`Warning extra ${f}: ${err.message}`);
    }
  }

  // Team photo
  const teamSrc = path.join(SOURCE_ROOT, '_Material general', 'image6.png');
  const teamDest = path.join(OUTPUT_PUBLIC, 'studio', 'team.webp');
  try {
    const teamDims = await convertToWebp(teamSrc, teamDest, 1600, 84);
    manifest.studio.team = {
      src: '/media/studio/team.webp',
      width: teamDims.width,
      height: teamDims.height,
    };
  } catch (err) {
    console.warn(`Warning team image: ${err.message}`);
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`Manifest written to ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
