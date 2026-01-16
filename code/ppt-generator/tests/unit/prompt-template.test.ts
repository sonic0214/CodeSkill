import { describe, expect, it, vi } from "vitest";

const readTemplateFileMock = vi.hoisted(() => vi.fn());

vi.mock(
  "../../lib/prompt/template-loader",
  async (importOriginal) => {
    const actual = await importOriginal<
      typeof import("../../lib/prompt/template-loader")
    >();
    readTemplateFileMock.mockImplementation(actual.readTemplateFile);
    return {
      ...actual,
      readTemplateFile: readTemplateFileMock,
    };
  },
);

import type { Outline } from "../../lib/schema";
import { generatePrompts } from "../../lib/prompt/generate";

const outline: Outline = {
  title: "测试标题",
  slides: [
    {
      id: "s1",
      title: "第一页",
      bullets: ["要点1", "要点2"],
    },
    {
      id: "s2",
      title: "第二页",
      bullets: ["要点A"],
    },
  ],
};

describe("generatePrompts", () => {
  it("builds prompts from template and outline", async () => {
    const prompts = await generatePrompts(outline, "vector");

    expect(prompts).toHaveLength(3);
    expect(prompts[0].slide_id).toBe("cover");
    expect(prompts[0].prompt_text).toContain("你是一位专家级插画设计师");
    expect(prompts[0].prompt_text).toContain("测试标题");

    expect(prompts[1].slide_id).toBe("s1");
    expect(prompts[1].prompt_text).toContain("第一页");
    expect(prompts[1].prompt_text).toContain("要点1");
    expect(prompts[2].slide_id).toBe("s2");
    expect(prompts[2].prompt_text).toContain("第二页");
  });

  it("rejects unknown theme id", async () => {
    await expect(generatePrompts(outline, "unknown")).rejects.toThrow(
      "Unknown theme_id",
    );
  });
});

describe("loadPromptTemplate", () => {
  it("caches template content by theme id", async () => {
    readTemplateFileMock.mockClear();
    vi.resetModules();
    const { loadPromptTemplate } = await import(
      "../../lib/prompt/generate"
    );

    await loadPromptTemplate("vector");
    await loadPromptTemplate("vector");

    expect(readTemplateFileMock).toHaveBeenCalledTimes(1);
  });
});
