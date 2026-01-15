import { NextResponse } from "next/server";
import type { Outline } from "../../../../lib/schema";
import { adjustOutlineWithInstruction } from "../../../../lib/outline/adjust";
import { validateOutline } from "../../../../lib/outline/validate";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { outline, instruction } = body as {
      outline?: Outline;
      instruction?: string;
    };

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
    console.error("Outline adjustment error:", error);
    const message =
      error instanceof Error ? error.message : "大纲调整失败";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
