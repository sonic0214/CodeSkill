# Status: skill-templates-migration

## 1. 当前阶段
- 阶段：tasks
- 阻塞点：无

## 2. 任务清单
- [x] 001-migrate-skill-templates

## 3. 测试与验收
- 最近通过的测试：`test -d skills/_templates`；`test -z "$(rg -n 'requirements/_templates' skills/vibe-*)"`
- 冒烟用例：`test -d skills/_templates`
- 最近冒烟结果：通过（2026-01-16）
- 真实验收案例：
- 验收产物路径：
- 验收日志路径：
- 未通过的验收项：

## 4. 重要结论
- 设计结论：模板迁移至 `skills/_templates/` 并更新引用。
- 风险结论：模板双份副本需注意同步。
