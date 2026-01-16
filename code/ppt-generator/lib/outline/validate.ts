import type { Outline } from "../schema";

export const DEFAULT_MAX_SLIDES = 14;

export type OutlineValidationResult = {
  valid: boolean;
  warnings: string[];
};

export function validateOutline(
  outline: Outline,
  maxSlides: number = DEFAULT_MAX_SLIDES,
): OutlineValidationResult {
  const warnings: string[] = [];

  if (outline.slides.length > maxSlides) {
    warnings.push(`大纲页数超过 ${maxSlides} 页，请手动合并后再继续。`);
  }

  return {
    valid: warnings.length === 0,
    warnings,
  };
}
