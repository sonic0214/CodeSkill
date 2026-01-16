# Task: 063-modelscope-text-chat

## 1. 目标 (对应 spec 条目)
- spec 引用：5. 约束与依赖（ModelScope 文本模型）
- 任务目标：将文本接口改为 chat.completions 以匹配 ModelScope 示例并修复 404。

## 2. 输入与输出
- 输入：`/code/ppt-generator/lib/modelscope/text.ts` 与现有单测。
- 输出：更新文本客户端调用方式与单元测试覆盖。

## 3. 实施范围
- 做：切换到 chat.completions 调用并修正响应解析与测试。
- 不做：变更业务流程或新增功能开关。

## 4. 实施步骤 (可让初级工程师执行)
1. 在 `tests/unit/modelscope-text.test.ts` 写一个期望 chat.completions 的失败用例并运行失败。
2. 在 `lib/modelscope/text.ts` 完成调用迁移并修复响应解析。
3. 重新运行单元测试确认通过。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `bun run test -- tests/unit/modelscope-text.test.ts` 通过。

## 6. 风险与待确认
- 风险：ModelScope chat.completions 返回字段存在差异导致解析偏差。
- 待确认：是否需要支持流式返回（暂不实现）。

## 7. 完成定义 (DoD)
- [x] 至少 1 条自动化检查通过
- [x] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
