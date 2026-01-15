# Design: ppt-generator

## 1. 方案概览
- 设计目标：从 Markdown 文章到可下载 PPTX 的端到端流程，支持大纲与 prompt 的可控编辑。
- 关键权衡：V1 以单体 Web 服务交付速度优先，牺牲部分扩展性与横向扩容能力。
- 设计模式/原则：管道式流程 + 显式状态机；模块边界清晰、YAGNI。

## 2. 领域模型与业务架构
- 领域拆分：
  - 内容解析域（Markdown -> Outline）
  - 大纲调整域（指令驱动结构变更）
  - Prompt 生成域（主题 + 大纲 -> 图像描述）
  - 图像生成域（异步任务 + 轮询）
  - PPTX 组装域（图片 + 大纲 -> 文件）
- 业务流程：输入 -> 解析 -> 大纲编辑 -> prompt 编辑 -> 图像生成 -> PPTX 导出。
- 关键角色/边界：匿名用户；外部依赖为 ModelScope 文本/图像模型。

## 3. 代码架构与模块边界
- 前端（Next.js + Tailwind）
  - MarkdownInput：输入与校验。
  - OutlineViewer/Editor：大纲展示与手动编辑。
  - AIAdjustPanel：指令输入与调整触发（调用后端）。
  - PromptEditor：逐页 prompt 编辑与确认。
  - JobStatus/Progress：生成状态与错误反馈。
  - DownloadPanel：下载入口。
- 后端 API（Next.js API Routes）
  - OutlineParser：Markdown -> Outline（仅标题/列表）。
  - OutlineAdjuster：调用 ModelScope 文本模型（DeepSeek-V3.2）进行结构调整。
  - OutlineValidator：页数 <= 10，超限则阻断并提示手动合并。
  - PromptGenerator：基于主题与大纲生成默认 prompt。
  - ImageJobService：对接 ModelScope 图像模型，创建任务并轮询状态。
  - PptxBuilder：使用 PptxGenJS 生成 .pptx。
  - JobStore：保存 job 状态、outline、prompts、images 与 pptx 路径（V1 本地）。
- 禁止跨界依赖：前端不得直接调用 ModelScope；后端不得写前端状态。

## 4. 代码目录结构（/code/ppt-generator）
- app/
  - api/
    - outline/parse/route.ts
    - outline/adjust/route.ts
    - prompts/generate/route.ts
    - images/generate/route.ts
    - jobs/[jobId]/route.ts
    - pptx/generate/route.ts
    - pptx/[jobId]/route.ts
  - page.tsx
  - layout.tsx
- components/
  - MarkdownInput.tsx
  - OutlineEditor.tsx
  - AIAdjustPanel.tsx
  - PromptEditor.tsx
  - JobProgress.tsx
  - DownloadPanel.tsx
- lib/
  - outline/parse.ts
  - outline/adjust.ts
  - outline/validate.ts
  - prompt/generate.ts
  - modelscope/text.ts
  - modelscope/image.ts
  - pptx/builder.ts
  - jobstore/fs.ts
  - schema.ts
- tests/
  - unit/
  - integration/
  - e2e/
- public/
  - themes/
- .env.example
- package.json
- tailwind.config.ts
- tsconfig.json

## 5. 提示词与模板（LLM/图像）
- 文章 -> 大纲（DeepSeek-V3.2）prompt 模板：
  - 目标：将 Markdown 文章拆解为 <=10 页的 PPT 大纲 JSON。
  - 输出格式（严格 JSON）：
    {"title":"...","slides":[{"id":"s1","title":"...","bullets":["..."]}],"warnings":["..."]}
  - Prompt 示例：
    你是PPT大纲规划专家。请将输入Markdown文章拆解为最多10页PPT大纲。
    规则：仅依据输入内容，不新增事实；H1为封面标题；H2/H3为内容页标题；每页3-5个要点，单条<=20字。
    若仍超过10页，请在 warnings 中说明并停止拆分。只输出严格JSON。
