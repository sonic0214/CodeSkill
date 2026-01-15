import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Outline } from "../../lib/schema";
import { POST } from "../../app/api/outline/adjust/route";

const { adjustOutlineWithInstruction } = vi.hoisted(() => ({
  adjustOutlineWithInstruction: vi.fn(),
}));

vi.mock(
  "../../lib/outline/adjust",
  () => ({
    adjustOutlineWithInstruction,
  }),
  { virtual: true },
);

const makeOutline = (count: number): Outline => ({
  title: "测试标题",
  slides: Array.from({ length: count }, (_, index) => ({
    id: `s${index + 1}`,
    title: `第${index + 1}页`,
    bullets: [],
  })),
});

describe("outline adjust + validate", () => {
  beforeEach(() => {
    adjustOutlineWithInstruction.mockReset();
  });

  it("blocks adjusted outline when slide limit exceeded", async () => {
    adjustOutlineWithInstruction.mockResolvedValue(makeOutline(11));

    const response = await POST(
      new Request("http://localhost/api/outline/adjust", {
        method: "POST",
        body: JSON.stringify({
          outline: makeOutline(2),
          instruction: "扩展内容",
        }),
      }),
    );

    expect(response.status).toBe(422);
    const data = await response.json();
    expect(data.warnings?.[0]).toContain("10");
  });
});
