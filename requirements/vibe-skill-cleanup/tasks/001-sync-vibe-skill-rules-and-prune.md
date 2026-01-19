# 任务清单：vibe-skill-cleanup / 001-sync-vibe-skill-rules-and-prune

## 目标
- 将 vibe skill 中引用的 superpower 规则同步为内嵌规则，并移除对非 vibe skill 的依赖。
- 清理 skills 目录，仅保留 `vibe-*`。
- 同步更新说明文档。

## 步骤
1. 在 `skills/vibe-task-execution/SKILL.md` 内嵌 TDD/系统化排障/完成前验证规则并移除 superpower 引用。
2. 在 `skills/vibe-acceptance-verification/SKILL.md` 内嵌完成前验证规则并移除 superpower 引用。
3. 在 `skills/vibe-code-review/SKILL.md` 内嵌评审输入与反馈处理规则并移除非 vibe skill 引用。
4. 删除 `skills/` 下所有非 `vibe-*` 目录。
5. 更新 `AGENTS.md`、`CLAUDE.md`、`context/skills.md`，对齐新的技能结构。
6. 更新 `requirements/vibe-skill-cleanup/status.md` 勾选任务并记录检查结果。

## 自动化验收检查
- `test -z "$(ls skills | rg -v '^vibe-')"`
- `test -z "$(rg -n 'superpowers:' skills/vibe-*)"`
