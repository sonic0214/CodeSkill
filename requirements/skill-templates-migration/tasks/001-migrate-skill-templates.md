# 任务清单：skill-templates-migration / 001-migrate-skill-templates

## 目标
- 将 skill 引用的模板路径迁移到 `skills/_templates/`。
- 保留 `requirements/_templates/` 作为项目副本。

## 步骤
1. 创建 `skills/_templates/` 并复制 `requirements/_templates/` 下模板。
2. 更新 `skills/vibe-*/SKILL.md` 中模板引用路径为 `skills/_templates/`。
3. 更新 `AGENTS.md`、`CLAUDE.md` 中模板路径说明。
4. 更新 `requirements/_templates/task.md` 中的模板路径引用。
5. 更新 `requirements/skill-templates-migration/status.md` 勾选任务并记录检查结果。

## 自动化验收检查
- `test -d skills/_templates`
- `test -z "$(rg -n 'requirements/_templates' skills/vibe-*)"`
