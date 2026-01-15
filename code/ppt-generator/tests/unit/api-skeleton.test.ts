import { describe, expect, it } from "vitest";

import * as outlineParse from "../../app/api/outline/parse/route";
import * as outlineAdjust from "../../app/api/outline/adjust/route";
import * as promptsGenerate from "../../app/api/prompts/generate/route";
import * as imagesGenerate from "../../app/api/images/generate/route";
import * as jobStatus from "../../app/api/jobs/[jobId]/route";
import * as pptxGenerate from "../../app/api/pptx/generate/route";
import * as pptxDownload from "../../app/api/pptx/[jobId]/route";

type RouteModule = Record<string, unknown>;

const routes: Array<{
  name: string;
  methods: string[];
  module: RouteModule;
}> = [
  { name: "/api/outline/parse", methods: ["POST"], module: outlineParse },
  { name: "/api/outline/adjust", methods: ["POST"], module: outlineAdjust },
  { name: "/api/prompts/generate", methods: ["POST"], module: promptsGenerate },
  { name: "/api/images/generate", methods: ["POST"], module: imagesGenerate },
  { name: "/api/jobs/[jobId]", methods: ["GET"], module: jobStatus },
  { name: "/api/pptx/generate", methods: ["POST"], module: pptxGenerate },
  { name: "/api/pptx/[jobId]", methods: ["GET"], module: pptxDownload },
];

describe("api route skeleton", () => {
  for (const route of routes) {
    it(`exports ${route.methods.join(", ")} for ${route.name}`, () => {
      for (const method of route.methods) {
        const handler = route.module[method];
        expect(typeof handler).toBe("function");
      }
    });
  }
});
