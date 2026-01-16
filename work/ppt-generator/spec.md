# Spec: ppt-generator

## 1. 背景与问题
- 现状与痛点：用户有一篇 Markdown 文章，需要快速转化为结构清晰、可视化的 PPT。
- 业务价值：降低从文章到演示稿的制作成本，提升内容转化效率。
- 目标用户：需要快速产出 PPT 的内容创作者/运营/产品经理。

## 2. 目标与非目标 (YAGNI)
- 目标：
  - 输入 Markdown 文章，自动拆解为 PPT 大纲。
  - 可视化大纲并允许手动调整，支持自定义指令驱动 AI 调整（可变更结构层级）。
  - 基于大纲与内置主题生成图片 prompt，支持逐页编辑后调用 ModelScope API 生成图片。
  - 导出为 `.pptx`。
- 非目标：
  - 不提供用户账号与历史记录（V1 匿名使用）。
  - 不支持图片/表格等富文本 Markdown（仅标题与列表）。
  - 不提供在线编辑 PPT（只生成并下载）。

## 3. 用户故事
- 作为内容创作者，我想粘贴 Markdown 文章并自动拆解成 PPT 大纲，以便快速产出结构化演示。
- 作为用户，我想手动调整或输入指令让 AI 调整大纲结构，以便满足我的表达习惯。
- 作为用户，我想自动生成每页配图并导出 `.pptx`，以便直接用于演示。

## 4. 验收标准 (可测试)
说明：本节验收标准在 accept 阶段执行（vibe-acceptance-verification），冒烟用例仅作为最低自动化门槛，不等同于全部验收标准。
- [ ] 能输入 Markdown（仅支持标题/列表），系统自动生成大纲并展示。
- [ ] 支持手动调整大纲结构，并保存修改结果。
- [ ] 支持自定义指令调整大纲结构（允许增删页、重排与层级调整）。
- [ ] 基于大纲与内置主题生成图片 prompt，支持逐页编辑确认后调用 ModelScope API 生成图片。
- [ ] 生成的 `.pptx` 可下载，包含封面与每页图片。
- [ ] 默认页数上限为 10 页。
 - [ ] 超过 10 页时要求用户手动合并后再继续生成。

## 5. 约束与依赖
- 合规/安全：V1 不存储用户账号；如有日志需脱敏。
- 性能/容量：图片生成可能耗时，需异步处理与状态反馈（具体在设计中细化）。
- 依赖系统：ModelScope 图片生成 API（`Tongyi-MAI/Z-Image-Turbo`），异步任务轮询：
  - 提交：`POST /v1/images/generations`（`X-ModelScope-Async-Mode: true`）
  - 轮询：`GET /v1/tasks/{task_id}`（`X-ModelScope-Task-Type: image_generation`）
  - 鉴权：`Authorization: Bearer <MODELSCOPE_TOKEN>`（不落库，仅运行时注入）
- 依赖系统：ModelScope 文本模型（`deepseek-ai/DeepSeek-V3.2`），OpenAI 兼容接口：
  - Base URL：`https://api-inference.modelscope.cn/v1`
  - SDK：`openai` 客户端
  - 鉴权：`Authorization: Bearer <MODELSCOPE_TOKEN>`（不落库，仅运行时注入）

## 6. 风险与开放问题
- 风险：图片生成质量/速度影响整体体验；异步轮询可能导致等待与排队。
- 待确认：费用与图片质量默认值（配额视为无限，限流为单张生成）。

## 7. 签字门槛 (进入实现前必须通过)
- [ ] 产品负责人确认
- [ ] 技术负责人确认
- [ ] 关键风险已评估
