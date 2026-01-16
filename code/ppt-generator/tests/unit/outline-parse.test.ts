import { beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "../../app/api/outline/parse/route";
import { generateOutlineFromArticle } from "../../lib/outline/generate";
import { DEFAULT_MAX_SLIDES } from "../../lib/outline/validate";

const generateJson = vi.hoisted(() => vi.fn());
const ModelScopeTextClient = vi.hoisted(() =>
  vi.fn().mockImplementation(function ModelScopeTextClient() {
    return { generateJson };
  }),
);

vi.mock("../../lib/modelscope/text", () => ({
  ModelScopeTextClient,
}));

beforeEach(() => {
  generateJson.mockReset();
  ModelScopeTextClient.mockClear();
});

describe("generateOutlineFromArticle", () => {
  it("builds outline from LLM draft", async () => {
    generateJson.mockResolvedValue({
      title: "测试标题",
      slides: [
        {
          title: "第一部分",
          bullets: ["要点一", "要点二"],
        },
      ],
    });

    const outline = await generateOutlineFromArticle("测试文章");

    expect(outline.title).toBe("测试标题");
    expect(outline.slides).toHaveLength(1);
    expect(outline.slides[0].id).toBe("s1");
    expect(outline.slides[0].title).toBe("第一部分");
    expect(outline.slides[0].bullets).toEqual(["要点一", "要点二"]);
  });

  it("fills defaults when title is missing", async () => {
    generateJson.mockResolvedValue({
      slides: [
        {
          bullets: ["要点"],
        },
      ],
    });

    const outline = await generateOutlineFromArticle("测试文章");

    expect(outline.title).toBe("未命名标题");
    expect(outline.slides[0].title).toBe("第1页");
  });

  it("injects template variables", async () => {
    generateJson.mockResolvedValue({
      title: "标题",
      slides: [
        {
          title: "小节",
          bullets: [],
        },
      ],
    });

    await generateOutlineFromArticle("测试文章内容");

    const prompt = generateJson.mock.calls[0]?.[0]?.prompt ?? "";
    expect(prompt).toContain("测试文章内容");
    expect(prompt).toContain("对主题有基础认知的职场人");
    expect(prompt).toContain("在10分钟内讲清核心观点并促成理解/行动");
    expect(prompt).toContain(String(DEFAULT_MAX_SLIDES));
    expect(prompt).toContain("不要使用 Markdown 代码块");
    expect(prompt).not.toContain("{ARTICLE}");
  });
});

describe("/api/outline/parse", () => {
  it("returns outline JSON for valid markdown", async () => {
    const markdown = ["# 标题", "## 小节", "- 要点"].join("\n");
    generateJson.mockResolvedValue({
      title: "标题",
      slides: [
        {
          title: "小节",
          bullets: ["要点"],
        },
      ],
    });
    const response = await POST(
      new Request("http://localhost/api/outline/parse", {
        method: "POST",
        body: JSON.stringify({ markdown }),
      }),
    );

    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.outline.title).toBe("标题");
    expect(data.outline.slides).toHaveLength(1);
    expect(data.warnings).toEqual([]);
  });

  it("rejects empty markdown", async () => {
    const response = await POST(
      new Request("http://localhost/api/outline/parse", {
        method: "POST",
        body: JSON.stringify({ markdown: "   " }),
      }),
    );

    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("文章内容不能为空");
  });

  it("rejects payloads that exceed size limit", async () => {
    const markdown = "a".repeat(100_001);
    const response = await POST(
      new Request("http://localhost/api/outline/parse", {
        method: "POST",
        body: JSON.stringify({ markdown }),
      }),
    );

    expect(response.status).toBe(413);
    const data = await response.json();
    expect(data.error).toBe("Payload too large");
  });
});
