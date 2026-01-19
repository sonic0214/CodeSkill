# Design: vibe-skill-cleanup

## 1. 方案概览
- 设计目标：将 superpower 规则同步进引用它们的 vibe skill，删除非 vibe skill 并保持说明一致。
- 关键权衡：完整性 vs. 可读性；优先保证规则可用，避免外部依赖。
- 设计模式/原则：规则内嵌、自包含、最小变更。

## 2. 领域模型与业务架构
- 领域拆分：规则同步、技能清理、文档对齐。
- 业务流程：识别引用 → 同步规则 → 移除依赖 → 删除非 vibe skill → 更新文档。
- 关键角色/边界：仅改技能与说明文档，不触碰业务代码。

## 3. 代码架构与模块边界
- 模块 A：`skills/vibe-task-execution/SKILL.md`
- 模块 B：`skills/vibe-acceptance-verification/SKILL.md`
- 模块 C：`skills/vibe-code-review/SKILL.md`
- 模块 D：`AGENTS.md`、`CLAUDE.md`、`context/skills.md`
- 禁止跨界依赖：不修改 `/code/*` 业务代码。

## 4. 代码目录结构（/code/<project>）
- 根目录：不涉及。
- app/：不涉及。
- components/：不涉及。
- lib/：不涉及。
- tests/：不涉及。

## 5. 提示词与模板（LLM/图像）
- 不涉及。

## 6. 关键数据流
- 数据流 1：superpower 规则 → vibe skill 内嵌规则 → 删除 superpower skill。
- 数据流 2：技能清单 → 文档更新 → 使用方一致性。

## 7. 接口设计
- 不涉及。

## 8. 数据模型
- 不涉及。

## 9. UI 与交互 (如适用)
- 不涉及。

## 10. 异常与容错
- 失败路径：遗漏引用导致规则缺失。
- 降级策略：以清单核对方式确认所有引用已替换。

## 11. 安全与性能
- 权限校验：不适用。
- 性能假设：不适用。

## 12. 测试用例
- 模块层级（集成）：
  - `test -z "$(ls skills | rg -v '^vibe-')"`
  - `test -z "$(rg -n 'superpowers:' skills/vibe-*)"`

## 13. 非目标与范围守护
- 不做的事：不调整业务流程与运行逻辑。
- 未来可扩展点：如需保留非 vibe 规则，可迁入新的 vibe skill。

## 14. 变更影响评估
- 影响模块：skills/、AGENTS.md、CLAUDE.md、context/skills.md。
- 迁移/兼容：仅文档变更，无运行时影响。
