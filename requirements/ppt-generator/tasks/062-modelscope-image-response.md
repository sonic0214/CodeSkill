# Task: 062-modelscope-image-response

## 1. 目标 (对应 spec 条目)
- spec 引用：5. 约束与依赖（ModelScope 图像任务轮询）
- 任务目标：兼容 ModelScope 图像任务返回的 `task_status` 与 `output_images` 字段，避免错误超时。

## 2. 输入与输出
- 输入：`/code/ppt-generator/lib/modelscope/image.ts` 与现有单测。
- 输出：兼容新字段的解析逻辑与新增单测覆盖。

## 3. 实施范围
- 做：补充解析字段与状态归一化；新增/更新单元测试。
- 不做：更换模型、调整外部 API 形态或新增业务流程。

## 4. 实施步骤 (可让初级工程师执行)
1. 在 `tests/unit/modelscope-image.test.ts` 添加基于 `task_status` 与 `output_images` 的用例，并先跑失败。
2. 在 `lib/modelscope/image.ts` 增加字段兼容解析与状态映射。
3. 重新运行单测，确认通过。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `bun run test -- tests/unit/modelscope-image.test.ts` 通过。

## 6. 风险与待确认
- 风险：ModelScope 返回字段可能继续变化导致兼容成本上升。
- 待确认：是否需在日志中记录 `task_status`/`output_images` 原始字段以便排查。

## 7. 完成定义 (DoD)
- [x] 至少 1 条自动化检查通过
- [x] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
