import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "../../app/api/pptx/generate/route";
import { GET } from "../../app/api/pptx/[jobId]/route";
import { FileJobStore } from "../../lib/jobstore/fs";

const buildPptx = vi.hoisted(() => vi.fn());

vi.mock("../../lib/pptx/builder", () => ({
  buildPptx,
}));

describe("/api/pptx", () => {
  beforeEach(() => {
    buildPptx.mockReset();
  });

  it("returns job_id for valid generate request", async () => {
    buildPptx.mockResolvedValue("/tmp/mock.pptx");

    const outline = {
      title: "测试",
      slides: [{ id: "s1", title: "页", bullets: [] }],
    };
    const images = [{ slide_id: "s1", url: "data:image/png;base64,AA==" }];

    const response = await POST(
      new Request("http://localhost/api/pptx/generate", {
        method: "POST",
        body: JSON.stringify({ outline, images, theme_id: "vector" }),
      }),
    );

    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.job_id).toBeTruthy();
  });

  it("rejects missing outline", async () => {
    const response = await POST(
      new Request("http://localhost/api/pptx/generate", {
        method: "POST",
        body: JSON.stringify({ images: [] }),
      }),
    );

    expect(response.status).toBe(400);
  });

  it("downloads pptx when job is ready", async () => {
    const store = new FileJobStore();
    const jobId = `pptx-${Date.now()}`;
    const outputDir = await mkdtemp(path.join(tmpdir(), "pptx-job-"));
    const pptxPath = path.join(outputDir, "file.pptx");
    await writeFile(pptxPath, "dummy");

    const now = new Date().toISOString();
    await store.create({
      id: jobId,
      status: "done",
      pptxPath,
      createdAt: now,
      updatedAt: now,
    });

    const response = await GET(
      new Request(`http://localhost/api/pptx/${jobId}`),
    );

    expect(response.status).toBe(200);
  });
});
