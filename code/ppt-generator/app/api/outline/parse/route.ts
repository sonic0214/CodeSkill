import { generateOutlineFromArticle } from "../../../../lib/outline/generate";
import { validateOutline } from "../../../../lib/outline/validate";
import {
  PayloadTooLargeError,
  parseJsonWithLimit,
} from "../../../../lib/http/json";
import { redactSecrets } from "../../../../lib/logging/redact";
import type { Outline } from "../../../../lib/schema";

const JSON_HEADERS = { "content-type": "application/json" };

type ParseRequestBody = {
  markdown?: string;
};

export async function POST(request: Request) {
  let payload: ParseRequestBody;

  try {
    payload = await parseJsonWithLimit<ParseRequestBody>(request);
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

  if (!payload.markdown || typeof payload.markdown !== "string") {
    return new Response(JSON.stringify({ error: "文章内容不能为空" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  const markdown = payload.markdown.trim();

  if (!markdown) {
    return new Response(JSON.stringify({ error: "文章内容不能为空" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  let outline: Outline;

  try {
    outline = await generateOutlineFromArticle(markdown);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "大纲生成失败";
    const secrets = process.env.MODELSCOPE_TOKEN
      ? [process.env.MODELSCOPE_TOKEN]
      : [];
    const safeMessage = redactSecrets(message, secrets);
    console.error("Outline generation error:", safeMessage);
    return new Response(JSON.stringify({ error: safeMessage }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }

  const validation = validateOutline(outline);
  const responseBody = JSON.stringify({
    outline,
    warnings: validation.warnings,
  });

  if (!validation.valid) {
    return new Response(responseBody, {
      status: 422,
      headers: JSON_HEADERS,
    });
  }

  return new Response(responseBody, {
    status: 200,
    headers: JSON_HEADERS,
  });
}
