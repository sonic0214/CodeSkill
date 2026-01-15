import { describe, expect, it, vi } from "vitest";

import { POST } from "../../app/api/prompts/generate/route";

const generatePrompts = vi.hoisted(() => vi.fn());

vi.mock("../../lib/prompt/generate", () => ({
  generatePrompts,
}));

describe("/api/prompts/generate", () => {
  it("returns generated prompts for valid request", async () => {
    const outline = {
      title: "测试标题",
      slides: [
        { id: "s1", title: "第一页", bullets: ["要点1"] },
      ],
    };
    const mockPrompts = [
      { slide_id: "s1", prompt_text: "生成图片" },
    ];

    generatePrompts.mockResolvedValue(mockPrompts);

    const response = await POST(
      new Request("http://localhost/api/prompts/generate", {
        method: "POST",
        body: JSON.stringify({ outline, theme_id: "vector" }),
      }),
    );

    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.prompts).toEqual(mockPrompts);
  });

  it("rejects missing outline", async () => {
    const response = await POST(
      new Request("http://localhost/api/prompts/generate", {
        method: "POST",
        body: JSON.stringify({ theme_id: "vector" }),
      }),
    );

    expect(response.status).toBe(400);
  });

  it("rejects missing theme_id", async () => {
    const response = await POST(
      new Request("http://localhost/api/prompts/generate", {
        method: "POST",
        body: JSON.stringify({
          outline: {
            title: "测试",
            slides: [{ id: "s1", title: "页", bullets: [] }],
          },
        }),
      }),
    );

    expect(response.status).toBe(400);
  });
});
