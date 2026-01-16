import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Home from "../../app/page";
import { POST as parseOutline } from "../../app/api/outline/parse/route";
import { POST as generatePromptsApi } from "../../app/api/prompts/generate/route";
import { POST as generateImagesApi } from "../../app/api/images/generate/route";
import { GET as getJobStatusApi } from "../../app/api/jobs/[jobId]/route";
import { POST as generatePptxApi } from "../../app/api/pptx/generate/route";

const mockGenerateImages = vi.hoisted(() => vi.fn());
const mockSubmitImageJob = vi.hoisted(() => vi.fn());

vi.mock("../../lib/modelscope/image", () => ({
  generateImages: mockGenerateImages,
  submitImageJob: mockSubmitImageJob,
}));

type ApiHandler = (request: Request) => Promise<Response> | Response;

const API_BASE_URL = "http://localhost";
const SMOKE_IMAGE_DATA =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=";

const resolveApiHandler = (request: Request): ApiHandler | null => {
  const url = new URL(request.url);
  const method = request.method.toUpperCase();

  if (method === "POST" && url.pathname === "/api/outline/parse") {
    return parseOutline;
  }
  if (method === "POST" && url.pathname === "/api/prompts/generate") {
    return generatePromptsApi;
  }
  if (method === "POST" && url.pathname === "/api/images/generate") {
    return generateImagesApi;
  }
  if (method === "GET" && url.pathname.startsWith("/api/jobs/")) {
    return getJobStatusApi;
  }
  if (method === "POST" && url.pathname === "/api/pptx/generate") {
    return generatePptxApi;
  }

  return null;
};

const createApiFetch = () => async (
  input: RequestInfo,
  init?: RequestInit,
) => {
  const request =
    input instanceof Request
      ? input
      : new Request(
          input.startsWith("http")
            ? input
            : `${API_BASE_URL}${input}`,
          init,
        );

  const handler = resolveApiHandler(request);
  if (!handler) {
    throw new Error(
      `Unhandled request: ${request.method} ${request.url}`,
    );
  }

  return handler(request);
};

describe("full flow: markdown to pptx download", () => {
  const originalFetch = global.fetch;
  const originalNodeEnv = process.env.NODE_ENV;

  beforeEach(() => {
    process.env.NODE_ENV = "production";
    mockGenerateImages.mockResolvedValue([
      { slide_id: "cover", url: SMOKE_IMAGE_DATA },
      { slide_id: "s1", url: SMOKE_IMAGE_DATA },
    ]);
    mockSubmitImageJob.mockResolvedValue({ job_id: "job123" });
    global.fetch = createApiFetch();
  });

  afterEach(() => {
    process.env.NODE_ENV = originalNodeEnv;
    global.fetch = originalFetch;
    vi.clearAllMocks();
  });

  it("completes full generation flow", async () => {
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

    await waitFor(
      () =>
        expect(
          screen.getByRole("link", { name: "下载 PPTX" }),
        ).toBeInTheDocument(),
      { timeout: 10000 },
    );
  }, 20000);
});
