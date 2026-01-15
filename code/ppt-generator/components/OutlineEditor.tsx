"use client";

import type { Outline } from "../lib/schema";

type OutlineEditorProps = {
  outline: Outline | null;
  warnings: string[];
  showAIAdjust?: boolean;
  onOutlineChange?: (outline: Outline) => void;
};

export function OutlineEditor({
  outline,
  warnings,
  showAIAdjust = false,
  onOutlineChange,
}: OutlineEditorProps) {
  return (
    <section className="rounded-3xl border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        大纲预览
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
        {outline ? outline.title : "等待生成"}
      </h2>
      {warnings.length > 0 ? (
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">注意事项</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {outline ? (
        <div className="mt-6 space-y-4">
          {outline.slides.map((slide, index) => (
            <article
              key={slide.id}
              className="rounded-2xl border border-slate-200 bg-white/90 p-4"
            >
              <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                <span>
                  {index + 1}. {slide.title}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {slide.bullets.length} 要点
                </span>
              </div>
              {slide.bullets.length > 0 ? (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                  {slide.bullets.map((bullet, bulletIndex) => (
                    <li key={`${slide.id}-${bulletIndex}`}>{bullet}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-400">
                  尚未提取到要点，可在下一步补充。
                </p>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-400">
          <p>还没有大纲。输入 Markdown 并点击「生成大纲」。</p>
        </div>
      )}
    </section>
  );
}
