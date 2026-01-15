import { mkdtemp } from "node:fs/promises";
import path from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";

import { FileJobStore } from "../../lib/jobstore/fs";
import type { Job } from "../../lib/schema";

describe("FileJobStore", () => {
  it("creates, reads, and updates jobs", async () => {
    const baseDir = await mkdtemp(path.join(tmpdir(), "ppt-generator-jobs-"));
    const store = new FileJobStore({ baseDir });
    const createdAt = new Date().toISOString();

    const job: Job = {
      id: "job-1",
      status: "idle",
      createdAt,
      updatedAt: createdAt,
    };

    await store.create(job);
    const fetched = await store.get(job.id);

    expect(fetched).toEqual(job);

    const updated = await store.update(job.id, {
      status: "failed",
      error: "boom",
    });

    expect(updated.status).toBe("failed");
    expect(updated.error).toBe("boom");
    expect(updated.updatedAt).not.toBe(createdAt);

    const fetchedAfter = await store.get(job.id);
    expect(fetchedAfter?.status).toBe("failed");
  });

  it("returns null for missing job", async () => {
    const baseDir = await mkdtemp(path.join(tmpdir(), "ppt-generator-jobs-"));
    const store = new FileJobStore({ baseDir });

    const fetched = await store.get("missing-job");
    expect(fetched).toBeNull();
  });
});
