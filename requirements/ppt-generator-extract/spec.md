# Spec: ppt-generator-extract

## 1. 背景与问题
- 现状与痛点：`code/ppt-generator` 与当前仓库耦合，无法作为独立项目管理与分发。
- 业务价值：将 PPT 生成器拆分为独立项目，便于单独维护与复用。
- 目标用户：项目协作者与维护者。

## 2. 目标与非目标 (YAGNI)
- 目标：
  - 将 `code/ppt-generator` 目录移动到仓库外的新项目目录 `/Users/admin/Project/ppt-generator`。
  - 当前仓库内不再保留 `code/ppt-generator` 目录。
- 非目标：
  - 不保留 git 历史（仅物理移动）。
  - 不修改业务功能代码逻辑。
  - 不引入新的功能或流程。

## 3. 用户故事
- 作为协作者，我希望 PPT 生成器成为独立项目，以便单独维护与复用。

## 4. 验收标准 (可测试)
- [ ] `/Users/admin/Project/ppt-generator` 存在且包含原 `code/ppt-generator` 全量内容。
- [ ] 当前仓库内不再存在 `code/ppt-generator` 目录。
- [ ] 当前仓库中涉及 `code/ppt-generator` 的路径引用已按约定更新。

## 5. 约束与依赖
- 合规/安全：无。
- 性能/容量：无。
- 依赖系统：无外部依赖。

## 6. 风险与开放问题
- 风险：遗留路径引用导致协作指引失效。
- 待确认：迁出后，当前仓库内关于 `code/ppt-generator` 的引用应如何处理。

## 7. 签字门槛 (进入实现前必须通过)
- [ ] 产品负责人确认
- [ ] 技术负责人确认
- [ ] 关键风险已评估
