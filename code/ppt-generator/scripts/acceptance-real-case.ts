import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { POST as parseOutline } from "../app/api/outline/parse/route";
import { POST as generatePrompts } from "../app/api/prompts/generate/route";
import { POST as generateImages } from "../app/api/images/generate/route";
import { GET as getJobStatus } from "../app/api/jobs/[jobId]/route";
import { POST as generatePptx } from "../app/api/pptx/generate/route";
import { GET as downloadPptx } from "../app/api/pptx/[jobId]/route";

const API_BASE_URL = "http://localhost";
const DEFAULT_THEME_ID = "vector";
const MAX_WAIT_MS = readEnvNumber(
  "ACCEPTANCE_MAX_WAIT_MS",
  6 * 60 * 1000,
);
const POLL_INTERVAL_MS = 5000;

const SAMPLE_MARKDOWN = `# 新品发布会
## 产品定位
- 面向中小企业
- 低学习成本
## 关键功能
- 一键生成大纲
- 可视化编辑
## 发布计划
- 内测：3 月
- 公测：4 月`;

type JsonValue = Record<string, unknown>;

const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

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

const requireEnv = (name: string) => {
  if (!process.env[name]) {
    throw new Error(`${name} environment variable is required`);
  }
};

const parseJsonResponse = async (
  response: Response,
): Promise<JsonValue> => {
  const text = await response.text();
  let payload: JsonValue;
  try {
    payload = text ? (JSON.parse(text) as JsonValue) : {};
  } catch {
    throw new Error(
      `Invalid JSON response (${response.status}): ${text}`,
    );
  }

  if (!response.ok) {
    throw new Error(
      `Request failed (${response.status}): ${JSON.stringify(payload)}`,
    );
  }

  return payload;
};

const createRequest = (pathName: string, init?: RequestInit) =>
  new Request(`${API_BASE_URL}${pathName}`, init);

const postJson = (pathName: string, body: JsonValue) =>
  createRequest(pathName, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

const getJson = (pathName: string) =>
  createRequest(pathName, { method: "GET" });

const waitForImages = async (jobId: string) => {
  const start = Date.now();
  for (;;) {
    const response = await getJobStatus(getJson(`/api/jobs/${jobId}`));
    const payload = (await parseJsonResponse(response)) as {
      status?: string;
      images?: Array<{ slide_id: string; url: string }>;
      error?: string;
    };

    if (payload.status === "done") {
      if (!payload.images || payload.images.length === 0) {
        throw new Error("Image job finished without images");
      }
      return payload.images;
    }

    if (payload.status === "failed") {
      throw new Error(payload.error ?? "Image job failed");
    }

    if (Date.now() - start > MAX_WAIT_MS) {
      throw new Error("Image job timed out");
    }

    await sleep(POLL_INTERVAL_MS);
  }
};

const run = async () => {
  requireEnv("MODELSCOPE_TOKEN");
  process.env.NODE_ENV = "production";

  const outlineResponse = await parseOutline(
    postJson("/api/outline/parse", { markdown: SAMPLE_MARKDOWN }),
  );
  const outlinePayload = (await parseJsonResponse(
    outlineResponse,
  )) as {
    outline?: { title?: string; slides?: unknown[] };
    warnings?: string[];
  };

  if (!outlinePayload.outline) {
    throw new Error("Outline response missing outline");
  }

  const promptsResponse = await generatePrompts(
    postJson("/api/prompts/generate", {
      outline: outlinePayload.outline,
      theme_id: DEFAULT_THEME_ID,
    }),
  );
  const promptsPayload = (await parseJsonResponse(
    promptsResponse,
  )) as {
    prompts?: Array<{ slide_id: string; prompt_text: string }>;
  };

  if (!promptsPayload.prompts || promptsPayload.prompts.length === 0) {
    throw new Error("Prompt generation returned empty prompts");
  }

  const imageJobResponse = await generateImages(
    postJson("/api/images/generate", {
      prompts: promptsPayload.prompts,
    }),
  );
  const imageJobPayload = (await parseJsonResponse(
    imageJobResponse,
  )) as { job_id?: string };

  if (!imageJobPayload.job_id) {
    throw new Error("Image job response missing job_id");
  }

  const images = await waitForImages(imageJobPayload.job_id);

  const pptxResponse = await generatePptx(
    postJson("/api/pptx/generate", {
      outline: outlinePayload.outline,
      images,
      theme_id: DEFAULT_THEME_ID,
    }),
  );
  const pptxPayload = (await parseJsonResponse(
    pptxResponse,
  )) as { job_id?: string };

  if (!pptxPayload.job_id) {
    throw new Error("PPTX generation response missing job_id");
  }

  const downloadResponse = await downloadPptx(
    getJson(`/api/pptx/${pptxPayload.job_id}`),
  );

  if (!downloadResponse.ok) {
    const errorText = await downloadResponse.text();
    throw new Error(
      `Download failed (${downloadResponse.status}): ${errorText}`,
    );
  }

  const arrayBuffer = await downloadResponse.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (buffer.length < 1024) {
    throw new Error("Downloaded PPTX appears empty");
  }

  if (buffer[0] !== 0x50 || buffer[1] !== 0x4b) {
    throw new Error("Downloaded PPTX is not a zip archive");
  }

  const outputDir = path.join(process.cwd(), "data", "acceptance");
  await mkdir(outputDir, { recursive: true });
  const outputPath = path.join(
    outputDir,
    `acceptance-${Date.now()}.pptx`,
  );
  await writeFile(outputPath, buffer);

  console.log("Acceptance case completed.");
  console.log(`Slides: ${outlinePayload.outline.slides?.length ?? 0}`);
  console.log(`PPTX path: ${outputPath}`);
  console.log(`PPTX size: ${buffer.length} bytes`);
};

run().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error("Acceptance case failed:", message);
  process.exit(1);
});
