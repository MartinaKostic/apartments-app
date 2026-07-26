// heic-convert nema službene TS tipove — minimalna deklaracija za naš slučaj.
declare module "heic-convert" {
  interface HeicConvertOptions {
    buffer: Buffer | Uint8Array;
    format: "JPEG" | "PNG";
    quality?: number; // 0..1 (samo za JPEG)
  }
  function heicConvert(options: HeicConvertOptions): Promise<ArrayBuffer>;
  export = heicConvert;
}
