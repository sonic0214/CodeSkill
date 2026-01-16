import { readFile } from "node:fs/promises";

export async function readTemplateFile(
  templatePath: string,
): Promise<string> {
  return readFile(templatePath, "utf8");
}
