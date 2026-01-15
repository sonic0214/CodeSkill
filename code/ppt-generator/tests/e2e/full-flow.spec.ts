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

describe("full flow: markdown to pptx download", () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    mockFetch.mockClear();
    global.fetch = mockFetch;
  });

  it("completes full generation flow", async () => {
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
      expect(screen.getByText(/第一页/)).toBeInTheDocument(),
    );

    fireEvent.click(
      screen.getByRole("button", { name: "生成提示词" }),
    );

    await waitFor(() =>
      expect(
        screen.getByLabelText("提示词-封面"),
      ).toBeInTheDocument(),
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
