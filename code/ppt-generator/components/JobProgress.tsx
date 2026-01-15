"use client";

type JobProgressProps = {
  status: string;
  progress: number;
  error?: string | null;
};

const STATUS_LABELS: Record<string, string> = {
  generating_images: "正在生成图片",
  generating_pptx: "正在生成 PPTX",
  done: "生成完成",
  failed: "生成失败",
};

export function JobProgress({ status, progress, error }: JobProgressProps) {
  const label = STATUS_LABELS[status] ?? "处理中";
  const safeProgress = Math.max(0, Math.min(progress, 100));

  return (
    <section className="rounded-3xl border border-white/50 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        生成进度
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
        {label}
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        当前进度 {safeProgress}%
      </p>

      <div className="mt-4 h-2 w-full rounded-full bg-slate-200">
        <div
          className="h-2 rounded-full bg-slate-900 transition-all"
          style={{ width: `${safeProgress}%` }}
        />
      </div>

      {error ? (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}
    </section>
  );
}
