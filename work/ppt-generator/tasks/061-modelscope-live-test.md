# Task: 061-modelscope-live-test

## 1. 目标 (对应 spec 条目)
- spec 引用：5. 约束与依赖（ModelScope API）
- 任务目标：新增 ModelScope 真实接口连通性单测，记录日志与返回结果，便于排查接口情况。

## 2. 输入与输出
- 输入：现有 ModelScope 文本与图像客户端。
- 输出：`tests/integration/modelscope-live.test.ts` 与日志输出文件。

## 3. 实施范围
- 做：新增真实接口测试与日志记录，必要时补充环境变量说明。
- 不做：修改业务逻辑或对外 API 结构。

## 4. 实施步骤 (可让初级工程师执行)
1. 新增 `tests/integration/modelscope-live.test.ts`，包含文本与图像的最小验证。
2. 运行 `MODELSCOPE_LIVE_TEST=1 bun run test -- tests/integration/modelscope-live.test.ts`。
3. 记录日志文件路径与结果。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `MODELSCOPE_LIVE_TEST=1 bun run test -- tests/integration/modelscope-live.test.ts` 通过。

## 6. 风险与待确认
- 风险：外部 API 波动导致测试失败或耗时较长。
- 待确认：是否需要拆分文本与图像为独立测试开关。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
