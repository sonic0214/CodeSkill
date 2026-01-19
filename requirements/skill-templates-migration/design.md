# Design: skill-templates-migration

## 1. 方案概览
- 设计目标：模板迁移到 `skills/_templates/` 并更新所有技能引用。
- 关键权衡：自包含 vs. 兼容性；保留 `requirements/_templates/` 作为副本避免破坏历史引用。
- 设计模式/原则：单一来源、路径统一、最小改动。

## 2. 领域模型与业务架构
- 领域拆分：模板迁移、路径更新、文档对齐。
- 业务流程：复制模板 → 更新引用 → 保留旧副本。
- 关键角色/边界：仅修改 skill 与文档。

## 3. 代码架构与模块边界
- 模块 A：`skills/_templates/`
- 模块 B：`skills/vibe-*/SKILL.md`
- 模块 C：`AGENTS.md`、`CLAUDE.md`
- 禁止跨界依赖：不修改 `/code/*` 业务代码。

## 4. 代码目录结构（/code/<project>）
- 不涉及。

## 5. 提示词与模板（LLM/图像）
- 不涉及。

## 6. 关键数据流
- 模板来源：`requirements/_templates/` → `skills/_templates/`（内容一致）。
- 使用路径：skills 仅引用 `skills/_templates/`。

## 7. 接口设计
- 不涉及。

## 8. 数据模型
- 不涉及。

## 9. UI 与交互 (如适用)
- 不涉及。

## 10. 异常与容错
- 失败路径：遗漏引用更新导致路径失效。
- 降级策略：保持 `requirements/_templates/` 作为副本。

## 11. 安全与性能
- 权限校验：不适用。
- 性能假设：不适用。

## 12. 测试用例
- 模块层级（集成）：
  - `test -d skills/_templates`
  - `test -z "$(rg -n 'requirements/_templates' skills/vibe-*)"`

## 13. 非目标与范围守护
- 不做的事：不调整模板内容结构。
- 未来可扩展点：若需独立发布 templates，可单独打包 `skills/_templates/`。

## 14. 变更影响评估
- 影响模块：skills/、AGENTS.md、CLAUDE.md、requirements/_templates/task.md。
- 迁移/兼容：保留旧副本，避免历史引用失效。
