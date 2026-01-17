import { describe, expect, it, vi } from "vitest";

import type { Job, Prompt } from "../../lib/schema";
import type { JobStore } from "../../lib/jobstore/fs";
import { runImageJob } from "../../app/api/images/generate/route";

const generateImages = vi.hoisted(() => vi.fn());

vi.mock("../../lib/modelscope/image", () => ({
  generateImages,
  submitImageJob: vi.fn(),
}));

class MemoryJobStore implements JobStore {
  private jobs = new Map<string, Job>();
  public updates: Job[] = [];

  async create(job: Job): Promise<Job> {
    this.jobs.set(job.id, job);
    return job;
  }

  async get(jobId: string): Promise<Job | null> {
    return this.jobs.get(jobId) ?? null;
  }

  async update(jobId: string, patch: Partial<Job>): Promise<Job> {
    const existing = this.jobs.get(jobId);
    if (!existing) {
      throw new Error(`Job not found: ${jobId}`);
    }
    const updated: Job = {
      ...existing,
      ...patch,
      id: jobId,
      updatedAt: new Date().toISOString(),
    };
    this.jobs.set(jobId, updated);
    this.updates.push(updated);
    return updated;
  }
}

describe("runImageJob", () => {
  it("stores task trace when image generation fails", async () => {
    const store = new MemoryJobStore();
    const prompts: Prompt[] = [
      { slide_id: "s1", prompt_text: "图1" },
    ];
    await store.create({
      id: "job-1",
      status: "generating_images",
      prompts,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    generateImages.mockImplementation(async (_prompts: Prompt[], options) => {
      options?.onTaskUpdate?.({
        slide_id: "s1",
        task_id: "task-123",
        last_response: { task_status: "FAILED", message: "bad" },
        error: "Image task failed",
      });
      throw new Error("Image task failed");
    });

    await runImageJob("job-1", prompts, store);

    const latest = store.updates.at(-1);
    expect(latest?.status).toBe("failed");
    expect(latest?.error).toBe("Image task failed");
    expect(latest?.image_tasks).toHaveLength(1);
    expect(latest?.image_tasks?.[0].task_id).toBe("task-123");
    const lastResponse = latest?.image_tasks?.[0]
      .last_response as Record<string, unknown> | undefined;
    expect(lastResponse).toMatchObject({
      task_status: "FAILED",
      message: "bad",
    });
  });
});
