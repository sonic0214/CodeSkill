import type { Outline } from "../schema";
import { ModelScopeTextClient } from "../modelscope/text";
import { DEFAULT_MAX_SLIDES } from "./validate";

const ADJUST_SYSTEM_PROMPT = `你是PPT大纲调整专家。根据用户指令调整现有大纲结构。

规则：
- 仅依据用户指令调整，不新增原文未提及的内容
- 保持每页3-5个要点，单条<=20字
- 调整后总页数不超过${DEFAULT_MAX_SLIDES}页
- 保持 slide id 唯一性
- 输出严格JSON格式，不包含其他文字

输出格式（严格JSON）：
{
  "title": "...",
  "slides": [
    {"id": "s1", "title": "...", "bullets": ["..."]}
  ]
}`;

export async function adjustOutlineWithInstruction(
  outline: Outline,
  instruction: string,
): Promise<Outline> {
  if (!instruction?.trim()) {
    throw new Error("调整指令不能为空");
  }

  const client = new ModelScopeTextClient();

  const currentOutline = JSON.stringify(outline, null, 2);

  const prompt = `${ADJUST_SYSTEM_PROMPT}

当前大纲：
${currentOutline}

用户指令：${instruction}

请输出调整后的大纲JSON：`;

  try {
    const result = await client.generateJson<Outline>({
      prompt,
      temperature: 0.3,
      maxTokens: 2048,
    });

    if (!result?.title || !Array.isArray(result?.slides)) {
      throw new Error("AI 返回的大纲格式不正确");
    }

    if (result.slides.length === 0) {
      throw new Error("调整后大纲至少需要包含一页");
    }

    for (const slide of result.slides) {
      if (!slide.id || !slide.title || !Array.isArray(slide.bullets)) {
        throw new Error(`幻灯片 ${slide.id || "未知"} 格式不正确`);
      }
    }

    return result;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`大纲调整失败: ${error.message}`);
    }
    throw new Error("大纲调整失败: 未知错误");
  }
}
