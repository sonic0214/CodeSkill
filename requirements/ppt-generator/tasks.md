---
description: "功能实现任务清单"
---

# 任务清单：ppt-generator

**输入**：`requirements/ppt-generator/` 下的设计文档（spec.md, ux.md, design.md, review.md）
**前置条件**：spec.md（必需）、design.md（必需）、review.md（已签字）

**测试**：强制 TDD。每个用户故事必须包含测试任务，先写测试再实现。

**组织方式**：按用户故事分组，确保每个故事可独立实现与验证。

## 格式：`[ID] [P?] [Story] 说明`

- **[P]**：可并行（不同文件、无依赖）
- **[Story]**：所属用户故事（US1/US2/US3）
- 描述必须包含 `/code/ppt-generator/` 下的准确文件路径

## 路径约定

- **Web 应用**：`/code/ppt-generator/app`、`/code/ppt-generator/components`、`/code/ppt-generator/lib`、`/code/ppt-generator/tests`

---

## 阶段 1：初始化（共享基础设施）

**目的**：项目初始化与基础结构

- [x] T001 按设计创建 `/code/ppt-generator/` 结构
- [x] T002 初始化 Next.js + Tailwind（使用 bun，路径：`/code/ppt-generator/`）
- [x] T003 [P] 配置 lint/format 与测试运行器（`/code/ppt-generator/`）
- [x] T004 [P] 添加环境变量示例（`/code/ppt-generator/.env.example`）
- [x] T004B [P] 修正 package.json 名称（`/code/ppt-generator/package.json`）
- [x] T004A [P] 新增代码评审模板与产出路径（`requirements/_templates/code-review.md`、`requirements/ppt-generator/reviews/`）
- [x] CR01 阶段 1 代码评审（使用 `vibe-code-review`；产出：`requirements/ppt-generator/reviews/CR01.md`，模板：`requirements/_templates/code-review.md`；通过后进入阶段 2）

---

## 阶段 2：基础能力（阻塞前置）

**目的**：所有用户故事实现前必须完成的基础能力

- [x] T005 搭建 API 路由骨架（`/code/ppt-generator/app/api/`）
- [x] T006 [P] 实现共享 schema/types（`/code/ppt-generator/lib/schema.ts`）
- [x] T007 [P] 搭建 JobStore 抽象（`/code/ppt-generator/lib/jobstore/fs.ts`）
- [x] CR02 阶段 2 代码评审（使用 `vibe-code-review`；产出：`requirements/ppt-generator/reviews/CR02.md`，模板：`requirements/_templates/code-review.md`；通过后进入用户故事阶段）

**检查点**：基础能力完成且代码评审通过后，用户故事可并行推进

---

## 阶段 3：用户故事 1 - 自动生成大纲（优先级：P1）

**目标**：文章内容 -> Outline（LLM），支持页数上限校验并展示。

**独立验证**：输入文章内容可得到 outline JSON，并展示为可读结构。

### 用户故事 1 的测试（强制 TDD，MECE）

- [x] T010 [P] [US1] API 测试：/api/outline/parse（`/code/ppt-generator/tests/unit/outline-parse.test.ts`）
- [x] T011 [P] [US1] 集成测试：parse+validate（`/code/ppt-generator/tests/integration/outline-validate.test.ts`）
- [x] T012 [P] [US1] E2E 测试：markdown→outline 展示（`/code/ppt-generator/tests/e2e/outline-flow.spec.ts`）

### 用户故事 1 的实现

- [x] T013 [US1] 实现 Markdown 解析（`/code/ppt-generator/lib/outline/parse.ts`）
- [x] T014 [US1] 实现页数校验（`/code/ppt-generator/lib/outline/validate.ts`）
- [x] T015 [US1] 实现解析 API（`/code/ppt-generator/app/api/outline/parse/route.ts`）
- [x] T016 [US1] 实现 MarkdownInput 与 OutlineEditor 基础展示（`/code/ppt-generator/components/MarkdownInput.tsx`, `/code/ppt-generator/components/OutlineEditor.tsx`）
- [x] CR03 阶段 3 代码评审（覆盖 US1 测试与实现；使用 `vibe-code-review`；产出：`requirements/ppt-generator/reviews/CR03.md`，模板：`requirements/_templates/code-review.md`；通过后进入阶段 4）

**检查点**：用户故事 1 可独立运行与测试，且代码评审通过

---

## 阶段 4：用户故事 2 - 大纲调整（优先级：P2）

**目标**：支持手动调整与 AI 指令调整大纲结构。

**独立验证**：输入指令可得到结构化调整后的 outline。

### 用户故事 2 的测试（强制 TDD，MECE）

- [x] T020 [P] [US2] API 测试：/api/outline/adjust（`/code/ppt-generator/tests/unit/outline-adjust.test.ts`）
- [x] T021 [P] [US2] 集成测试：adjust+validate（`/code/ppt-generator/tests/integration/outline-adjust-flow.test.ts`）
- [x] T022 [P] [US2] E2E 测试：手动编辑/AI 调整（`/code/ppt-generator/tests/e2e/outline-adjust.spec.ts`）

