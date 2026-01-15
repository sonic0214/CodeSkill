# UX: ppt-generator

## 1. 目标
- 用户结果：从 Markdown 文章生成可下载的 PPTX，并可控制大纲结构。
- 成功信号：用户能看到大纲、完成调整、生成图片并下载 PPTX。

## 2. 入口
- 导航路径：首页输入框（粘贴 Markdown）+ 示例按钮（可选）。
- 前置条件：Markdown 仅支持标题与列表；默认最多 10 页。

## 3. 主流程
1. 用户粘贴 Markdown → 点击“生成大纲”。
2. 系统解析 Markdown 并展示大纲（章节/页/要点）。
3. 用户手动调整大纲，或输入指令点击“AI 调整”。
4. 用户确认大纲 → 点击“生成 PPT”。
5. 系统基于大纲与主题生成图片 prompt → 展示给用户可逐页编辑。
6. 用户确认后调用 ModelScope 生成图片。
7. 图片生成完成 → 生成 `.pptx` → 提供下载。

## 4. 边界场景
- 空输入：提示“请粘贴 Markdown 内容”。
- Markdown 不合规：提示“仅支持标题与列表”。
- 页数超 10：提示并要求手动合并后继续。
- ModelScope 失败/超时：提示失败并支持重试。
- Token 缺失：提示配置 `MODELSCOPE_TOKEN`。

## 5. 状态模型
- 状态：idle → parsing → outline_ready → outline_editing → ai_adjusting → prompt_ready → generating_images → generating_pptx → done
- 失败状态：parsing_failed / image_failed / pptx_failed
- 转移：失败后可回到 outline_ready 或重试当前步骤。

## 6. 数据流（UI 视角）
- 输入：Markdown 文本、AI 调整指令、手动大纲编辑。
- 输出：大纲 JSON、图片 URL 列表、PPTX 下载链接。

## 7. 文案与提示
- 关键标签：“粘贴 Markdown”“生成大纲”“AI 调整”“生成 PPT”“下载 PPTX”。
- 错误信息：“解析失败，请检查格式”“图片生成失败，请重试”。

## 8. 与用户故事/验收对齐
- 用户故事 1/验收 1：步骤 1-2
- 用户故事 2/验收 2-3：步骤 3
- 用户故事 3/验收 4-5：步骤 4-7
