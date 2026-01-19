# Task: 064-llm-outline-generation

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-自动生成大纲、页数上限调整。
- 任务目标：用 ModelScope 文本模型生成大纲，并同步页数上限与文案。

## 2. 输入与输出
- 输入：文章内容（Markdown/纯文本）。
- 输出：Outline JSON（title + slides + bullets）。

## 3. 实施范围
- 做：`lib/outline/generate.ts`、`lib/outline/validate.ts`、`lib/outline/adjust.ts`、`app/api/outline/parse/route.ts`、相关测试与文档更新。
- 不做：新 UI 形态与多主题能力。

## 4. 实施步骤 (可让初级工程师执行)
1. 先改测试：更新 outline 解析/校验/调整相关测试，覆盖 LLM 输出与新页数上限。
2. 新增 LLM 大纲生成模块，使用给定 prompt 并输出符合 Outline 的 JSON。
3. 替换 `/api/outline/parse` 调用为 LLM 生成逻辑，补齐错误处理与日志脱敏。
4. 同步页数上限与文案（校验、调整 prompt、页面提示）。
5. 更新 spec/design/ux/review/context/status/changes 等文档记录。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `bun run test -- tests/unit/outline-parse.test.ts tests/unit/outline-validate.test.ts tests/integration/outline-validate.test.ts tests/integration/outline-adjust-flow.test.ts` 通过。

## 6. 外部依赖联通性测试与日志
- 最小联通性测试：`MODELSCOPE_LIVE_TEST=1 bun run test -- tests/integration/modelscope-live.test.ts`
- 请求/响应日志路径：`/code/ppt-generator/data/logs/modelscope-live-*.json`

## 7. 风险与待确认
- 风险：LLM 输出非严格 JSON 或字段缺失。
- 待确认：页数上限具体数值（已按 14 实施）。

## 8. 完成定义 (DoD)
- [x] 通过至少 1 条自动化测试
- [x] 与 spec/design 对齐
- [x] 变更已记录到 changes.md

## 9. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
