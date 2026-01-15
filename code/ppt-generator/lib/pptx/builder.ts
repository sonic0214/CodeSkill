import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

import PptxGenJS from "pptxgenjs";

import type { ImageAsset, Outline } from "../schema";

type BuildPptxOptions = {
  outline: Outline;
  images: ImageAsset[];
  outputDir?: string;
  filename?: string;
};

const SLIDE_WIDTH = 13.33;
const SLIDE_HEIGHT = 7.5;

function resolveMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") {
    return "image/jpeg";
  }
  return "image/png";
}

async function loadImageData(url: string): Promise<string> {
  if (url.startsWith("data:")) {
    return url;
  }

  if (url.startsWith("http://") || url.startsWith("https://")) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    const mimeType =
      response.headers.get("content-type") ?? "image/png";
    return `data:${mimeType};base64,${buffer.toString("base64")}`;
  }

  const buffer = await readFile(url);
  const mimeType = resolveMimeType(url);
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}

export async function buildPptx({
  outline,
  images,
  outputDir,
  filename,
}: BuildPptxOptions): Promise<string> {
  const targetDir =
    outputDir ?? path.join(process.cwd(), "data", "pptx");
  await mkdir(targetDir, { recursive: true });

  const fileName = filename ?? `pptx-${Date.now()}.pptx`;
  const filePath = path.join(targetDir, fileName);

  const imageMap = new Map(
    images.map((image) => [image.slide_id, image.url]),
  );

  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";

  const coverSlide = pptx.addSlide();
  const coverUrl = imageMap.get("cover");
  if (coverUrl) {
    const data = await loadImageData(coverUrl);
    coverSlide.addImage({
      data,
      x: 0,
      y: 0,
      w: SLIDE_WIDTH,
      h: SLIDE_HEIGHT,
    });
  }
  coverSlide.addText(outline.title, {
    x: 0.7,
    y: 0.6,
    w: SLIDE_WIDTH - 1.4,
    h: 1,
    fontSize: 36,
    bold: true,
    color: "FFFFFF",
  });

  for (const slide of outline.slides) {
    const pptxSlide = pptx.addSlide();
    const imageUrl = imageMap.get(slide.id);

    if (imageUrl) {
      const data = await loadImageData(imageUrl);
      pptxSlide.addImage({
        data,
        x: 0,
        y: 0,
        w: SLIDE_WIDTH,
        h: SLIDE_HEIGHT,
      });
    }

    pptxSlide.addText(slide.title, {
      x: 0.6,
      y: 0.4,
      w: SLIDE_WIDTH - 1.2,
      h: 0.6,
      fontSize: 24,
      bold: true,
      color: "FFFFFF",
    });

    if (slide.bullets.length > 0) {
      const bulletText = slide.bullets
        .map((bullet) => `• ${bullet}`)
        .join("\n");

      pptxSlide.addText(bulletText, {
        x: 0.8,
        y: 1.2,
        w: SLIDE_WIDTH - 1.6,
        h: SLIDE_HEIGHT - 1.6,
        fontSize: 18,
        color: "FFFFFF",
      });
    }
  }

  await pptx.writeFile({ fileName: filePath });
  return filePath;
}
