import OpenAI from "openai";

export interface TextGenerationOptions {
  prompt: string;
  maxTokens?: number;
  temperature?: number;
}

export interface TextGenerationResult {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

const DEFAULT_MODEL = "deepseek-ai/DeepSeek-V3.2";
const ENABLE_THINKING = true;

export class ModelScopeTextClient {
  private client: OpenAI;

  constructor() {
    const apiKey = process.env.MODELSCOPE_TOKEN;
    if (!apiKey) {
      throw new Error("MODELSCOPE_TOKEN environment variable is required");
    }

    this.client = new OpenAI({
      baseURL: "https://api-inference.modelscope.cn/v1",
      apiKey,
    });
  }

  async generate(
    options: TextGenerationOptions,
  ): Promise<TextGenerationResult> {
    try {
      const response = await this.client.chat.completions.create({
        model: DEFAULT_MODEL,
        messages: [{ role: "user", content: options.prompt }],
        max_tokens: options.maxTokens ?? 2048,
        temperature: options.temperature ?? 0.7,
        extra_body: {
          enable_thinking: ENABLE_THINKING,
        },
      });

      const content =
        response.choices?.[0]?.message?.content ?? "";

      return {
        content,
        usage: {
          promptTokens: response.usage?.prompt_tokens ?? 0,
          completionTokens: response.usage?.completion_tokens ?? 0,
          totalTokens: response.usage?.total_tokens ?? 0,
        },
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`ModelScope text generation failed: ${error.message}`);
      }
      throw new Error("ModelScope text generation failed: unknown error");
    }
  }

  async generateJson<T>(options: TextGenerationOptions): Promise<T> {
    const result = await this.generate({
      ...options,
      temperature: 0.3,
    });

    try {
      const parsed = JSON.parse(result.content);
      return parsed as T;
    } catch {
      throw new Error(
        `Failed to parse JSON response: ${result.content}`,
      );
    }
  }
}
