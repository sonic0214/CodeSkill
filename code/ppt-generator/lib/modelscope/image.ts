import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

import type { ImageAsset, ImageTaskTrace, Prompt } from "../schema";

const BASE_URL = "https://api-inference.modelscope.cn/v1";
const DEFAULT_MODEL = "Tongyi-MAI/Z-Image-Turbo";
const DEFAULT_POLL_INTERVAL_MS = 5000;
const DEFAULT_MAX_ATTEMPTS = 24;
const DEFAULT_IMAGE_SIZE = "2048x1152";

function readEnvNumber(
  name: string,
  fallback: number,
  allowZero = false,
): number {
  const raw = process.env[name];
  if (!raw) {
    return fallback;
  }
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    return fallback;
  }
  if (value === 0 && allowZero) {
    return 0;
  }
  return value > 0 ? value : fallback;
}

function readEnvString(name: string): string | undefined {
  const raw = process.env[name];
  if (!raw) {
    return undefined;
  }
  const value = raw.trim();
  return value.length > 0 ? value : undefined;
}

const getDefaultPollIntervalMs = () =>
  readEnvNumber(
    "MODELSCOPE_IMAGE_POLL_INTERVAL_MS",
    DEFAULT_POLL_INTERVAL_MS,
    true,
  );
const getDefaultMaxAttempts = () =>
  readEnvNumber(
    "MODELSCOPE_IMAGE_MAX_ATTEMPTS",
    DEFAULT_MAX_ATTEMPTS,
  );
const getDefaultImageSize = () =>
  readEnvString("MODELSCOPE_IMAGE_SIZE") ?? DEFAULT_IMAGE_SIZE;

type ImageGenerationOptions = {
  model?: string;
  size?: string;
  pollIntervalMs?: number;
  maxAttempts?: number;
  onTaskUpdate?: (trace: ImageTaskTrace) => void;
};

type ImageTaskResponse = {
  task_id?: string;
  task_status?: string;
  output_images?: string[];
  output?: {
    task_id?: string;
    images?: Array<{ url?: string }>;
    image_url?: string;
    url?: string;
  };
  status?: string;
  message?: string;
};

class ImageTaskError extends Error {
  taskId?: string;
  lastResponse?: ImageTaskResponse;

  constructor(
    message: string,
    taskId?: string,
    lastResponse?: ImageTaskResponse,
  ) {
    super(message);
    this.name = "ImageTaskError";
    this.taskId = taskId;
    this.lastResponse = lastResponse;
  }
}

function getToken(): string {
  const token = process.env.MODELSCOPE_TOKEN;
  if (!token) {
    throw new Error("MODELSCOPE_TOKEN environment variable is required");
  }
  return token;
}

async function createImageTask(
  prompt: string,
  options: ImageGenerationOptions,
): Promise<string> {
  const resolvedSize =
    options.size?.trim() || getDefaultImageSize();
  const token = getToken();
  const response = await fetch(`${BASE_URL}/images/generations`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${token}`,
      "X-ModelScope-Async-Mode": "true",
    },
    body: JSON.stringify({
      model: options.model ?? DEFAULT_MODEL,
      prompt,
      size: resolvedSize,
    }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`Image generation failed: ${response.status} ${text}`);
  }

  const data = (await response.json()) as ImageTaskResponse;
  const taskId = data.task_id ?? data.output?.task_id;
  if (!taskId) {
    throw new Error("Image generation failed: missing task_id");
  }

  return taskId;
}

function extractImageUrl(data: ImageTaskResponse): string | null {
  return (
    data.output_images?.[0] ??
    data.output?.images?.[0]?.url ??
    data.output?.image_url ??
    data.output?.url ??
    null
  );
}

async function fetchTaskStatus(taskId: string): Promise<ImageTaskResponse> {
  const token = getToken();
  const response = await fetch(`${BASE_URL}/tasks/${taskId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "X-ModelScope-Task-Type": "image_generation",
    },
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`Image task fetch failed: ${response.status} ${text}`);
  }

  return (await response.json()) as ImageTaskResponse;
}

async function waitForTask(
  taskId: string,
  options: ImageGenerationOptions,
): Promise<{ url: string; lastResponse?: ImageTaskResponse }> {
  const pollIntervalMs =
    options.pollIntervalMs ?? getDefaultPollIntervalMs();
  const maxAttempts = options.maxAttempts ?? getDefaultMaxAttempts();
  let lastResponse: ImageTaskResponse | undefined;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    let data: ImageTaskResponse;
    try {
      data = await fetchTaskStatus(taskId);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Image task fetch failed";
      throw new ImageTaskError(message, taskId, lastResponse);
    }
    const status = (data.task_status ?? data.status)?.toUpperCase();
    lastResponse = data;

    if (status === "SUCCEED" || status === "SUCCEEDED") {
      const imageUrl = extractImageUrl(data);
      if (!imageUrl) {
        throw new ImageTaskError(
          "Image task succeeded but missing url",
          taskId,
          lastResponse,
        );
      }
      return { url: imageUrl, lastResponse };
    }

    if (status === "FAILED") {
      throw new ImageTaskError(
        data.message ?? "Image task failed",
        taskId,
        lastResponse,
      );
    }

    if (attempt < maxAttempts - 1 && pollIntervalMs > 0) {
      await delay(pollIntervalMs);
    }
  }

  throw new ImageTaskError(
    "Image task polling timed out",
    taskId,
    lastResponse,
  );
}

export async function generateImages(
  prompts: Prompt[],
  options: ImageGenerationOptions = {},
): Promise<ImageAsset[]> {
  if (!Array.isArray(prompts) || prompts.length === 0) {
    throw new Error("Prompts are required");
  }

  const images: ImageAsset[] = [];
  const onTaskUpdate = options.onTaskUpdate;

  for (const prompt of prompts) {
    let taskId: string | undefined;
    try {
      taskId = await createImageTask(prompt.prompt_text, options);
      const { url, lastResponse } = await waitForTask(taskId, options);
      onTaskUpdate?.({
        slide_id: prompt.slide_id,
        task_id: taskId,
        last_response: lastResponse,
      });
      images.push({ slide_id: prompt.slide_id, url });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Image task failed";
      const lastResponse =
        error instanceof ImageTaskError ? error.lastResponse : undefined;
      onTaskUpdate?.({
        slide_id: prompt.slide_id,
        task_id: taskId,
        last_response: lastResponse,
        error: message,
      });
      throw error;
    }
  }

  return images;
}

export async function submitImageJob(
  prompts: Prompt[],
): Promise<{ job_id: string }> {
  if (!Array.isArray(prompts) || prompts.length === 0) {
    throw new Error("Prompts are required");
  }

  return { job_id: randomUUID() };
}
