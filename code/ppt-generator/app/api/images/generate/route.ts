import {
  PayloadTooLargeError,
  parseJsonWithLimit,
} from "../../../../lib/http/json";
import { FileJobStore, type JobStore } from "../../../../lib/jobstore/fs";
import type { ImageTaskTrace, Prompt } from "../../../../lib/schema";
import {
  generateImages,
  submitImageJob,
} from "../../../../lib/modelscope/image";

const JSON_HEADERS = { "content-type": "application/json" };

type ImageGenerateRequest = {
  prompts?: Prompt[];
};

export async function runImageJob(
  jobId: string,
  prompts: Prompt[],
  store: JobStore,
) {
  const taskTraces: ImageTaskTrace[] = [];
  const recordTrace = (trace: ImageTaskTrace) => {
    taskTraces.push(trace);
  };

  try {
    const images = await generateImages(prompts, {
      onTaskUpdate: recordTrace,
    });
    await store.update(jobId, {
      status: "done",
      images,
      image_tasks: taskTraces,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Image generation failed";
    await store.update(jobId, {
      status: "failed",
      error: message,
      image_tasks: taskTraces,
    });
  }
}

export async function POST(request: Request) {
  let payload: ImageGenerateRequest;

  try {
    payload = await parseJsonWithLimit<ImageGenerateRequest>(request);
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

  if (!payload.prompts || !Array.isArray(payload.prompts)) {
    return new Response(JSON.stringify({ error: "Prompts are required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  if (payload.prompts.length === 0) {
    return new Response(JSON.stringify({ error: "Prompts are required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  try {
    const { job_id } = await submitImageJob(payload.prompts);
    const store = new FileJobStore();
    const now = new Date().toISOString();

    await store.create({
      id: job_id,
      status: "generating_images",
      prompts: payload.prompts,
      createdAt: now,
      updatedAt: now,
    });

    if (process.env.NODE_ENV !== "test") {
      void runImageJob(job_id, payload.prompts, store);
    }

    return new Response(JSON.stringify({ job_id }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Image generation failed";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}
