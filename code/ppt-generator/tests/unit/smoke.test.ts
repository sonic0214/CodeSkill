import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Home from "../../app/page";

const createResponse = (payload: unknown) =>
  Promise.resolve({
    ok: true,
    status: 200,
    json: async () => payload,
  });

describe("smoke: business flows", () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    mockFetch.mockReset();
    global.fetch = mockFetch;
  });

  afterEach(() => {
    cleanup();
  });

  it("markdown -> outline", async () => {
    const outline = {
      title: "标题",
      slides: [{ id: "s1", title: "小节", bullets: ["要点"] }],
    };

    mockFetch.mockResolvedValue(
      createResponse({ outline, warnings: [] }),
    );

    render(React.createElement(Home));

    fireEvent.change(screen.getByLabelText("Markdown"), {
      target: { value: "# 标题\n## 小节\n- 要点" },
    });
    fireEvent.click(screen.getByRole("button", { name: "生成大纲" }));

    await waitFor(() =>
      expect(screen.getByText("1. 小节")).toBeInTheDocument(),
    );
  });

  it("outline adjust", async () => {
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

    await waitFor(() =>
      expect(screen.getByText("1. 小节")).toBeInTheDocument(),
    );

    const instructionInput = await screen.findByLabelText("调整指令");
    fireEvent.change(instructionInput, {
      target: { value: "补充要点" },
    });
    fireEvent.click(screen.getByRole("button", { name: "AI 调整" }));

    await waitFor(() =>
      expect(screen.getByText(/调整后小节/)).toBeInTheDocument(),
    );
  });

  it("full generation -> download ready", async () => {
    const outline = {
      title: "测试标题",
      slides: [
        { id: "s1", title: "第一页", bullets: ["要点1"] },
      ],
    };

    const prompts = [
      { slide_id: "cover", prompt_text: "封面提示" },
      { slide_id: "s1", prompt_text: "图片提示" },
    ];

    mockFetch.mockImplementation((input: RequestInfo) => {
      const url = typeof input === "string" ? input : input.url;
      if (url.includes("/api/outline/parse")) {
        return createResponse({ outline, warnings: [] });
      }
      if (url.includes("/api/prompts/generate")) {
        return createResponse({ prompts });
      }
      if (url.includes("/api/images/generate")) {
        return createResponse({ job_id: "job123" });
      }
      if (url.includes("/api/jobs/job123")) {
        return createResponse({
          status: "done",
          progress: 100,
          images: [
            { slide_id: "cover", url: "http://example.com/cover.png" },
            { slide_id: "s1", url: "http://example.com/img.png" },
          ],
        });
      }
      if (url.includes("/api/pptx/generate")) {
        return createResponse({ job_id: "pptx123" });
      }
      return Promise.reject(new Error("Unexpected request"));
    });

    render(React.createElement(Home));

    fireEvent.change(screen.getByLabelText("Markdown"), {
      target: { value: "# 测试标题\n## 第一页\n- 要点1" },
    });
    fireEvent.click(screen.getByRole("button", { name: "生成大纲" }));

    await waitFor(() =>
      expect(screen.getByText("1. 第一页")).toBeInTheDocument(),
    );

    fireEvent.click(
      screen.getByRole("button", { name: "生成提示词" }),
    );

    await waitFor(() =>
      expect(screen.getByLabelText("提示词-封面")).toBeInTheDocument(),
    );

    fireEvent.click(
      screen.getByRole("button", { name: "生成图片" }),
    );

    await waitFor(() =>
      expect(
        screen.getByRole("link", { name: "下载 PPTX" }),
      ).toBeInTheDocument(),
    );
  });
});
