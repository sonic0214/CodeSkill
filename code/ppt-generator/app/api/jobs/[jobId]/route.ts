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

  const total = job.prompts?.length ?? 0;
  const done = job.images?.length ?? 0;
  const progress =
    job.status === "done"
      ? 100
      : total > 0
        ? Math.round((done / total) * 100)
        : 0;

  return new Response(
    JSON.stringify({
      status: job.status,
      progress,
      images: job.images ?? [],
      error: job.error,
    }),
    {
      status: 200,
      headers: JSON_HEADERS,
    },
  );
}
