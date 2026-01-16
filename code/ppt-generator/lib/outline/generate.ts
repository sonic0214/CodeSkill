import type { Outline } from "../schema";
import { ModelScopeTextClient } from "../modelscope/text";
import { DEFAULT_MAX_SLIDES } from "./validate";

const DEFAULT_TITLE = "未命名标题";
const DEFAULT_AUDIENCE = "对主题有基础认知的职场人";
const DEFAULT_GOAL = "在10分钟内讲清核心观点并促成理解/行动";

type OutlineDraftSlide = {
  title?: string;
  bullets?: string[];
};

type OutlineDraft = {
  title?: string;
  slides?: OutlineDraftSlide[];
};

const OUTLINE_PROMPT = `你是资深咨询顾问 + PPT架构师。请把我提供的文章内容，拆解为一份可直接制作的PPT大纲。
目标受众：{AUDIENCE}。目标：{GOAL}。风格：信息密度高、结构清晰、金字塔表达。

【输入文章】
{ARTICLE}

【输出要求】
1) 内部先形成“整套PPT的主线叙事（Storyline）”，但不要输出中间过程。
2) 内部先判断页数建议，但不要输出中间过程。
3) 每页只讲一个核心信息点，页与页之间必须有清晰递进。
4) 不要编造文章不存在的数据；如果缺数据，用“需要补充的数据字段”占位。
5) 中文输出，除非文章为英文。
6) 最终只输出严格 JSON，字段为 title/slides/title/bullets。
7) slides 数量不超过 {MAX_SLIDES}。

输出 JSON 示例：
{"title":"...","slides":[{"title":"...","bullets":["...","..."]}]}
`;

const cleanText = (value: string | undefined, fallback: string) => {
  if (!value) {
    return fallback;
  }
  const trimmed = value.trim();
  return trimmed ? trimmed : fallback;
};

const normalizeBullets = (bullets: unknown): string[] => {
  if (!Array.isArray(bullets)) {
    return [];
  }
  return bullets
    .map((bullet) => (typeof bullet === "string" ? bullet.trim() : ""))
    .filter((bullet) => Boolean(bullet));
};

const normalizeOutline = (draft: OutlineDraft): Outline => {
  const title = cleanText(draft.title, DEFAULT_TITLE);
  const slides = Array.isArray(draft.slides) ? draft.slides : [];
  if (slides.length === 0) {
    throw new Error("大纲至少需要包含一页");
  }
  const normalizedSlides = slides.map((slide, index) => {
    const slideTitle = cleanText(slide.title, `第${index + 1}页`);
    return {
      id: `s${index + 1}`,
      title: slideTitle,
      bullets: normalizeBullets(slide.bullets),
    };
  });

  return {
    title,
    slides: normalizedSlides,
  };
};

const buildPrompt = (article: string, audience: string, goal: string) => {
  return OUTLINE_PROMPT
    .replaceAll("{AUDIENCE}", audience)
    .replaceAll("{GOAL}", goal)
    .replaceAll("{ARTICLE}", article)
    .replaceAll("{MAX_SLIDES}", String(DEFAULT_MAX_SLIDES));
};

export async function generateOutlineFromArticle(
  article: string,
  options?: {
    audience?: string;
    goal?: string;
  },
): Promise<Outline> {
  if (!article || !article.trim()) {
    throw new Error("文章内容不能为空");
  }

  const prompt = buildPrompt(
    article.trim(),
    cleanText(options?.audience, DEFAULT_AUDIENCE),
    cleanText(options?.goal, DEFAULT_GOAL),
  );

  try {
    const client = new ModelScopeTextClient();
    const draft = await client.generateJson<OutlineDraft>({
      prompt,
      temperature: 0.2,
      maxTokens: 4096,
    });

    return normalizeOutline(draft ?? {});
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`大纲生成失败: ${error.message}`);
    }
    throw new Error("大纲生成失败: 未知错误");
  }
}
