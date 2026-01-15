"use client";

import { useState } from "react";
import type { Outline } from "../lib/schema";

type AIAdjustPanelProps = {
  outline: Outline;
  onAdjust: (newOutline: Outline) => void;
  disabled?: boolean;
};

export function AIAdjustPanel({
  outline,
  onAdjust,
  disabled = false,
}: AIAdjustPanelProps) {
  const [instruction, setInstruction] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAdjust = async () => {
    if (!instruction.trim()) {
      setError("请输入调整指令");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/outline/adjust", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ outline, instruction }),
      });

      const data = (await response.json()) as {
        outline?: Outline;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "调整失败");
        return;
      }

      if (data.outline) {
        onAdjust(data.outline);
        setInstruction("");
      }
    } catch {
      setError("网络异常，请稍后再试");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        AI 调整
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
        用自然语言调整大纲
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        输入指令让 AI 调整结构，如&ldquo;补充第3页要点&rdquo;&ldquo;合并前两页&rdquo;&ldquo;删除最后一页&rdquo;
      </p>

      <div className="mt-4">
        <label
          htmlFor="adjustment-instruction"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          调整指令
        </label>
        <textarea
          id="adjustment-instruction"
          value={instruction}
          disabled={disabled || isLoading}
          onChange={(e) => setInstruction(e.target.value)}
          placeholder="例如：为第2页补充2个要点，或把第4页和第5页合并"
          className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          rows={3}
        />
      </div>

      {error && (
        <div className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {error}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-slate-500">
          当前: {outline.slides.length} 页 •
          {outline.slides.reduce((sum, s) => sum + s.bullets.length, 0)} 个要点
        </p>
        <button
          type="button"
          disabled={disabled || isLoading || !instruction.trim()}
          onClick={handleAdjust}
          className="rounded-2xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-indigo-600"
        >
          {isLoading ? "调整中..." : "AI 调整"}
        </button>
      </div>
    </section>
  );
}
