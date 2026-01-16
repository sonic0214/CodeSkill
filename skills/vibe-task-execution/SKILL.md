---
name: vibe-task-execution
description: "执行单个任务，强制遵循 TDD 顺序与任务清单依赖，包含变更记录与状态更新。用于实现阶段的任何代码改动。"
---

# 任务执行

- 宣告："使用 vibe-task-execution 实现任务。"
- 读取 `work/<feature>/spec.md`、`work/<feature>/design.md`、`work/<feature>/review.md` 与 `work/<feature>/tasks.md`。
- 只能执行 `tasks.md` 中存在的任务编号，并按阶段顺序推进（初始化 → 基础能力 → 用户故事 → 收尾）。
- 未完成前置任务时，禁止执行后续任务。
- 用户故事任务必须先完成对应测试任务（TDD：红→绿→重构）；若测试任务未完成，直接切换执行测试任务，不再征询确认。
- 初始化/基础能力阶段不强制 TDD（与 spec-kit 对齐）。
- 对功能或修复使用 superpowers:test-driven-development。
- 若 spec 含外部依赖（API/SDK/服务），任务需包含最小联通性测试与请求/响应日志记录，并在 `tasks.md` 与 `status.md` 标明路径。
- 遇到失败或异常使用 superpowers:systematic-debugging，并自动修复测试失败直到通过或明确阻塞原因。
- 仅在任务范围内实现，不额外添加功能。
- 将范围或设计变更记录到 `work/<feature>/changes.md`。
- 任务完成后在 `work/<feature>/tasks.md` 勾选，并更新 `work/<feature>/status.md`。
- 状态变更或任务完成后执行一次 git 提交（如仓库未初始化，先请求确认再初始化）。
- 宣称完成前使用 superpowers:verification-before-completion。
- 发现设计冲突时立即停止并请求确认。
