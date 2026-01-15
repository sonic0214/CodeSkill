import { parseMarkdownToOutline } from "../../../../lib/outline/parse";
import { validateOutline } from "../../../../lib/outline/validate";

const JSON_HEADERS = { "content-type": "application/json" };

type ParseRequestBody = {
  markdown?: string;
};

export async function POST(request: Request) {
  let payload: ParseRequestBody;

  try {
    payload = (await request.json()) as ParseRequestBody;
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  if (!payload.markdown || typeof payload.markdown !== "string") {
    return new Response(JSON.stringify({ error: "Markdown is required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  const markdown = payload.markdown.trim();

  if (!markdown) {
    return new Response(JSON.stringify({ error: "Markdown is required" }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  const outline = parseMarkdownToOutline(markdown);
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
