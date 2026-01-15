import { readFile } from "node:fs/promises";

import { FileJobStore } from "../../../../lib/jobstore/fs";

const JSON_HEADERS = { "content-type": "application/json" };

function getJobId(request: Request): string | null {
  try {
    const url = new URL(request.url);
    const parts = url.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const jobId = getJobId(request);
  if (!jobId) {
    return new Response(JSON.stringify({ error: "Job ID is required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  const store = new FileJobStore();
  const job = await store.get(jobId);

  if (!job) {
    return new Response(JSON.stringify({ error: "Job not found" }), {
      status: 404,
      headers: JSON_HEADERS,
    });
  }

  if (!job.pptxPath) {
    return new Response(JSON.stringify({ error: "PPTX not ready" }), {
      status: 409,
      headers: JSON_HEADERS,
    });
  }

  try {
    const fileBuffer = await readFile(job.pptxPath);
    return new Response(fileBuffer, {
      status: 200,
      headers: {
        "content-type":
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "content-disposition": `attachment; filename="${jobId}.pptx"`,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to read PPTX";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}
