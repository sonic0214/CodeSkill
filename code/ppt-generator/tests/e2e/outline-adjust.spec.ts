import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Home from "../../app/page";

const createResponse = (payload: unknown) =>
  Promise.resolve({
    ok: true,
    status: 200,
    json: async () => payload,
  });

describe("outline adjust flow", () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal("fetch", mockFetch);
  });

  it("applies AI adjustment to outline", async () => {
    const initialOutline = {
      title: "标题",
      slides: [{ id: "s1", title: "小节", bullets: ["要点一"] }],
    };
    const adjustedOutline = {
      title: "标题",
      slides: [{ id: "s1", title: "调整后小节", bullets: ["要点一", "要点二"] }],
    };

    mockFetch.mockImplementation((input: RequestInfo) => {
      const url = typeof input === "string" ? input : input.url;
      if (url.includes("/api/outline/parse")) {
        return createResponse({ outline: initialOutline, warnings: [] });
      }
      if (url.includes("/api/outline/adjust")) {
        return createResponse({ outline: adjustedOutline });
      }
      return Promise.reject(new Error("Unexpected request"));
    });

    render(React.createElement(Home));

    fireEvent.change(screen.getByLabelText("Markdown"), {
      target: { value: "# 标题\n## 小节\n- 要点一" },
    });
    fireEvent.click(screen.getByRole("button", { name: "生成大纲" }));

    await waitFor(() => expect(screen.getByText(/小节/)).toBeInTheDocument());

    fireEvent.change(screen.getByLabelText("调整指令"), {
      target: { value: "补充要点" },
    });
    fireEvent.click(screen.getByRole("button", { name: "AI 调整" }));

    await waitFor(() =>
      expect(screen.getByText("调整后小节")).toBeInTheDocument(),
    );
  });
});
