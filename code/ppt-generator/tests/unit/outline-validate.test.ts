import { describe, expect, it } from "vitest";

import type { Outline } from "../../lib/schema";
import { validateOutline } from "../../lib/outline/validate";

const makeOutline = (count: number): Outline => ({
  title: "测试",
  slides: Array.from({ length: count }, (_, index) => ({
    id: `s${index + 1}`,
    title: `第${index + 1}页`,
    bullets: [],
  })),
});

describe("validateOutline", () => {
  it("accepts outlines within limit", () => {
    const result = validateOutline(makeOutline(14));
    expect(result.valid).toBe(true);
    expect(result.warnings).toEqual([]);
  });

  it("flags outlines over the limit", () => {
    const result = validateOutline(makeOutline(15));
    expect(result.valid).toBe(false);
    expect(result.warnings[0]).toContain("14");
  });
});
