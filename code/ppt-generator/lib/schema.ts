export const JOB_STATUSES = [
  "idle",
  "parsing",
  "outline_ready",
  "outline_editing",
  "ai_adjusting",
  "prompt_ready",
  "generating_images",
  "generating_pptx",
  "done",
  "failed",
] as const;

export type JobStatus = (typeof JOB_STATUSES)[number];

export type Slide = {
  id: string;
  title: string;
  bullets: string[];
};

export type Outline = {
  title: string;
  slides: Slide[];
  warnings?: string[];
};

export type Prompt = {
  slideId: string;
  promptText: string;
};

export type ImageAsset = {
  slideId: string;
  url: string;
};

export type Job = {
  id: string;
  status: JobStatus;
  outline?: Outline;
  prompts?: Prompt[];
  images?: ImageAsset[];
  pptxPath?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
};
