import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import type { Prompt } from "../../lib/schema";
import { generateImages } from "../../lib/modelscope/image";

const createResponse = (payload: unknown) =>
  Promise.resolve({
    ok: true,
    status: 200,
    json: async () => payload,
  });

describe("ModelScope image client", () => {
  const originalToken = process.env.MODELSCOPE_TOKEN;
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    process.env.MODELSCOPE_TOKEN = "test-token";
    global.fetch = fetchMock as unknown as typeof fetch;
  });

  afterAll(() => {
    if (originalToken) {
      process.env.MODELSCOPE_TOKEN = originalToken;
    } else {
      delete process.env.MODELSCOPE_TOKEN;
    }
  });

  it("throws error when MODELSCOPE_TOKEN is missing", async () => {
    delete process.env.MODELSCOPE_TOKEN;

    await expect(
      generateImages([{ slide_id: "s1", prompt_text: "测试" }], {
        pollIntervalMs: 0,
        maxAttempts: 1,
      }),
    ).rejects.toThrow("MODELSCOPE_TOKEN environment variable is required");
  });

  it("generates images for prompts", async () => {
    const prompts: Prompt[] = [
      { slide_id: "s1", prompt_text: "图1" },
      { slide_id: "s2", prompt_text: "图2" },
    ];
    let createCount = 0;

    fetchMock.mockImplementation((input: RequestInfo) => {
      const url = typeof input === "string" ? input : input.url;
      if (url.endsWith("/images/generations")) {
        createCount += 1;
        const taskId = `task-${createCount}`;
        return createResponse({ task_id: taskId });
      }
      if (url.includes("/tasks/")) {
        const taskId = url.split("/").pop();
        return createResponse({
          status: "SUCCEEDED",
          output: {
            images: [{ url: `http://example.com/${taskId}.png` }],
          },
        });
      }
      return Promise.reject(new Error("Unexpected request"));
    });

    const images = await generateImages(prompts, {
      pollIntervalMs: 0,
      maxAttempts: 1,
    });

    expect(images).toEqual([
      {
        slide_id: "s1",
        url: expect.stringContaining("task-1"),
      },
      {
        slide_id: "s2",
        url: expect.stringContaining("task-2"),
      },
    ]);
  });

  it("includes default image size in generation request", async () => {
    const originalImageSize = process.env.MODELSCOPE_IMAGE_SIZE;
    process.env.MODELSCOPE_IMAGE_SIZE = "1024x576";

    fetchMock.mockImplementation((input: RequestInfo) => {
      const url = typeof input === "string" ? input : input.url;
      if (url.endsWith("/images/generations")) {
        return createResponse({ task_id: "task-1" });
      }
      if (url.includes("/tasks/")) {
        return createResponse({
          status: "SUCCEEDED",
          output: {
            images: [{ url: "http://example.com/task-1.png" }],
          },
        });
      }
      return Promise.reject(new Error("Unexpected request"));
    });

    try {
      await generateImages([{ slide_id: "s1", prompt_text: "图1" }], {
        pollIntervalMs: 0,
        maxAttempts: 1,
      });
      const createCall = fetchMock.mock.calls.find(
        ([input]) =>
          (typeof input === "string" ? input : input.url).endsWith(
            "/images/generations",
          ),
      );
      expect(createCall).toBeTruthy();
      const init = createCall?.[1] as RequestInit;
      const payload = JSON.parse(String(init?.body ?? "{}"));
      expect(payload.size).toBe("1024x576");
    } finally {
      if (originalImageSize) {
        process.env.MODELSCOPE_IMAGE_SIZE = originalImageSize;
      } else {
        delete process.env.MODELSCOPE_IMAGE_SIZE;
      }
    }
  });

  it("supports task_status and output_images responses", async () => {
    fetchMock.mockImplementation((input: RequestInfo) => {
      const url = typeof input === "string" ? input : input.url;
      if (url.endsWith("/images/generations")) {
        return createResponse({ task_id: "task-1" });
      }
      if (url.includes("/tasks/")) {
        return createResponse({
          task_status: "SUCCEED",
          output_images: ["http://example.com/task-1.png"],
        });
      }
      return Promise.reject(new Error("Unexpected request"));
    });

    const images = await generateImages(
      [{ slide_id: "s1", prompt_text: "图1" }],
      {
        pollIntervalMs: 0,
        maxAttempts: 1,
      },
    );

    expect(images).toEqual([
      { slide_id: "s1", url: "http://example.com/task-1.png" },
    ]);
  });

  it("uses env defaults when options are omitted", async () => {
    const originalMaxAttempts = process.env.MODELSCOPE_IMAGE_MAX_ATTEMPTS;
    const originalPollInterval = process.env.MODELSCOPE_IMAGE_POLL_INTERVAL_MS;

    process.env.MODELSCOPE_IMAGE_MAX_ATTEMPTS = "1";
    process.env.MODELSCOPE_IMAGE_POLL_INTERVAL_MS = "0";

    fetchMock.mockImplementation((input: RequestInfo) => {
      const url = typeof input === "string" ? input : input.url;
      if (url.endsWith("/images/generations")) {
        return createResponse({ task_id: "task-1" });
      }
      if (url.includes("/tasks/")) {
        return createResponse({ status: "RUNNING" });
      }
      return Promise.reject(new Error("Unexpected request"));
    });

    try {
      await expect(
        generateImages([{ slide_id: "s1", prompt_text: "图1" }]),
      ).rejects.toThrow("Image task polling timed out");
      expect(fetchMock).toHaveBeenCalledTimes(2);
    } finally {
      if (originalMaxAttempts) {
        process.env.MODELSCOPE_IMAGE_MAX_ATTEMPTS = originalMaxAttempts;
      } else {
        delete process.env.MODELSCOPE_IMAGE_MAX_ATTEMPTS;
      }
      if (originalPollInterval) {
        process.env.MODELSCOPE_IMAGE_POLL_INTERVAL_MS =
          originalPollInterval;
      } else {
        delete process.env.MODELSCOPE_IMAGE_POLL_INTERVAL_MS;
      }
    }
  });
});