### 用户故事 2 的实现

- [x] T023 [US2] 封装 ModelScope 文本模型（`/code/ppt-generator/lib/modelscope/text.ts`）
- [x] T024 [US2] 实现大纲调整逻辑（`/code/ppt-generator/lib/outline/adjust.ts`）
- [x] T025 [US2] 实现调整 API（`/code/ppt-generator/app/api/outline/adjust/route.ts`）
- [x] T026 [US2] 实现 AIAdjustPanel 与 OutlineEditor 编辑能力（`/code/ppt-generator/components/AIAdjustPanel.tsx`, `/code/ppt-generator/components/OutlineEditor.tsx`）
- [x] CR04 阶段 4 代码评审（覆盖 US2 测试与实现；使用 `vibe-code-review`；产出：`requirements/ppt-generator/reviews/CR04.md`，模板：`requirements/_templates/code-review.md`；通过后进入阶段 5）

**检查点**：用户故事 2 可独立运行与测试，且代码评审通过

---

## 阶段 5：用户故事 3 - 生成图片与导出 PPTX（优先级：P3）

**目标**：基于 prompt 生成图片并导出 PPTX。

**独立验证**：prompt 可生成图片，PPTX 可下载。

### 用户故事 3 的测试（强制 TDD，MECE）

- [x] T030 [P] [US3] API 测试：/api/prompts/generate（`/code/ppt-generator/tests/unit/prompt-generate.test.ts`）
- [x] T031 [P] [US3] 集成测试：prompt+image job 流程（`/code/ppt-generator/tests/integration/prompt-image-flow.test.ts`）
- [x] T032 [P] [US3] E2E 测试：完整生成与下载（`/code/ppt-generator/tests/e2e/full-flow.spec.ts`）

### 用户故事 3 的实现

- [x] T033 [US3] 实现 prompt 生成与模板加载（`/code/ppt-generator/lib/prompt/generate.ts`, `/code/ppt-generator/lib/prompt/templates/`）
- [x] T034 [US3] 实现 prompts API（`/code/ppt-generator/app/api/prompts/generate/route.ts`）
- [x] T035 [US3] 封装 ModelScope 图像模型（`/code/ppt-generator/lib/modelscope/image.ts`）
- [x] T036 [US3] 实现图像生成与任务状态 API（`/code/ppt-generator/app/api/images/generate/route.ts`, `/code/ppt-generator/app/api/jobs/[jobId]/route.ts`）
- [x] T037 [US3] 实现 PPTX 生成（`/code/ppt-generator/lib/pptx/builder.ts`）
- [x] T038 [US3] 实现 PPTX 生成与下载 API（`/code/ppt-generator/app/api/pptx/generate/route.ts`, `/code/ppt-generator/app/api/pptx/[jobId]/route.ts`）
- [x] T039 [US3] 实现 PromptEditor、JobProgress、DownloadPanel 与页面流程（`/code/ppt-generator/components/PromptEditor.tsx`, `/code/ppt-generator/components/JobProgress.tsx`, `/code/ppt-generator/components/DownloadPanel.tsx`, `/code/ppt-generator/app/page.tsx`）
- [x] CR05 阶段 5 代码评审（覆盖 US3 测试与实现；使用 `vibe-code-review`；产出：`requirements/ppt-generator/reviews/CR05.md`，模板：`requirements/_templates/code-review.md`；通过后进入收尾阶段）

**检查点**：用户故事 3 可独立运行与测试，且代码评审通过

---

## 阶段 N：收尾与横切关注点

**目的**：影响多个用户故事的改进

- [x] T050 [P] 更新文档（`requirements/ppt-generator/` 与 `/code/ppt-generator/`）
- [x] T051 代码清理与重构
- [x] T052 跨故事性能优化
- [x] T053 安全加固（输入大小限制、日志脱敏）
- [x] T055 [P] 补齐冒烟用例覆盖多业务流程（`/code/ppt-generator/tests/unit/smoke.test.ts`）
- [x] T056 [P] 冒烟用例纳入端到端全流程测试（`/code/ppt-generator/tests/e2e/full-flow.spec.ts`）
- [x] T057 [P] 冒烟用例改用真实 API 路由（`/code/ppt-generator/tests/e2e/full-flow.spec.ts`）
- [x] T058 [P] 补充验收示例说明（`requirements/ppt-generator/spec.md`）
- [x] T059 [P] 跑通真实验收案例（`/code/ppt-generator/scripts/acceptance-real-case.ts`）
- [x] T060 [P] 图像轮询参数可配置（`/code/ppt-generator/lib/modelscope/image.ts`）
- [x] T061 [P] ModelScope 真实接口单测（`/code/ppt-generator/tests/integration/modelscope-live.test.ts`）
- [x] T062 [P] 兼容 ModelScope 图像任务响应字段（`/code/ppt-generator/lib/modelscope/image.ts`、`/code/ppt-generator/tests/unit/modelscope-image.test.ts`）
- [x] T063 [P] ModelScope 文本接口切换为 chat.completions（`/code/ppt-generator/lib/modelscope/text.ts`、`/code/ppt-generator/tests/unit/modelscope-text.test.ts`）
- [x] CR06 收尾阶段代码评审（覆盖变更与验收；使用 `vibe-code-review`；产出：`requirements/ppt-generator/reviews/CR06.md`，模板：`requirements/_templates/code-review.md`；通过后进入验收）

