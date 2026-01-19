# T003 校验与记录

## 目标
- 补充决策记录（如需要）。
- 完成最终校验并更新 status。

## 步骤
1. 如需记录目录命名调整的决策，在 `context/decisions.md` 追加 ADR。
2. 全仓再次搜索旧路径，确认无残留。
3. 更新 `requirements/folder-rename/status.md` 的阶段与任务勾选。

## 自动化验收检查
- 运行 `rg -n "requirements/|context/" -S .`，必须无结果。
