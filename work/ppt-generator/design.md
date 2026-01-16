# Design: ppt-generator

## 1. 方案概览
- 设计目标：从文章内容到可下载 PPTX 的端到端流程，支持大纲与 prompt 的可控编辑。
- 关键权衡：V1 以单体 Web 服务交付速度优先，牺牲部分扩展性与横向扩容能力。
- 设计模式/原则：管道式流程 + 显式状态机；模块边界清晰、YAGNI。

## 2. 领域模型与业务架构
- 领域拆分：
  - 内容生成域（文章 -> Outline，LLM）
  - 大纲调整域（指令驱动结构变更）
  - Prompt 生成域（主题 + 大纲 -> 图像描述）
  - 图像生成域（异步任务 + 轮询）
  - PPTX 组装域（图片 + 大纲 -> 文件）
- 业务流程：输入 -> 解析 -> 大纲编辑 -> prompt 编辑 -> 图像生成 -> PPTX 导出。
- 关键角色/边界：匿名用户；外部依赖为 ModelScope 文本/图像模型。

## 3. 代码架构与模块边界
- 前端（Next.js + Tailwind）
  - MarkdownInput：文章输入与校验。
  - OutlineViewer/Editor：大纲展示与手动编辑。
  - AIAdjustPanel：指令输入与调整触发（调用后端）。
  - PromptEditor：逐页 prompt 编辑与确认。
  - JobStatus/Progress：生成状态与错误反馈。
  - DownloadPanel：下载入口。
- 后端 API（Next.js API Routes）
  - OutlineGenerator：文章 -> Outline（ModelScope 文本模型）。
  - OutlineAdjuster：调用 ModelScope 文本模型（DeepSeek-V3.2）进行结构调整。
  - OutlineValidator：页数 <= 14，超限则阻断并提示手动合并。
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
  - outline/generate.ts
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
  - 目标：基于文章内容生成结构化 PPT 大纲，默认上限 14 页。
  - 模板位置：`/code/ppt-generator/lib/outline/templates/outline.md`
  - 输入变量：{AUDIENCE}（默认：对主题有基础认知的职场人）、{GOAL}（默认：在10分钟内讲清核心观点并促成理解/行动）、{ARTICLE}。
  - 输出格式（严格 JSON，仅保留业务所需字段）：
    {"title":"...","slides":[{"title":"...","bullets":["..."]}]}
  - Prompt 示例（输出需满足 JSON 格式约束）：
    你是资深咨询顾问 + PPT架构师。请把我提供的文章内容，拆解为一份可直接制作的PPT大纲。
    目标受众：{AUDIENCE}。目标：{GOAL}。风格：信息密度高、结构清晰、金字塔表达。
    【输入文章】
    {ARTICLE}
    【输出要求】
    - 内部先形成 Storyline、页数建议与逐页要点（不输出这些中间结果）。
    - 每页只讲一个核心信息点；页与页之间必须有清晰递进。
    - 不编造文章不存在的数据；缺数据用“需要补充的数据字段”占位。
    - 中文输出，除非文章为英文。
    - 最终仅输出严格 JSON，字段为 title/slides/title/bullets；slides 数量不超过 14。
- 大纲 -> 图片 prompt：
  - 基础风格模板位置：`/code/ppt-generator/lib/prompt/templates/vector-illustration.md`（参考：/Users/admin/Project/NanoBanana-PPT-Skills/styles/vector-illustration.md）
  - 组合规则：基础模板 + 页面类型（封面/内容） + slide 标题与要点 + 视觉关键词。
  - 约束：图片中不生成可读文字，预留标题区域，16:9；图片尺寸由模板参数定义。
  - Prompt 示例：
    {基础提示词模板}
    请生成内容页。主题：{slide_title}。要点：{bullets}。
    关键视觉元素：{keywords}。画面中不要出现可读文字，保留标题区。

## 6. 关键数据流
- 文章 -> Outline(LLM) -> OutlineAdjust -> Prompt -> ImageJobs -> Images -> PPTX
- 状态机流转：idle -> parsing -> outline_ready -> outline_editing -> ai_adjusting -> prompt_ready -> generating_images -> generating_pptx -> done

## 7. 接口设计
- POST /api/outline/parse
  - 输入: { markdown }（文章内容，Markdown/纯文本）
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
- 文章输入区 + 生成大纲按钮。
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
  - /api/outline/parse 能生成结构化大纲并返回 outline。
  - /api/outline/adjust 接收指令后返回结构调整。
  - /api/prompts/generate 生成与 slide 一一对应的 prompts。
  - /api/images/generate 返回 job_id；/api/jobs/{id} 返回状态与图片。
  - /api/pptx/generate 返回 job_id；/api/pptx/{id} 可下载文件。
- 模块层级（集成）：
  - OutlineGenerator + OutlineValidator：超 14 页时阻断并提示合并。
  - PromptGenerator + ImageJobService：prompt 与图片数量一致。
- 端到端（User Story）：
  - 输入文章内容 -> 生成大纲 -> 手动调整 -> prompt 编辑 -> 生成图片 -> 下载 PPTX。

## 13. 非目标与范围守护
- 不做用户账号、历史记录与多主题管理。
- 不支持 Markdown 表格/图片解析。

## 14. 变更影响评估
- 影响模块：OutlineGenerator、OutlineAdjuster、OutlineValidator、PromptGenerator、ImageJobService、PptxBuilder、JobStore。
- 迁移/兼容：JobStore 结构需保持向后兼容。
