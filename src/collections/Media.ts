import type { CollectionConfig, CollectionBeforeOperationHook } from "payload";
import sharp from "sharp";
import heicConvert from "heic-convert";

/**
 * Pretvara iPhone (HEIC/HEIF) fotke u JPG PRIJE nego ih Payload obradi.
 * Razlog: HEIC se ne prikazuje u web preglednicima, a Windows ga često
 * pošalje bez ispravnog tipa (application/octet-stream) pa ga Payload
 * uopće ne prepozna kao sliku. Ovdje ga presretnemo, konvertiramo u JPG
 * i ispravimo naziv/tip — dalje Payload sam generira thumbnail/card/hero.
 */
const convertHeicToJpeg: CollectionBeforeOperationHook = async ({ req, operation }) => {
  if (operation !== "create" && operation !== "update") return;

  const file = req.file;
  if (!file) return;

  const name = file.name || "";
  const mimetype = file.mimetype || "";
  const isHeic = /\.(heic|heif)$/i.test(name) || /hei[cf]/i.test(mimetype);
  if (!isHeic) return;

  try {
    // 1) Dekodiraj HEIC -> JPEG (heic-convert nosi vlastiti dekoder jer
    //    Windows sharp nema ugrađen HEVC codec).
    const source = file.tempFilePath
      ? await (await import("fs/promises")).readFile(file.tempFilePath)
      : file.data;
    const decoded = await heicConvert({ buffer: source, format: "JPEG", quality: 0.85 });

    // 2) Provuci kroz sharp radi ispravne orijentacije (iPhone EXIF rotacija).
    const jpeg = await sharp(Buffer.from(decoded)).rotate().jpeg({ quality: 82 }).toBuffer();

    file.data = jpeg;
    file.mimetype = "image/jpeg";
    file.name = name.replace(/\.(heic|heif)$/i, ".jpg");
    file.size = jpeg.length;
    // Payload (getImageSize) inače prvo čita tempFilePath — očistimo ga
    // da se koristi naš konvertirani buffer.
    if (file.tempFilePath) file.tempFilePath = undefined;

    req.payload.logger.info(`HEIC → JPG: ${name} pretvoren u ${file.name}`);
  } catch (err) {
    // Ako pretvorba ne uspije, pustimo original dalje umjesto da srušimo upload.
    req.payload.logger.error(`HEIC pretvorba nije uspjela za ${name}: ${String(err)}`);
  }
};

/**
 * Slike i datoteke (fotografije apartmana).
 * `upload` uključuje upload + automatsko generiranje manjih verzija (thumbnails).
 * Zasad se spremaju lokalno; kasnije prebacujemo na object storage (R2/S3).
 */
export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true, // slike su javno vidljive na stranici
  },
  hooks: {
    beforeOperation: [convertHeicToJpeg],
  },
  upload: {
    // Automatski generiraj optimizirane verzije pri uploadu
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 768 },
      { name: "hero", width: 1920 },
    ],
    focalPoint: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Opis slike (alt tekst)",
      // bitno za SEO i pristupačnost
    },
  ],
};
