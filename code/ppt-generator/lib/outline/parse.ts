import type { Outline, Slide } from "../schema";

const DEFAULT_TITLE = "未命名标题";

const HEADING_REGEX = /^(#{1,3})\s+(.+)$/;
const BULLET_REGEX = /^(?:[-*]|\d+\.)\s+(.+)$/;

export function parseMarkdownToOutline(markdown: string): Outline {
  const lines = markdown.split(/\r?\n/);
  const slides: Slide[] = [];
  let title = "";
  let currentSlide: Slide | null = null;

  const pushSlide = () => {
    if (currentSlide) {
      slides.push(currentSlide);
      currentSlide = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      continue;
    }

    const headingMatch = line.match(HEADING_REGEX);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();

      if (level === 1) {
        if (!title) {
          title = text;
        }
        continue;
      }

      if (level === 2 || level === 3) {
        pushSlide();
        currentSlide = {
          id: `s${slides.length + 1}`,
          title: text,
          bullets: [],
        };
        continue;
      }
    }

    const bulletMatch = line.match(BULLET_REGEX);
    if (bulletMatch && currentSlide) {
      currentSlide.bullets.push(bulletMatch[1].trim());
    }
  }

  pushSlide();

  return {
    title: title || DEFAULT_TITLE,
    slides,
  };
}
