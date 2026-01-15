import { describe, expect, it } from "vitest";

import { parseMarkdownToOutline } from "../../lib/outline/parse";
import { validateOutline } from "../../lib/outline/validate";

describe("outline parse + validate", () => {
  it("rejects outlines over the slide limit", () => {
    const markdown = [
      "# 标题",
      ...Array.from({ length: 11 }, (_, index) => `## 第${index + 1}页`),
    ].join("\n");

    const outline = parseMarkdownToOutline(markdown);
    const result = validateOutline(outline);

    expect(result.valid).toBe(false);
    expect(result.warnings[0]).toContain("10");
  });
});
