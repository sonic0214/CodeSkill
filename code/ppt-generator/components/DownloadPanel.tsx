"use client";

type DownloadPanelProps = {
  downloadUrl: string;
};

export function DownloadPanel({ downloadUrl }: DownloadPanelProps) {
  return (
    <section className="rounded-3xl border border-white/50 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        下载
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
        PPTX 已准备就绪
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        点击下载即可获取最新的演示文件。
      </p>
      <a
        href={downloadUrl}
        className="mt-5 inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(16,185,129,0.35)] transition hover:bg-emerald-500"
        download
      >
        下载 PPTX
      </a>
    </section>
  );
}
