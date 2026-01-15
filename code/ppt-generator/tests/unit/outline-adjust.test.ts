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

const baseOutline: Outline = {
  title: "原始标题",
  slides: [
    {
      id: "s1",
      title: "原始小节",
      bullets: ["要点一"],
    },
  ],
};

describe("/api/outline/adjust", () => {
  beforeEach(() => {
    adjustOutlineWithInstruction.mockReset();
  });

  it("returns adjusted outline for valid request", async () => {
    const adjusted: Outline = {
      title: "调整后标题",
      slides: [
        {
          id: "s1",
          title: "调整后小节",
          bullets: ["要点一", "要点二"],
        },
      ],
    };

    adjustOutlineWithInstruction.mockResolvedValue(adjusted);

    const response = await POST(
      new Request("http://localhost/api/outline/adjust", {
        method: "POST",
        body: JSON.stringify({
          outline: baseOutline,
          instruction: "补充要点",
        }),
      }),
    );

    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.outline).toEqual(adjusted);
    expect(adjustOutlineWithInstruction).toHaveBeenCalledWith(
      baseOutline,
      "补充要点",
    );
  });

  it("rejects missing outline", async () => {
    const response = await POST(
      new Request("http://localhost/api/outline/adjust", {
        method: "POST",
        body: JSON.stringify({ instruction: "合并" }),
      }),
    );

    expect(response.status).toBe(400);
  });

  it("rejects missing instruction", async () => {
    const response = await POST(
      new Request("http://localhost/api/outline/adjust", {
        method: "POST",
        body: JSON.stringify({ outline: baseOutline }),
      }),
    );

    expect(response.status).toBe(400);
  });
});
