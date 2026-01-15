"use client";

import type { ChangeEvent } from "react";

type MarkdownInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading?: boolean;
  error?: string | null;
};

export function MarkdownInput({
  value,
  onChange,
  onSubmit,
  isLoading = false,
  error = null,
}: MarkdownInputProps) {
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  return (
    <section className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.15)] backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Markdown 输入
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            粘贴文章，生成结构化大纲
          </h2>
        </div>
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white">
          V1
        </span>
      </div>
      <label
        htmlFor="markdown-input"
        className="mt-6 block text-sm font-semibold text-slate-700"
      >
        Markdown
      </label>
      <textarea
        id="markdown-input"
        className="mt-2 h-48 w-full resize-none rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm leading-6 text-slate-900 shadow-inner outline-none transition focus:border-slate-400"
        placeholder="# 标题\n\n## 章节\n- 要点一\n- 要点二"
        value={value}
        onChange={handleChange}
      />
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>仅支持标题与列表</span>
        <span>{value.length} 字符</span>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isLoading ? "解析中..." : "生成大纲"}
        </button>
        {error ? (
          <p role="alert" className="text-sm font-semibold text-rose-600">
            {error}
          </p>
        ) : null}
      </div>
    </section>
  );
}
