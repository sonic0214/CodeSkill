# Architecture

## 1. 总览
- 系统边界：Web SaaS（输入 Markdown -> 生成 PPTX），外部依赖为 ModelScope 文本/图像模型。
- 关键模块：Outline 解析与调整、Prompt 生成、图像生成、PPTX 组装、Job 状态存储。

## 2. 关键数据流
- 入口：Markdown 文本、AI 指令、Prompt 编辑。
- 处理链路：Markdown -> Outline -> Prompt -> Image -> PPTX。
- 落库/输出：Job 状态与产物文件（V1 本地）。

## 3. 代码结构说明
- 目录约定：代码位于外部项目 `/Users/admin/Project/ppt-generator`；提示词模板位于该项目的 `lib/prompt/templates/`。
- 模块依赖：前端仅调用后端 API；后端封装 ModelScope 调用。
