"use client";

import { useState } from "react";

import { AIAdjustPanel } from "../components/AIAdjustPanel";
import { MarkdownInput } from "../components/MarkdownInput";
import { OutlineEditor } from "../components/OutlineEditor";
import type { Outline } from "../lib/schema";

export default function Home() {
  const [markdown, setMarkdown] = useState("");
  const [outline, setOutline] = useState<Outline | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/outline/parse", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ markdown }),
      });
      const data = (await response.json()) as {
        outline?: Outline;
        warnings?: string[];
        error?: string;
      };

      setWarnings(data.warnings ?? []);
      setOutline(data.outline ?? null);

      if (!response.ok) {
        setError(data.error ?? "解析失败，请检查 Markdown 格式。");
      }
    } catch {
      setError("网络异常，请稍后再试。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOutlineChange = (newOutline: Outline) => {
    setOutline(newOutline);
    setWarnings([]);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef2ff,_#f8fafc_35%,_#e2e8f0_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12 lg:py-16">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-600">
              PPT Generator
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              把 Markdown 文章变成可演示的故事线
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              先生成结构化大纲，再逐页补充。V1 只需要标题和列表，就能得到清晰的演示骨架。
            </p>
          </div>
          <div className="rounded-3xl border border-white/60 bg-white/80 px-6 py-4 text-sm text-slate-600 shadow-[0_16px_40px_rgba(15,23,42,0.12)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              页面上限
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">10 页</p>
            <p className="mt-1 text-xs">超出请先合并内容</p>
          </div>
        </header>
        <main className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <MarkdownInput
            value={markdown}
            onChange={setMarkdown}
            onSubmit={handleGenerate}
            isLoading={isLoading}
            error={error}
          />
          <OutlineEditor outline={outline} warnings={warnings} />
        </main>
        {outline && (
          <AIAdjustPanel
            outline={outline}
            onAdjust={handleOutlineChange}
            disabled={isLoading}
          />
        )}
      </div>
    </div>
  );
}
