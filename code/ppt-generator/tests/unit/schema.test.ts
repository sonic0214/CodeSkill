import { describe, expect, it } from "vitest";

import { JOB_STATUSES } from "../../lib/schema";

describe("schema job status list", () => {
  it("contains required statuses", () => {
    expect(JOB_STATUSES).toContain("idle");
    expect(JOB_STATUSES).toContain("done");
    expect(JOB_STATUSES).toContain("failed");
  });
});
