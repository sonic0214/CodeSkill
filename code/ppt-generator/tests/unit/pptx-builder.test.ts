import { mkdtemp, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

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
});
