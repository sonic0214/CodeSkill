import path from "node:path";
import { readFile } from "node:fs/promises";

let cachedTemplate: string | null = null;

export async function loadOutlineTemplate(): Promise<string> {
  if (cachedTemplate) {
    return cachedTemplate;
  }

  const templatePath = path.join(
    process.cwd(),
    "lib",
    "outline",
    "templates",
    "outline.md",
  );

  const content = await readFile(templatePath, "utf8");
  const trimmed = content.trim();

  if (!trimmed) {
    throw new Error("Outline prompt template is empty");
  }

  cachedTemplate = trimmed;
  return trimmed;
}
