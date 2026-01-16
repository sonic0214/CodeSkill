import { describe, expect, it } from "vitest";

import { redactSecrets } from "../../lib/logging/redact";

describe("redactSecrets", () => {
  it("redacts bearer tokens and explicit secrets", () => {
    const token = "secret-token";
    const message = `Authorization: Bearer ${token}`;
    const result = redactSecrets(message, [token]);
    expect(result).toBe("Authorization: Bearer [REDACTED]");
  });

  it("redacts repeated secrets", () => {
    const secret = "abc123";
    const message = `token=${secret}; duplicate=${secret}`;
    const result = redactSecrets(message, [secret]);
    expect(result).toBe("token=[REDACTED]; duplicate=[REDACTED]");
  });
});
