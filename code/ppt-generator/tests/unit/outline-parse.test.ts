import { describe, expect, it } from "vitest";

import { POST } from "../../app/api/outline/parse/route";
import { parseMarkdownToOutline } from "../../lib/outline/parse";

describe("parseMarkdownToOutline", () => {
  it("builds outline from headings and bullets", () => {
    const markdown = [
      "# 测试标题",
      "## 第一部分",
      "- 要点一",
      "- 要点二",
      "### 第二部分",
      "1. 要点三",
    ].join("\n");

    const outline = parseMarkdownToOutline(markdown);

    expect(outline.title).toBe("测试标题");
    expect(outline.slides).toHaveLength(2);
    expect(outline.slides[0].title).toBe("第一部分");
    expect(outline.slides[0].bullets).toEqual(["要点一", "要点二"]);
    expect(outline.slides[1].title).toBe("第二部分");
    expect(outline.slides[1].bullets).toEqual(["要点三"]);
  });

  it("falls back to default title when missing H1", () => {
    const markdown = ["## 无标题", "- 要点"].join("\n");
    const outline = parseMarkdownToOutline(markdown);
    expect(outline.title).toBe("未命名标题");
    expect(outline.slides).toHaveLength(1);
  });
});

describe("/api/outline/parse", () => {
  it("returns outline JSON for valid markdown", async () => {
    const markdown = ["# 标题", "## 小节", "- 要点"].join("\n");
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
    expect(data.error).toBe("Markdown is required");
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
