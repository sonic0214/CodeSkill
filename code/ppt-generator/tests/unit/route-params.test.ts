import { describe, expect, it } from "vitest";

import { getLastPathSegment } from "../../lib/http/route-params";

describe("getLastPathSegment", () => {
  it("returns last segment from request url", () => {
    const request = new Request("http://localhost/api/jobs/job123");
    expect(getLastPathSegment(request)).toBe("job123");
  });

  it("returns null when pathname has no segments", () => {
    const request = new Request("http://localhost/");
    expect(getLastPathSegment(request)).toBeNull();
  });

  it("returns last segment even when trailing slash exists", () => {
    const request = new Request("http://localhost/api/jobs/");
    expect(getLastPathSegment(request)).toBe("jobs");
  });
});
