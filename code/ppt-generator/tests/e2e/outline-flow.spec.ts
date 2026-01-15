import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Home from "../../app/page";

describe("markdown to outline flow", () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal("fetch", mockFetch);
  });

  it("renders outline after submitting markdown", async () => {
    const outline = {
      title: "标题",
      slides: [{ id: "s1", title: "小节", bullets: ["要点"] }],
    };

    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ outline, warnings: [] }),
    });

    render(React.createElement(Home));

    fireEvent.change(screen.getByLabelText("Markdown"), {
      target: { value: "# 标题\n## 小节\n- 要点" },
    });
    fireEvent.click(screen.getByRole("button", { name: "生成大纲" }));

    await waitFor(() =>
      expect(screen.getByText(/小节/)).toBeInTheDocument(),
    );
    expect(screen.getByText("要点")).toBeInTheDocument();
  });
});
