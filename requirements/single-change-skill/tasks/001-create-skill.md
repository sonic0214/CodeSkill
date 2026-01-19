# Task: 001-create-skill

## 1. 目标 (对应 spec 条目)
- spec 引用：新增 Skill 覆盖单个需求点变更的澄清/方案/签字/TDD/沉淀流程。
- 任务目标：实现 `vibe-single-change` Skill 并更新技能索引。

## 2. 输入与输出
- 输入：`requirements/single-change-skill/spec.md`、`requirements/single-change-skill/design.md`。
- 输出：`skills/vibe-single-change/SKILL.md`、`context/skills.md` 更新。

## 3. 实施范围
- 做：新增 Skill 文件与模板内容，更新 `context/skills.md`。
- 不做：任何业务代码与运行时逻辑修改。

## 4. 实施步骤 (可让初级工程师执行)
1. 先补测试：为 Skill 创建最小自动化检查，确认文件存在且包含必要的 frontmatter。
2. 新增 `skills/vibe-single-change/SKILL.md`，包含流程与模板。
3. 更新 `context/skills.md`，记录新 Skill。
4. 更新 `requirements/single-change-skill/status.md` 与 `requirements/single-change-skill/changes.md`。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `rg -n \"name: vibe-single-change\" skills/vibe-single-change/SKILL.md` 返回命中。

## 6. 外部依赖联通性测试与日志
- 不涉及。

## 7. 风险与待确认
- 风险：Skill 过长导致执行负担增加。
- 待确认：变更文件夹默认路径是否为 `requirements/<feature>/changes/<date>-<slug>/`。

## 8. 完成定义 (DoD)
- [x] 通过至少 1 条自动化检查
- [x] 与 spec/design 对齐
- [x] 变更已记录到 changes.md

## 9. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
