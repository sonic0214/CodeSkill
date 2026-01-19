# T002 更新引用与模板路径

## 目标
- 全仓更新 `requirements/` 与 `context/` 的路径引用为 `requirements/` 与 `context/`。
- 更新关键协作指引与模板文件，保证路径一致。

## 步骤
1. 使用 `rg` 搜索旧路径引用，更新 AGENTS/CLAUDE/skills 模板及相关文档。
2. 更新 skills 内各 SKILL.md 与模板中涉及的路径。
3. 更新 requirements/context 中现有文档对旧路径的引用。

## 自动化验收检查
- 运行 `rg -n "requirements/|context/" -S .` 并确认仅剩非路径语义（如单词）或为预期例外；否则必须清零。