---

## 变更：LLM 大纲生成替换（优先级：P1）

**目标**：使用 ModelScope 文本模型生成大纲，并同步页数上限与相关文案。

**最小联通性测试**：`/code/ppt-generator/tests/integration/modelscope-live.test.ts`（日志：`/code/ppt-generator/data/logs/modelscope-live-*.json`）

- [x] T064 [US1] 替换大纲生成逻辑为 LLM 并同步页数上限与文案（`/code/ppt-generator/lib/outline/generate.ts`、`/code/ppt-generator/lib/outline/validate.ts`、`/code/ppt-generator/lib/outline/adjust.ts`、`/code/ppt-generator/app/api/outline/parse/route.ts`、`/code/ppt-generator/tests/unit/outline-parse.test.ts`、`/code/ppt-generator/tests/unit/outline-validate.test.ts`、`/code/ppt-generator/tests/integration/outline-validate.test.ts`、`/code/ppt-generator/tests/integration/outline-adjust-flow.test.ts`、`/code/ppt-generator/app/page.tsx`、`requirements/ppt-generator/spec.md`、`requirements/ppt-generator/design.md`、`requirements/ppt-generator/ux.md`、`requirements/ppt-generator/review.md`、`requirements/ppt-generator/changes.md`、`requirements/ppt-generator/status.md`、`context/facts.md`）
- [x] T065 [US1] 抽取大纲 prompt 模板（`/code/ppt-generator/lib/outline/templates/outline.md`、`/code/ppt-generator/lib/outline/template-loader.ts`、`/code/ppt-generator/lib/outline/generate.ts`、`/code/ppt-generator/tests/unit/outline-parse.test.ts`、`requirements/ppt-generator/design.md`、`requirements/ppt-generator/status.md`、`requirements/ppt-generator/changes.md`、`requirements/ppt-generator/tasks/065-outline-prompt-template.md`）
- [x] T066 [US1] 兼容 LLM JSON 代码块并强化输出格式约束（`/code/ppt-generator/lib/modelscope/text.ts`、`/code/ppt-generator/lib/outline/templates/outline.md`、`/code/ppt-generator/tests/unit/modelscope-text.test.ts`、`/code/ppt-generator/tests/unit/outline-parse.test.ts`、`requirements/ppt-generator/tasks/066-llm-json-compat.md`）

## 变更：图片生成尺寸显式配置（优先级：P2）

**目标**：图片生成阶段默认 16:9 尺寸，避免导出 PPTX 时拉伸。

- [x] T067 [US3] 默认传入图片生成尺寸并支持 env 覆盖（`/code/ppt-generator/lib/modelscope/image.ts`、`/code/ppt-generator/tests/unit/modelscope-image.test.ts`、`/code/ppt-generator/.env.example`、`requirements/ppt-generator/tasks/067-image-size-default.md`）

## 变更：大纲手动编辑补齐（优先级：P2）

**目标**：支持在大纲预览区编辑/删除并保存修改，用于后续生成。

- [x] T068 [US2] 大纲编辑/删除/保存（`/code/ppt-generator/components/OutlineEditor.tsx`、`/code/ppt-generator/app/page.tsx`、`/code/ppt-generator/tests/unit/outline-editor.test.ts`、`requirements/ppt-generator/tasks/068-outline-manual-edit.md`）

## 变更：图片任务日志记录（优先级：P2）

**目标**：保存 task_id 与最后一次 /tasks 响应，便于排查图片生成失败原因。

- [x] T069 [US3] 图片任务日志（`/code/ppt-generator/lib/modelscope/image.ts`、`/code/ppt-generator/app/api/images/generate/route.ts`、`/code/ppt-generator/lib/schema.ts`、`/code/ppt-generator/tests/unit/image-job.test.ts`、`requirements/ppt-generator/tasks/069-image-task-log.md`）

## 变更：PPTX 去除文字叠加（优先级：P2）

**目标**：生成 PPTX 时不叠加标题与要点文字，仅保留图片。

- [x] T070 [US3] 移除 PPTX 文字叠加（`/code/ppt-generator/lib/pptx/builder.ts`、`/code/ppt-generator/tests/unit/pptx-builder.test.ts`、`requirements/ppt-generator/tasks/070-pptx-remove-text.md`）

## 依赖与执行顺序

- 初始化（阶段1）→ 代码评审 → 基础能力（阶段2）→ 代码评审 → 用户故事（阶段3+，每阶段结束代码评审）→ 收尾（最终）
- 每个用户故事内：测试先行 → 实现 → 验证 → 检查点

## 并行机会

- 所有标记 [P] 的任务可并行
- 基础能力完成后，不同用户故事可并行推进
