import type { Outline } from "../../../../lib/schema";
import {
  PayloadTooLargeError,
  parseJsonWithLimit,
} from "../../../../lib/http/json";
import { generatePrompts } from "../../../../lib/prompt/generate";

const JSON_HEADERS = { "content-type": "application/json" };

type PromptRequestBody = {
  outline?: Outline;
  theme_id?: string;
};

export async function POST(request: Request) {
  let payload: PromptRequestBody;

  try {
    payload = await parseJsonWithLimit<PromptRequestBody>(request);
  } catch (error) {
    const isTooLarge = error instanceof PayloadTooLargeError;
    return new Response(
      JSON.stringify({
        error: isTooLarge ? "Payload too large" : "Invalid JSON",
      }),
      {
        status: isTooLarge ? 413 : 400,
        headers: JSON_HEADERS,
      },
    );
  }

  if (!payload.outline) {
    return new Response(JSON.stringify({ error: "Outline is required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  if (!payload.theme_id || typeof payload.theme_id !== "string") {
    return new Response(JSON.stringify({ error: "theme_id is required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  try {
    const prompts = await generatePrompts(payload.outline, payload.theme_id);
    return new Response(JSON.stringify({ prompts }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Prompt generation failed";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}
