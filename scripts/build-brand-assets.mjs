/**
 * Generates the site's icon files from the logo mark, public/brand/hotzonex-mark.svg.
 * The header and footer load the SVG itself; this writes the PNG copies that need a
 * fixed size:
 *
 *   public/brand/hotzonex-mark-512.png  512px  search engines (Organization logo)
 *   src/app/icon.png                    192px  browser tab and Android home screen
 *   src/app/apple-icon.png              180px  iPhone home screen
 *   src/app/favicon.ico            16/32/48px  legacy favicon
 *
 * It also cuts the office photo (img/office.png) into focused crops for the page
 * images (reception, services wall, equipment shelves and so on), so rows of cards
 * show different parts of the office rather than the same picture repeated:
 *
 *   src/assets/office/<crop>.jpg        imported by src/lib/office-images.ts
 *
 * The original round "HOTZONEX WIFI" badge stays in img/logo.png for print use only.
 * Run `npm run brand` after changing the mark or the office photo, then commit the outputs.
 */
import fs from "node:fs";
import path from "node:path";

import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const MARK = path.join(root, "public/brand/hotzonex-mark.svg");
const OFFICE = path.join(root, "img/office.png");

/**
 * Crop boxes in pixels on the 1536×1024 office photo: [left, top, width, height].
 * If the photo is replaced with a different shot, adjust these to match it.
 */
const OFFICE_CROPS = {
  reception: [700, 60, 836, 836],
  sign: [900, 100, 636, 460],
  servicesWall: [0, 30, 660, 580],
  equipment: [300, 80, 600, 400],
  workstations: [290, 230, 590, 470],
  desk: [760, 440, 776, 520],
  wide: [0, 0, 1536, 1024],
};

const png = (image) => image.png({ compressionLevel: 9, effort: 10 });

/** The mark rendered from its SVG at a given size. */
const mark = (size) => sharp(MARK, { density: Math.ceil((72 * size) / 64) }).resize(size, size);

/** ICO container holding PNG-encoded images (supported by every current browser). */
function toIco(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = header.length;
  images.forEach(({ size, data }, index) => {
    const entry = 6 + index * 16;
    header.writeUInt8(size >= 256 ? 0 : size, entry);
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });

  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

async function main() {
  if (!fs.existsSync(MARK)) throw new Error(`Mark not found: ${path.relative(root, MARK)}`);

  const outputs = [];
  const write = (relative, data) => {
    const file = path.join(root, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, data);
    outputs.push(`${relative} (${(data.length / 1024).toFixed(1)} KB)`);
  };

  write("public/brand/hotzonex-mark-512.png", await png(mark(512)).toBuffer());
  write("src/app/icon.png", await png(mark(192)).toBuffer());
  // iOS fills transparency with black, so the rounded corners sit on the brand blue.
  write(
    "src/app/apple-icon.png",
    await png(mark(180).flatten({ background: "#3a4fd7" })).toBuffer(),
  );

  const icoImages = await Promise.all(
    [16, 32, 48].map(async (size) => ({ size, data: await mark(size).png().toBuffer() })),
  );
  write("src/app/favicon.ico", toIco(icoImages));

  if (fs.existsSync(OFFICE)) {
    // Kept at their natural size; next/image resizes them per screen when served.
    for (const [name, [left, top, width, height]] of Object.entries(OFFICE_CROPS)) {
      const crop = await sharp(OFFICE)
        .extract({ left, top, width, height })
        .jpeg({ quality: 84, mozjpeg: true, progressive: true })
        .toBuffer();
      write(`src/assets/office/${name}.jpg`, crop);
    }
  }

  console.log(`Brand assets from img/:\n  ${outputs.join("\n  ")}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
