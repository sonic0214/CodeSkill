# Spec: skill-templates-migration

## 1. 背景与问题
- 现状与痛点：skill 依赖的模板位于 `requirements/_templates/`，打包 skills + context 到其他项目时无法自包含。
- 业务价值：将模板放入 skills 目录后可直接迁移复用，减少初始化成本。
- 目标用户：项目负责人/执行者。

## 2. 目标与非目标 (YAGNI)
- 目标：
  - 将 skill 中引用的模板路径统一迁移到 `skills/_templates/`。
  - 在 `skills/_templates/` 提供与现有模板一致的内容。
  - `requirements/_templates/` 保留为项目默认副本，但不再被 skills 引用。
  - 更新说明文档中的模板路径指向。
- 非目标：
  - 不修改业务代码与运行时逻辑。
  - 不重写模板内容或引入新模板。

## 3. 用户故事
- 作为项目负责人，我希望只打包 skills + context 就能迁移使用模板。

## 4. 验收标准 (可测试)
- [ ] `skills/_templates/` 存在且包含现有模板文件。
- [ ] 所有 `skills/vibe-*.md` 仅引用 `skills/_templates/` 路径。
- [ ] `AGENTS.md` 与 `CLAUDE.md` 模板路径已更新。
- [ ] `requirements/_templates/` 保留但不再被 skills 引用。

## 5. 约束与依赖
- 合规/安全：不涉及外部数据。
- 性能/容量：不适用。
- 依赖系统：无。

## 6. 风险与开放问题
- 风险：模板路径迁移遗漏导致指引断裂。
- 待确认：无。

## 7. 签字门槛 (进入实现前必须通过)
- [x] 产品负责人确认
- [x] 技术负责人确认
- [x] 关键风险已评估
