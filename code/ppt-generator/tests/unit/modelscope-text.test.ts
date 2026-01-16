import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { ModelScopeTextClient } from "../../lib/modelscope/text";

const mockCreate = vi.hoisted(() => vi.fn());

vi.mock("openai", () => ({
  default: class {
    responses = {
      create: mockCreate,
    };
  },
}));

describe("ModelScopeTextClient", () => {
  const originalToken = process.env.MODELSCOPE_TOKEN;

  beforeEach(() => {
    mockCreate.mockReset();
    process.env.MODELSCOPE_TOKEN = "test-token";
  });

  afterAll(() => {
    if (originalToken) {
      process.env.MODELSCOPE_TOKEN = originalToken;
    } else {
      delete process.env.MODELSCOPE_TOKEN;
    }
  });

  it("throws error when MODELSCOPE_TOKEN is missing", async () => {
    delete process.env.MODELSCOPE_TOKEN;

    await expect(() => new ModelScopeTextClient()).toThrow(
      "MODELSCOPE_TOKEN environment variable is required",
    );
  });

  it("generates text successfully", async () => {
    mockCreate.mockResolvedValue({
      output: [{ content: [{ text: "Generated response" }] }],
      usage: { total_tokens: 50 },
    });

    const client = new ModelScopeTextClient();
    const result = await client.generate({ prompt: "Test prompt" });

    expect(result.content).toBe("Generated response");
    expect(result.usage?.totalTokens).toBe(50);
    expect(mockCreate).toHaveBeenCalledWith({
      model: "deepseek-ai/DeepSeek-V3.2",
      input: "Test prompt",
      parameters: {
        max_tokens: 2048,
        temperature: 0.7,
        result: {
          format: {
            type: "text",
          },
        },
      },
    });
  });

  it("generates JSON successfully", async () => {
    const mockData = { title: "Test", items: ["a", "b"] };
    mockCreate.mockResolvedValue({
      output: [{ content: [{ text: JSON.stringify(mockData) }] }],
      usage: { total_tokens: 30 },
    });

    const client = new ModelScopeTextClient();
    const result = await client.generateJson<{ title: string; items: string[] }>({
      prompt: "Generate JSON",
    });

    expect(result).toEqual(mockData);
  });

  it("throws error on JSON parse failure", async () => {
    mockCreate.mockResolvedValue({
      output: [{ content: [{ text: "Not valid JSON" }] }],
    });

    const client = new ModelScopeTextClient();

    await expect(
      client.generateJson({ prompt: "Generate JSON" }),
    ).rejects.toThrow("Failed to parse JSON response");
  });

  it("throws error on API failure", async () => {
    mockCreate.mockRejectedValue(new Error("API Error"));

    const client = new ModelScopeTextClient();

    await expect(
      client.generate({ prompt: "Test" }),
    ).rejects.toThrow("ModelScope text generation failed: API Error");
  });

  it("uses default parameters when options not provided", async () => {
    mockCreate.mockResolvedValue({
      output: [{ content: [{ text: "Response" }] }],
    });

    const client = new ModelScopeTextClient();
    await client.generate({ prompt: "Test" });

    expect(mockCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        parameters: expect.objectContaining({
          max_tokens: 2048,
          temperature: 0.7,
        }),
      }),
    );
  });

  it("overrides default parameters when provided", async () => {
    mockCreate.mockResolvedValue({
      output: [{ content: [{ text: "Response" }] }],
    });

    const client = new ModelScopeTextClient();
    await client.generate({
      prompt: "Test",
      maxTokens: 1000,
      temperature: 0.5,
    });

    expect(mockCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        parameters: expect.objectContaining({
          max_tokens: 1000,
          temperature: 0.5,
        }),
      }),
    );
  });
});
