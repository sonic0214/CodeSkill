# Spec: vibe-skill-cleanup

## 1. 背景与问题
- 现状与痛点：vibe skill 仍引用 superpower 等非 vibe skill，删除后会出现规则缺口与引用断裂。
- 业务价值：让 vibe skill 自洽、可用，减少外部依赖与维护成本。
- 目标用户：项目负责人/执行者。

## 2. 目标与非目标 (YAGNI)
- 目标：
  - 将 superpower 规则同步进当前引用它们的 vibe skill。
  - 清理 skills 目录，仅保留 vibe skill。
  - 移除 vibe skill 对非 vibe skill 的依赖，保持指令自包含。
  - 同步更新相关说明文档（AGENTS/CLAUDE/context/skills）。
- 非目标：
  - 不改动业务功能与运行时代码。
  - 不新增与本次清理无关的流程能力。

## 3. 用户故事
- 作为项目负责人，我想只保留 vibe skill 且规则完整，以便后续执行不被缺失技能阻塞。

## 4. 验收标准 (可测试)
- [ ] vibe-task-execution 含 TDD、系统化排障、完成前验证规则，且不再引用 superpower。
- [ ] vibe-acceptance-verification 含完成前验证规则，且不再引用 superpower。
- [ ] vibe-code-review 自包含评审输入与反馈处理规则，不再引用非 vibe skill。
- [ ] skills 目录中仅保留 `vibe-*` 目录。
- [ ] AGENTS.md、CLAUDE.md、context/skills.md 与技能现状一致。

## 5. 约束与依赖
- 合规/安全：不涉及外部数据。
- 性能/容量：不适用。
- 依赖系统：无。

## 6. 风险与开放问题
- 风险：同步规则过于冗长影响可读性。
- 待确认：无。

## 7. 签字门槛 (进入实现前必须通过)
- [x] 产品负责人确认
- [x] 技术负责人确认
- [x] 关键风险已评估
