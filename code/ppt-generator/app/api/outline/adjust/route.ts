import { NextResponse } from "next/server";
import {
  InvalidJsonError,
  PayloadTooLargeError,
  parseJsonWithLimit,
} from "../../../../lib/http/json";
import { redactSecrets } from "../../../../lib/logging/redact";
import type { Outline } from "../../../../lib/schema";
import { adjustOutlineWithInstruction } from "../../../../lib/outline/adjust";
import { validateOutline } from "../../../../lib/outline/validate";

export async function POST(request: Request) {
  try {
    const payload = await parseJsonWithLimit<{
      outline?: Outline;
      instruction?: string;
    }>(request);
    const { outline, instruction } = payload;

    if (!outline) {
      return NextResponse.json(
        { error: "缺少 outline 参数" },
        { status: 400 },
      );
    }

    if (!instruction) {
      return NextResponse.json(
        { error: "缺少 instruction 参数" },
        { status: 400 },
      );
    }

    if (!instruction.trim()) {
      return NextResponse.json(
        { error: "调整指令不能为空" },
        { status: 400 },
      );
    }

    const adjustedOutline = await adjustOutlineWithInstruction(
      outline,
      instruction,
    );

    const validation = validateOutline(adjustedOutline);

    if (!validation.valid) {
      return NextResponse.json(
        {
          error: "调整后的大纲超出页数限制",
          warnings: validation.warnings,
        },
        { status: 422 },
      );
    }

    return NextResponse.json({ outline: adjustedOutline });
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return NextResponse.json(
        { error: "Payload too large" },
        { status: 413 },
      );
    }
    if (error instanceof InvalidJsonError) {
      return NextResponse.json(
        { error: "Invalid JSON" },
        { status: 400 },
      );
    }
    const message =
      error instanceof Error ? error.message : "大纲调整失败";
    const secrets = process.env.MODELSCOPE_TOKEN
      ? [process.env.MODELSCOPE_TOKEN]
      : [];
    const safeMessage = redactSecrets(message, secrets);
    console.error("Outline adjustment error:", safeMessage);
    return NextResponse.json({ error: safeMessage }, { status: 500 });
  }
}
