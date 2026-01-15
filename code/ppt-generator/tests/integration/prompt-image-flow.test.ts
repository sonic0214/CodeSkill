import { describe, expect, it, vi } from "vitest";

import { POST } from "../../app/api/prompts/generate/route";
import { POST as ImageGeneratePOST } from "../../app/api/images/generate/route";

const generatePrompts = vi.hoisted(() => vi.fn());
const submitImageJob = vi.hoisted(() => vi.fn());

vi.mock("../../lib/prompt/generate", () => ({
  generatePrompts,
}));

vi.mock("../../lib/modelscope/image", () => ({
  submitImageJob,
}));

describe("prompt + image job flow", () => {
  it("generates prompts and submits image jobs", async () => {
    const outline = {
      title: "测试",
      slides: [
        { id: "s1", title: "第一页", bullets: ["要点1"] },
        { id: "s2", title: "第二页", bullets: ["要点2"] },
      ],
    };

    generatePrompts.mockResolvedValue([
      { slide_id: "s1", prompt_text: "图1" },
      { slide_id: "s2", prompt_text: "图2" },
    ]);

    const promptResponse = await POST(
      new Request("http://localhost/api/prompts/generate", {
        method: "POST",
        body: JSON.stringify({ outline, theme_id: "vector" }),
      }),
    );

    expect(promptResponse.status).toBe(200);
    const promptData = await promptResponse.json();
    expect(promptData.prompts).toHaveLength(2);

    submitImageJob.mockResolvedValue({ job_id: "job123" });

    const imageResponse = await ImageGeneratePOST(
      new Request("http://localhost/api/images/generate", {
        method: "POST",
        body: JSON.stringify({ prompts: promptData.prompts }),
      }),
    );

    expect(imageResponse.status).toBe(200);
    const imageData = await imageResponse.json();
    expect(imageData.job_id).toBe("job123");
  });
});
