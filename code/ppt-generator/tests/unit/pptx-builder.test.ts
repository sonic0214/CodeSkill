import { mkdtemp, readFile, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

// @ts-expect-error jszip types are not included in this repo.
import JSZip from "jszip";

import type { ImageAsset, Outline } from "../../lib/schema";
import { buildPptx } from "../../lib/pptx/builder";

const tinyPng =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAgAB/9V8gAAAAABJRU5ErkJggg==";

describe("buildPptx", () => {
  it("writes pptx file to disk", async () => {
    const outline: Outline = {
      title: "测试标题",
      slides: [
        { id: "s1", title: "第一页", bullets: ["要点1"] },
      ],
    };
    const images: ImageAsset[] = [
      { slide_id: "cover", url: tinyPng },
      { slide_id: "s1", url: tinyPng },
    ];

    const outputDir = await mkdtemp(path.join(tmpdir(), "pptx-test-"));
    const filePath = await buildPptx({
      outline,
      images,
      outputDir,
      filename: "test.pptx",
    });

    const fileInfo = await stat(filePath);
    expect(fileInfo.isFile()).toBe(true);
    expect(fileInfo.size).toBeGreaterThan(0);
  });

  it("does not embed outline text in slides", async () => {
    const outline: Outline = {
      title: "测试标题",
      slides: [
        { id: "s1", title: "第一页", bullets: ["要点1"] },
      ],
    };
    const images: ImageAsset[] = [
      { slide_id: "cover", url: tinyPng },
      { slide_id: "s1", url: tinyPng },
    ];

    const outputDir = await mkdtemp(path.join(tmpdir(), "pptx-test-"));
    const filePath = await buildPptx({
      outline,
      images,
      outputDir,
      filename: "test-no-text.pptx",
    });

    const buffer = await readFile(filePath);
    const zip = await JSZip.loadAsync(buffer);
    const slideFiles = Object.keys(zip.files).filter((file) =>
      file.startsWith("ppt/slides/slide"),
    );

    const contents = await Promise.all(
      slideFiles.map((file) => zip.file(file)?.async("text")),
    );

    const combined = contents.filter(Boolean).join("\n");
    expect(combined).not.toContain("测试标题");
    expect(combined).not.toContain("第一页");
    expect(combined).not.toContain("要点1");
  });
});
