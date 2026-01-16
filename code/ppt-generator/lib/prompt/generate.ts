import path from "node:path";

import type { Outline, Prompt } from "../schema";
import { readTemplateFile } from "./template-loader";

const TEMPLATE_MAP: Record<string, string> = {
  vector: "vector-illustration.md",
  "vector-illustration": "vector-illustration.md",
};

const BASE_SECTION_HEADER = "## 基础提示词模板";
const PAGE_SECTION_HEADER = "## 页面类型模板";
const templateCache = new Map<string, string>();

function extractBaseTemplate(content: string): string {
  const baseIndex = content.indexOf(BASE_SECTION_HEADER);
  if (baseIndex === -1) {
    throw new Error("Prompt template missing base section");
  }

  const startIndex = content.indexOf("\n", baseIndex);
  if (startIndex === -1) {
    throw new Error("Prompt template format invalid");
  }

  const pageIndex = content.indexOf(PAGE_SECTION_HEADER, startIndex);
  const endIndex = pageIndex === -1 ? content.length : pageIndex;

  const section = content.slice(startIndex, endIndex).trim();
  if (!section) {
    throw new Error("Prompt template base section is empty");
  }

  return section;
}

function buildCoverPrompt(baseTemplate: string, outline: Outline): string {
  return [
    baseTemplate,
    "",
    `请生成封面页。标题：${outline.title}。`,
    "画面中不要出现可读文字，保留标题区。",
  ].join("\n");
}

function buildContentPrompt(baseTemplate: string, slide: Outline["slides"][0]) {
  const bullets = slide.bullets.join("、");
  return [
    baseTemplate,
    "",
    `请生成内容页。主题：${slide.title}。`,
    bullets ? `要点：${bullets}。` : "要点：无。",
    "画面中不要出现可读文字，保留标题区。",
  ].join("\n");
}

export async function loadPromptTemplate(themeId: string): Promise<string> {
  const cached = templateCache.get(themeId);
  if (cached) {
    return cached;
  }

  const templateFile = TEMPLATE_MAP[themeId];
  if (!templateFile) {
    throw new Error(`Unknown theme_id: ${themeId}`);
  }

  const templatePath = path.join(
    process.cwd(),
    "lib",
    "prompt",
    "templates",
    templateFile,
  );

  const content = await readTemplateFile(templatePath);
  const baseTemplate = extractBaseTemplate(content);
  templateCache.set(themeId, baseTemplate);
  return baseTemplate;
}

export async function generatePrompts(
  outline: Outline,
  themeId: string,
): Promise<Prompt[]> {
  if (!outline?.title || !Array.isArray(outline.slides)) {
    throw new Error("Outline is required");
  }

  const baseTemplate = await loadPromptTemplate(themeId);

  const prompts: Prompt[] = [
    {
      slide_id: "cover",
      prompt_text: buildCoverPrompt(baseTemplate, outline),
    },
  ];

  for (const slide of outline.slides) {
    prompts.push({
      slide_id: slide.id,
      prompt_text: buildContentPrompt(baseTemplate, slide),
    });
  }

  return prompts;
}
