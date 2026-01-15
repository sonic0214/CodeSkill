"use client";

import type { Outline, Prompt } from "../lib/schema";

type PromptEditorProps = {
  outline: Outline;
  prompts: Prompt[];
  onChange: (nextPrompts: Prompt[]) => void;
  onGenerateImages: () => void;
  isGenerating?: boolean;
};

export function PromptEditor({
  outline,
  prompts,
  onChange,
  onGenerateImages,
  isGenerating = false,
}: PromptEditorProps) {
  const slideMap = new Map(
    outline.slides.map((slide) => [slide.id, slide.title]),
  );

  const resolveLabel = (prompt: Prompt) => {
    if (prompt.slide_id === "cover") {
      return "封面";
    }
    return slideMap.get(prompt.slide_id) ?? prompt.slide_id;
  };

  const handlePromptChange = (index: number, value: string) => {
    const next = prompts.map((prompt, promptIndex) =>
      promptIndex === index
        ? { ...prompt, prompt_text: value }
        : prompt,
    );
    onChange(next);
  };

  return (
    <section className="rounded-3xl border border-white/50 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        提示词编辑
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
        逐页确认图像描述
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        可根据展示风格调整关键词，封面与内容页都支持编辑。
      </p>

      <div className="mt-6 space-y-4">
        {prompts.map((prompt, index) => {
          const label = resolveLabel(prompt);
          const fieldId = `prompt-${prompt.slide_id}`;
          return (
            <div
              key={`${prompt.slide_id}-${index}`}
              className="rounded-2xl border border-slate-200 bg-white/90 p-4"
            >
              <label
                htmlFor={fieldId}
                className="text-sm font-semibold text-slate-700"
              >
                提示词-{label}
              </label>
              <textarea
                id={fieldId}
                value={prompt.prompt_text}
                onChange={(event) =>
                  handlePromptChange(index, event.target.value)
                }
                rows={4}
                className="mt-3 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 shadow-inner outline-none transition focus:border-slate-400"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
        <span>共 {prompts.length} 条提示词</span>
        <button
          type="button"
          onClick={onGenerateImages}
          disabled={isGenerating}
          className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isGenerating ? "生成中..." : "生成图片"}
        </button>
      </div>
    </section>
  );
}
