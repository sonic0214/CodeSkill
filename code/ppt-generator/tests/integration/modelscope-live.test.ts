/* @vitest-environment node */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { redactSecrets } from "../../lib/logging/redact";
import { generateImages } from "../../lib/modelscope/image";
import { ModelScopeTextClient } from "../../lib/modelscope/text";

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
        log_path: LOG_PATH,
      };

      try {
        const textStart = Date.now();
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

        const imageStart = Date.now();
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
      }
    },
    TEST_TIMEOUT_MS,
  );
});
