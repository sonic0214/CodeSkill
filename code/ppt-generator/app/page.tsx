"use client";

import { useState } from "react";

import { AIAdjustPanel } from "../components/AIAdjustPanel";
import { DownloadPanel } from "../components/DownloadPanel";
import { JobProgress } from "../components/JobProgress";
import { MarkdownInput } from "../components/MarkdownInput";
import { OutlineEditor } from "../components/OutlineEditor";
import { PromptEditor } from "../components/PromptEditor";
import type { ImageAsset, Outline, Prompt } from "../lib/schema";

type FlowStatus =
  | "idle"
  | "outline_ready"
  | "prompt_ready"
  | "generating_images"
  | "generating_pptx"
  | "done"
  | "failed";

const DEFAULT_THEME_ID = "vector";

export default function Home() {
  const [markdown, setMarkdown] = useState("");
  const [outline, setOutline] = useState<Outline | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [isGeneratingPrompts, setIsGeneratingPrompts] = useState(false);
  const [promptError, setPromptError] = useState<string | null>(null);

  const [flowStatus, setFlowStatus] = useState<FlowStatus>("idle");
  const [jobProgress, setJobProgress] = useState(0);
  const [jobError, setJobError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const resetGenerationState = (nextStatus: FlowStatus) => {
    setPrompts([]);
    setDownloadUrl(null);
    setJobProgress(0);
    setJobError(null);
    setPromptError(null);
    setFlowStatus(nextStatus);
  };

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

      if (response.ok && data.outline) {
        resetGenerationState("outline_ready");
      }

      if (!response.ok) {
        setError(data.error ?? "解析失败，请检查内容后重试。");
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
    resetGenerationState("outline_ready");
  };

  const handleGeneratePrompts = async () => {
    if (!outline) {
      return;
    }

    setIsGeneratingPrompts(true);
    setPromptError(null);

    try {
      const response = await fetch("/api/prompts/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          outline,
          theme_id: DEFAULT_THEME_ID,
        }),
      });
      const data = (await response.json()) as {
        prompts?: Prompt[];
        error?: string;
      };

      if (!response.ok) {
        setPromptError(data.error ?? "提示词生成失败");
        return;
      }

      setPrompts(data.prompts ?? []);
      setFlowStatus("prompt_ready");
      setDownloadUrl(null);
    } catch {
      setPromptError("网络异常，请稍后再试。");
    } finally {
      setIsGeneratingPrompts(false);
    }
  };

  const handleGeneratePptx = async (imageAssets: ImageAsset[]) => {
    if (!outline) {
      return;
    }

    setFlowStatus("generating_pptx");

    try {
      const response = await fetch("/api/pptx/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          outline,
          images: imageAssets,
          theme_id: DEFAULT_THEME_ID,
        }),
      });
      const data = (await response.json()) as {
        job_id?: string;
        error?: string;
      };

      if (!response.ok) {
        setJobError(data.error ?? "PPTX 生成失败");
        setFlowStatus("failed");
        return;
      }

      if (data.job_id) {
        setDownloadUrl(`/api/pptx/${data.job_id}`);
      }

      setFlowStatus("done");
      setJobProgress(100);
    } catch {
      setJobError("网络异常，请稍后再试。");
      setFlowStatus("failed");
    }
  };

  const pollImageJob = async (jobId: string) => {
    for (;;) {
      const response = await fetch(`/api/jobs/${jobId}`);
      const data = (await response.json()) as {
        status?: string;
        progress?: number;
        images?: ImageAsset[];
        error?: string;
      };

      if (!response.ok) {
        setJobError(data.error ?? "获取任务状态失败");
        setFlowStatus("failed");
        return;
      }

      setJobProgress(data.progress ?? 0);

      if (data.status === "done") {
        const nextImages = data.images ?? [];
        await handleGeneratePptx(nextImages);
        return;
      }

      if (data.status === "failed") {
        setJobError(data.error ?? "图片生成失败");
        setFlowStatus("failed");
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  };

  const handleGenerateImages = async () => {
    if (prompts.length === 0) {
      return;
    }

    setFlowStatus("generating_images");
    setJobError(null);
    setJobProgress(0);

    try {
      const response = await fetch("/api/images/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompts }),
      });
      const data = (await response.json()) as {
        job_id?: string;
        error?: string;
      };

      if (!response.ok || !data.job_id) {
        setJobError(data.error ?? "图片生成失败");
        setFlowStatus("failed");
        return;
      }

      await pollImageJob(data.job_id);
    } catch {
      setJobError("网络异常，请稍后再试。");
      setFlowStatus("failed");
    }
  };

  const showJobProgress = [
    "generating_images",
    "generating_pptx",
    "done",
    "failed",
  ].includes(flowStatus);

  const isGeneratingImages =
    flowStatus === "generating_images" ||
    flowStatus === "generating_pptx";

  const canGeneratePrompts =
    !!outline && !isGeneratingPrompts && !isGeneratingImages;

  const canGenerateImages = prompts.length > 0 && !isGeneratingImages;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef2ff,_#f8fafc_35%,_#e2e8f0_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12 lg:py-16">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-600">
              PPT Generator
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              把文章内容变成可演示的故事线
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              先生成结构化大纲，再逐页补充。V1 只需要文章内容，就能得到清晰的演示骨架。
            </p>
          </div>
          <div className="rounded-3xl border border-white/60 bg-white/80 px-6 py-4 text-sm text-slate-600 shadow-[0_16px_40px_rgba(15,23,42,0.12)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              页面上限
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">14 页</p>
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
          <OutlineEditor
            outline={outline}
            warnings={warnings}
            onSave={handleOutlineChange}
          />
        </main>
        {outline && (
          <AIAdjustPanel
            outline={outline}
            onAdjust={handleOutlineChange}
            disabled={isLoading}
          />
        )}
        {outline && (
          <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              {prompts.length === 0 ? (
                <section className="rounded-3xl border border-white/50 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                    提示词生成
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                    为每页生成图像提示词
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    生成后可逐页编辑，确认后进入图片生成阶段。
                  </p>
                  {promptError ? (
                    <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                      {promptError}
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleGeneratePrompts}
                    disabled={!canGeneratePrompts}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    {isGeneratingPrompts ? "生成中..." : "生成提示词"}
                  </button>
                </section>
              ) : (
                <PromptEditor
                  outline={outline}
                  prompts={prompts}
                  onChange={setPrompts}
                  onGenerateImages={handleGenerateImages}
                  isGenerating={!canGenerateImages}
                />
              )}
              {downloadUrl ? (
                <DownloadPanel downloadUrl={downloadUrl} />
              ) : null}
            </div>
            {showJobProgress ? (
              <JobProgress
                status={flowStatus}
                progress={jobProgress}
                error={jobError}
              />
            ) : null}
          </section>
        )}
      </div>
    </div>
  );
}
