# Task: 066-llm-json-compat

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-自动生成大纲。
- 任务目标：兼容 LLM 输出的 JSON 代码块格式，并在 prompt 中强制纯 JSON 输出。

## 2. 输入与输出
- 输入：LLM 文本响应（可能包含 Markdown 代码块）。
- 输出：可被解析的 Outline JSON（title + slides + bullets）。

## 3. 实施范围
- 做：`/code/ppt-generator/lib/modelscope/text.ts`、`/code/ppt-generator/lib/outline/templates/outline.md`、相关测试与文档更新。
- 不做：调整 Outline 数据结构与 UI 交互。

## 4. 实施步骤 (可让初级工程师执行)
1. 先补测试：新增 LLM JSON 代码块解析的单测与 prompt 文案约束的断言。
2. 在文本模型 JSON 解析处增加代码块/前后缀兼容逻辑。
3. 更新大纲 prompt 模板，明确禁止 Markdown 代码块输出。
4. 更新 changes/status/tasks 记录。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `bun run test -- tests/unit/modelscope-text.test.ts tests/unit/outline-parse.test.ts` 通过。

## 6. 风险与待确认
- 风险：LLM 输出包含多段 JSON 时提取不唯一。
- 待确认：是否需要更严格的 JSON schema 校验。

## 7. 完成定义 (DoD)
- [x] 通过至少 1 条自动化测试
- [x] 与 spec/design 对齐
- [x] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
