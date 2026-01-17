# Task: 069-image-task-log

## 1. 目标 (对应 spec 条目)
- spec 引用：异常与容错 / 生成过程错误可追溯。
- 任务目标：在图片生成任务失败时保存 task_id 与最后一次 /tasks 响应，便于排查。

## 2. 输入与输出
- 输入：图片生成任务轮询状态与失败信息。
- 输出：jobstore 中的 image_tasks 记录（包含 task_id 与最后响应）。

## 3. 实施范围
- 做：`/code/ppt-generator/lib/modelscope/image.ts`、`/code/ppt-generator/app/api/images/generate/route.ts`、`/code/ppt-generator/lib/schema.ts`、`/code/ppt-generator/tests/unit/image-job.test.ts`。
- 不做：对外 API 返回 task 详情、失败自动重试。

## 4. 实施步骤 (可让初级工程师执行)
1. 先补测试：新增 runImageJob 的单测，断言失败时会写入 image_tasks。
2. 为图片任务轮询返回最后一次响应，并透传给 runImageJob。
3. jobstore 更新时写入 image_tasks。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `bun run test -- tests/unit/image-job.test.ts` 通过。

## 6. 风险与待确认
- 风险：job 文件体积变大（包含响应体）。
- 待确认：是否需要暴露到 /api/jobs 返回值。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
