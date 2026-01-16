/* @vitest-environment node */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { redactSecrets } from "../../lib/logging/redact";
import { generateImages } from "../../lib/modelscope/image";
import { ModelScopeTextClient } from "../../lib/modelscope/text";

const BODY_PREVIEW_LIMIT = 2000;

const SHOULD_RUN =
  process.env.MODELSCOPE_LIVE_TEST === "1" &&
  !!process.env.MODELSCOPE_TOKEN;

const LOG_DIR =
  process.env.MODELSCOPE_LIVE_LOG_DIR ??
  path.join(process.cwd(), "data", "logs");

const TEST_TIMEOUT_MS = readEnvNumber(
  "MODELSCOPE_LIVE_TEST_TIMEOUT_MS",
  12 * 60 * 1000,
);

const LOG_PATH = path.join(
  LOG_DIR,
  `modelscope-live-${new Date().toISOString().replace(/[:.]/g, "-")}.json`,
);

type LiveLog = {
  started_at: string;
  finished_at?: string;
  ok: boolean;
  env: {
    poll_interval_ms?: string;
    max_attempts?: string;
  };
  requests: LiveRequestLog[];
  text?: {
    ok: boolean;
    duration_ms: number;
    content_excerpt: string;
    usage?: unknown;
    error?: string;
  };
  image?: {
    ok: boolean;
    duration_ms: number;
    images?: Array<{ slide_id: string; url_preview: string }>;
    error?: string;
  };
  error?: string;
  log_path: string;
};

type LiveRequestLog = {
  id: number;
  method: string;
  url: string;
  request_headers: Record<string, string>;
  request_body_preview?: string;
  request_body_length?: number;
  response_status?: number;
  response_headers?: Record<string, string>;
  response_body_preview?: string;
  response_body_length?: number;
  duration_ms?: number;
  error?: string;
};

function readEnvNumber(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) {
    return fallback;
  }
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    return fallback;
  }
  return value > 0 ? value : fallback;
}

async function writeLog(payload: LiveLog) {
  await mkdir(LOG_DIR, { recursive: true });
  await writeFile(LOG_PATH, JSON.stringify(payload, null, 2), "utf8");
}

const sanitizeHeaders = (headers: Headers) => {
  const result: Record<string, string> = {};
  for (const [key, value] of headers.entries()) {
    if (key.toLowerCase() === "authorization") {
      result[key] = "Bearer [REDACTED]";
      continue;
    }
    result[key] = value;
  }
  return result;
};

const sanitizePayload = (value: string, secrets: string[]) =>
  redactSecrets(value, secrets).slice(0, BODY_PREVIEW_LIMIT);

const createLoggingFetch = (
  realFetch: typeof fetch,
  requests: LiveRequestLog[],
  secrets: string[],
) => {
  return async (input: RequestInfo, init?: RequestInit) => {
    const request = input instanceof Request
      ? new Request(input, init)
      : new Request(input, init);
    const entry: LiveRequestLog = {
      id: requests.length + 1,
      method: request.method,
      url: request.url,
      request_headers: sanitizeHeaders(request.headers),
    };
    try {
      const requestBody = await request.clone().text();
      if (requestBody) {
        entry.request_body_length = requestBody.length;
        entry.request_body_preview = sanitizePayload(
          requestBody,
          secrets,
        );
      }
    } catch {
      // ignore request body read errors
    }

    const start = Date.now();
    try {
      const response = await realFetch(input, init);
      entry.duration_ms = Date.now() - start;
      entry.response_status = response.status;
      entry.response_headers = sanitizeHeaders(response.headers);
      try {
        const responseBody = await response.clone().text();
        if (responseBody) {
          entry.response_body_length = responseBody.length;
          entry.response_body_preview = sanitizePayload(
            responseBody,
            secrets,
          );
        }
      } catch {
        // ignore response body read errors
      }
      requests.push(entry);
      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);
      entry.duration_ms = Date.now() - start;
      entry.error = sanitizePayload(message, secrets);
      requests.push(entry);
      throw error;
    }
  };
};

describe("ModelScope live connectivity", () => {
  (SHOULD_RUN ? it : it.skip)(
    "validates text + image endpoints",
    async () => {
      const secrets = process.env.MODELSCOPE_TOKEN
        ? [process.env.MODELSCOPE_TOKEN]
        : [];
      const log: LiveLog = {
        started_at: new Date().toISOString(),
        ok: false,
        env: {
          poll_interval_ms:
            process.env.MODELSCOPE_IMAGE_POLL_INTERVAL_MS,
          max_attempts: process.env.MODELSCOPE_IMAGE_MAX_ATTEMPTS,
        },
        requests: [],
        log_path: LOG_PATH,
      };

      const originalFetch = global.fetch;
      global.fetch = createLoggingFetch(
        originalFetch,
        log.requests,
        secrets,
      );

      try {
        const errors: string[] = [];

        const textStart = Date.now();
        try {
          const textClient = new ModelScopeTextClient();
          const textResult = await textClient.generate({
            prompt: "只回复 OK。",
            maxTokens: 32,
            temperature: 0,
          });
          const textContent = textResult.content?.trim() ?? "";
          log.text = {
            ok: textContent.length > 0,
            duration_ms: Date.now() - textStart,
            content_excerpt: textContent.slice(0, 120),
            usage: textResult.usage,
          };

          expect(textContent.length).toBeGreaterThan(0);
        } catch (error) {
          const message =
            error instanceof Error ? error.message : String(error);
          const safeMessage = redactSecrets(message, secrets);
          log.text = {
            ok: false,
            duration_ms: Date.now() - textStart,
            content_excerpt: "",
            error: safeMessage,
          };
          errors.push(`text: ${safeMessage}`);
        }

        const imageStart = Date.now();
        try {
          const images = await generateImages([
            {
              slide_id: "s1",
              prompt_text: "minimal flat vector icon of a rocket, no text",
            },
          ]);

          log.image = {
            ok: images.length === 1 && images[0]?.url?.length > 0,
            duration_ms: Date.now() - imageStart,
            images: images.map((image) => ({
              slide_id: image.slide_id,
              url_preview: image.url.slice(0, 120),
            })),
          };

          expect(images.length).toBe(1);
          expect(images[0].url.length).toBeGreaterThan(0);
        } catch (error) {
          const message =
            error instanceof Error ? error.message : String(error);
          const safeMessage = redactSecrets(message, secrets);
          log.image = {
            ok: false,
            duration_ms: Date.now() - imageStart,
            error: safeMessage,
          };
          errors.push(`image: ${safeMessage}`);
        }

        if (errors.length > 0) {
          throw new Error(errors.join(" | "));
        }

        log.ok = true;
        log.finished_at = new Date().toISOString();
        await writeLog(log);
        console.info(`ModelScope live log: ${LOG_PATH}`);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);
        const safeMessage = redactSecrets(message, secrets);
        log.ok = false;
        log.error = safeMessage;
        log.finished_at = new Date().toISOString();
        await writeLog(log);
        console.error(`ModelScope live log: ${LOG_PATH}`);
        throw error;
      } finally {
        global.fetch = originalFetch;
      }
    },
    TEST_TIMEOUT_MS,
  );
});
