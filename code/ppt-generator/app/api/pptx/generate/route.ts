import { randomUUID } from "node:crypto";

import {
  PayloadTooLargeError,
  parseJsonWithLimit,
} from "../../../../lib/http/json";
import { FileJobStore } from "../../../../lib/jobstore/fs";
import type { ImageAsset, Outline } from "../../../../lib/schema";
import { buildPptx } from "../../../../lib/pptx/builder";

const JSON_HEADERS = { "content-type": "application/json" };

type PptxGenerateRequest = {
  outline?: Outline;
  images?: ImageAsset[];
  theme_id?: string;
};

export async function POST(request: Request) {
  let payload: PptxGenerateRequest;

  try {
    payload = await parseJsonWithLimit<PptxGenerateRequest>(request);
  } catch (error) {
    const isTooLarge = error instanceof PayloadTooLargeError;
    return new Response(
      JSON.stringify({
        error: isTooLarge ? "Payload too large" : "Invalid JSON",
      }),
      {
        status: isTooLarge ? 413 : 400,
        headers: JSON_HEADERS,
      },
    );
  }

  if (!payload.outline) {
    return new Response(JSON.stringify({ error: "Outline is required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  if (!payload.images || !Array.isArray(payload.images)) {
    return new Response(JSON.stringify({ error: "Images are required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  const jobId = randomUUID();
  const store = new FileJobStore();
  const now = new Date().toISOString();

  await store.create({
    id: jobId,
    status: "generating_pptx",
    outline: payload.outline,
    images: payload.images,
    createdAt: now,
    updatedAt: now,
  });

  try {
    const pptxPath = await buildPptx({
      outline: payload.outline,
      images: payload.images,
      filename: `${jobId}.pptx`,
    });

    await store.update(jobId, {
      status: "done",
      pptxPath,
    });

    return new Response(JSON.stringify({ job_id: jobId }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "PPTX generation failed";
    await store.update(jobId, {
      status: "failed",
      error: message,
    });
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}