- 大纲 -> 图片 prompt：
  - 基础风格模板位置：`/code/ppt-generator/lib/prompt/templates/vector-illustration.md`（参考：/Users/admin/Project/NanoBanana-PPT-Skills/styles/vector-illustration.md）
  - 组合规则：基础模板 + 页面类型（封面/内容） + slide 标题与要点 + 视觉关键词。
  - 约束：图片中不生成可读文字，预留标题区域，16:9；图片尺寸由模板参数定义。
  - Prompt 示例：
    {基础提示词模板}
    请生成内容页。主题：{slide_title}。要点：{bullets}。
    关键视觉元素：{keywords}。画面中不要出现可读文字，保留标题区。

## 6. 关键数据流
- Markdown -> Outline -> OutlineAdjust -> Prompt -> ImageJobs -> Images -> PPTX
- 状态机流转：idle -> parsing -> outline_ready -> outline_editing -> ai_adjusting -> prompt_ready -> generating_images -> generating_pptx -> done

## 7. 接口设计
- POST /api/outline/parse
  - 输入: { markdown }
  - 输出: { outline, warnings }
- POST /api/outline/adjust
  - 输入: { outline, instruction }
  - 输出: { outline }
- POST /api/prompts/generate
  - 输入: { outline, theme_id }
  - 输出: { prompts }
- POST /api/images/generate
  - 输入: { prompts }
  - 输出: { job_id }
- GET /api/jobs/{job_id}
  - 输出: { status, progress, images, error }
- POST /api/pptx/generate
  - 输入: { outline, images, theme_id }
  - 输出: { job_id }
- GET /api/pptx/{job_id}
  - 输出: file stream (.pptx)

## 8. 数据模型
- Outline
  - Slide: { id, title, bullets[] }
- Prompt
  - { slide_id, prompt_text }
- Job
  - { id, status, outline, prompts, images[], pptx_path, error }

## 9. UI 与交互 (如适用)
- Markdown 输入区 + 生成大纲按钮。
- 大纲树状编辑（支持增删/合并/重排）。
- AI 指令输入框，允许结构级调整。
- Prompt 编辑列表，逐页确认后才能进入生成。
- 生成过程进度条与错误提示。

## 10. 异常与容错
- 解析失败：返回格式错误提示。
- 页数超限：阻断流程，提示用户手动合并。
- ModelScope 失败：标记 job 失败并允许重试。
- Token 缺失：后端返回配置错误提示。

## 11. 安全与性能
- Token 仅通过环境变量注入，不落库。
- 图片生成使用限流（单张顺序生成）防止速率触发。
- 轮询间隔默认 5s，可配置。
- 文本模型调用：OpenAI SDK，base URL `https://api-inference.modelscope.cn/v1`，模型 `deepseek-ai/DeepSeek-V3.2`，`enable_thinking` 可配置。

## 12. 测试用例
- 接口层级（API）：
  - /api/outline/parse 能解析标题/列表并返回正确 outline。
  - /api/outline/adjust 接收指令后返回结构调整。
  - /api/prompts/generate 生成与 slide 一一对应的 prompts。
  - /api/images/generate 返回 job_id；/api/jobs/{id} 返回状态与图片。
  - /api/pptx/generate 返回 job_id；/api/pptx/{id} 可下载文件。
- 模块层级（集成）：
  - OutlineParser + OutlineValidator：超 10 页时阻断并提示合并。
  - PromptGenerator + ImageJobService：prompt 与图片数量一致。
- 端到端（User Story）：
  - 输入 Markdown -> 生成大纲 -> 手动调整 -> prompt 编辑 -> 生成图片 -> 下载 PPTX。

## 13. 非目标与范围守护
- 不做用户账号、历史记录与多主题管理。
- 不支持 Markdown 表格/图片解析。

## 14. 变更影响评估
- 影响模块：OutlineParser、PromptGenerator、ImageJobService、PptxBuilder、JobStore。
- 迁移/兼容：JobStore 结构需保持向后兼容。
