"use client";

import { useMemo, useState } from "react";

import type { Outline } from "../lib/schema";

type OutlineEditorProps = {
  outline: Outline | null;
  warnings: string[];
  onSave?: (outline: Outline) => void;
};

const cloneOutline = (value: Outline): Outline =>
  JSON.parse(JSON.stringify(value)) as Outline;

export function OutlineEditor({
  outline,
  warnings,
  onSave,
}: OutlineEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<Outline | null>(null);

  const canEdit = Boolean(outline && onSave);
  const displayOutline = useMemo(() => {
    if (isEditing) {
      return draft ?? outline;
    }
    return outline;
  }, [draft, isEditing, outline]);

  const startEditing = () => {
    if (!outline) {
      return;
    }
    setDraft(cloneOutline(outline));
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraft(null);
    setIsEditing(false);
  };

  const saveEditing = () => {
    if (!draft) {
      return;
    }
    onSave?.(draft);
    setDraft(null);
    setIsEditing(false);
  };

  const updateOutlineTitle = (value: string) => {
    setDraft((prev) => (prev ? { ...prev, title: value } : prev));
  };

  const updateSlideTitle = (slideIndex: number, value: string) => {
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      const slides = prev.slides.map((slide, index) =>
        index === slideIndex ? { ...slide, title: value } : slide,
      );
      return { ...prev, slides };
    });
  };

  const updateBullet = (
    slideIndex: number,
    bulletIndex: number,
    value: string,
  ) => {
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      const slides = prev.slides.map((slide, index) => {
        if (index !== slideIndex) {
          return slide;
        }
        const bullets = slide.bullets.map((bullet, idx) =>
          idx === bulletIndex ? value : bullet,
        );
        return { ...slide, bullets };
      });
      return { ...prev, slides };
    });
  };

  const removeBullet = (slideIndex: number, bulletIndex: number) => {
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      const slides = prev.slides.map((slide, index) => {
        if (index !== slideIndex) {
          return slide;
        }
        const bullets = slide.bullets.filter(
          (_, idx) => idx !== bulletIndex,
        );
        return { ...slide, bullets };
      });
      return { ...prev, slides };
    });
  };

  const addBullet = (slideIndex: number) => {
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      const slides = prev.slides.map((slide, index) => {
        if (index !== slideIndex) {
          return slide;
        }
        return { ...slide, bullets: [...slide.bullets, ""] };
      });
      return { ...prev, slides };
    });
  };

  const removeSlide = (slideIndex: number) => {
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      const slides = prev.slides.filter((_, index) => index !== slideIndex);
      return { ...prev, slides };
    });
  };

  return (
    <section className="rounded-3xl border border-white/50 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            大纲预览
          </p>
          {isEditing ? (
            <input
              aria-label="大纲标题"
              value={displayOutline?.title ?? ""}
              onChange={(event) => updateOutlineTitle(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-2xl font-semibold text-slate-900 shadow-inner outline-none transition focus:border-slate-400"
            />
          ) : (
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              {outline ? outline.title : "等待生成"}
            </h2>
          )}
        </div>
        {canEdit ? (
          <div className="flex flex-wrap gap-2 text-sm font-semibold">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={saveEditing}
                  className="rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-800"
                >
                  保存修改
                </button>
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-600 transition hover:border-slate-300"
                >
                  取消
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={startEditing}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-600 transition hover:border-slate-300"
              >
                编辑大纲
              </button>
            )}
          </div>
        ) : null}
      </div>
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
      {displayOutline ? (
        <div className="mt-6 space-y-4">
          {displayOutline.slides.map((slide, index) => (
            <article
              key={slide.id}
              className="rounded-2xl border border-slate-200 bg-white/90 p-4"
            >
              {isEditing ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex-1">
                      <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                        第{index + 1}页标题
                      </label>
                      <input
                        aria-label={`第${index + 1}页标题`}
                        value={slide.title}
                        onChange={(event) =>
                          updateSlideTitle(index, event.target.value)
                        }
                        className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-inner outline-none transition focus:border-slate-400"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSlide(index)}
                      className="h-9 rounded-full border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-700 transition hover:border-rose-300"
                    >
                      删除该页
                    </button>
                  </div>
                  <div className="mt-3 space-y-2">
                    {slide.bullets.length > 0 ? (
                      slide.bullets.map((bullet, bulletIndex) => (
                        <div
                          key={`${slide.id}-${bulletIndex}`}
                          className="flex items-center gap-2"
                        >
                          <input
                            aria-label={`第${index + 1}页要点${bulletIndex + 1}`}
                            value={bullet}
                            onChange={(event) =>
                              updateBullet(
                                index,
                                bulletIndex,
                                event.target.value,
                              )
                            }
                            className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner outline-none transition focus:border-slate-400"
                          />
                          <button
                            type="button"
                            onClick={() => removeBullet(index, bulletIndex)}
                            className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500 transition hover:border-slate-300"
                          >
                            删除要点
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-400">
                        尚未提取到要点，可在此补充。
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => addBullet(index)}
                      className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500 transition hover:border-slate-300"
                    >
                      新增要点
                    </button>
                  </div>
                </>
              ) : (
                <>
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
                </>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-400">
          <p>还没有大纲。输入文章内容并点击「生成大纲」。</p>
        </div>
      )}
    </section>
  );
}
