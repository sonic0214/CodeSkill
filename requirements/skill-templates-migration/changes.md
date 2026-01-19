# Changes: skill-templates-migration

## 变更记录
- 日期：2026-01-16
  原因：将 skill 依赖模板迁移到 `skills/_templates/` 以便打包复用。
  变更内容：复制模板至 `skills/_templates/` 并更新技能与说明文档引用路径。
  影响范围：skills/、AGENTS.md、CLAUDE.md、requirements/_templates/task.md。
  需要复核的点：skills 内无 `requirements/_templates` 引用。

## 结构校准 (每 2-3 个任务一次)
- 本次检查日期：2026-01-16
- 发现的问题：无
- 调整措施：无
