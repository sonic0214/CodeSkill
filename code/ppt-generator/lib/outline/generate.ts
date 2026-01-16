import type { Outline } from "../schema";
import { ModelScopeTextClient } from "../modelscope/text";
import { loadOutlineTemplate } from "./template-loader";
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

const buildPrompt = async (
  article: string,
  audience: string,
  goal: string,
) => {
  const template = await loadOutlineTemplate();
  return template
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

  const prompt = await buildPrompt(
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
