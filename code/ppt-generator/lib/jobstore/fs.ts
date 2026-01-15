import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { Job } from "../schema";

export type JobStore = {
  create(job: Job): Promise<Job>;
  get(jobId: string): Promise<Job | null>;
  update(jobId: string, patch: Partial<Job>): Promise<Job>;
};

type FileJobStoreOptions = {
  baseDir?: string;
};

export class FileJobStore implements JobStore {
  private baseDir: string;

  constructor(options: FileJobStoreOptions = {}) {
    this.baseDir = options.baseDir ?? path.join(process.cwd(), "data", "jobs");
  }

  async create(job: Job): Promise<Job> {
    await this.ensureDir();
    await this.writeJob(job);
    return job;
  }

  async get(jobId: string): Promise<Job | null> {
    try {
      const data = await readFile(this.jobPath(jobId), "utf8");
      return JSON.parse(data) as Job;
    } catch (error) {
      if (this.isMissingFile(error)) {
        return null;
      }
      throw error;
    }
  }

  async update(jobId: string, patch: Partial<Job>): Promise<Job> {
    const existing = await this.get(jobId);
    if (!existing) {
      throw new Error(`Job not found: ${jobId}`);
    }

    const updated: Job = {
      ...existing,
      ...patch,
      id: jobId,
      updatedAt: new Date().toISOString(),
    };

    await this.writeJob(updated);
    return updated;
  }

  private jobPath(jobId: string): string {
    return path.join(this.baseDir, `${jobId}.json`);
  }

  private async ensureDir(): Promise<void> {
    await mkdir(this.baseDir, { recursive: true });
  }

  private async writeJob(job: Job): Promise<void> {
    await writeFile(this.jobPath(job.id), JSON.stringify(job, null, 2), "utf8");
  }

  private isMissingFile(error: unknown): boolean {
    return (
      error instanceof Error &&
      "code" in error &&
      (error as { code?: string }).code === "ENOENT"
    );
  }
}
