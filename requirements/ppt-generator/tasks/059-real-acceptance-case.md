# Task: 059-real-acceptance-case

## 1. 目标 (对应 spec 条目)
- spec 引用：4. 验收标准（accept 阶段）
- 任务目标：跑通一个真实案例，使用真实 API 路由与 ModelScope，完成 PPTX 产出验收。

## 2. 输入与输出
- 输入：示例 Markdown（spec 中验收示例）。
- 输出：验收脚本产出 `.pptx` 文件与运行记录。

## 3. 实施范围
- 做：新增验收脚本并运行一次真实案例。
- 不做：修改业务逻辑或新增功能。

## 4. 实施步骤 (可让初级工程师执行)
1. 确保 `MODELSCOPE_TOKEN` 已设置。
2. 运行 `bun run scripts/acceptance-real-case.ts`。
3. 记录输出的 PPTX 路径与大小。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `bun run scripts/acceptance-real-case.ts` 成功（产出：data/acceptance/acceptance-1768539309943.pptx）。

## 6. 风险与待确认
- 风险：外部模型调用不稳定导致验收失败。
- 待确认：是否需要固定图片数量或并发策略。

## 7. 完成定义 (DoD)
- [x] 至少 1 条自动化检查通过
- [x] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
