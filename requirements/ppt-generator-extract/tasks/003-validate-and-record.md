# T003 校验与记录

## 目标
- 更新决策与架构记录。
- 完成最终校验并更新 status。

## 步骤
1. 在 `context/decisions.md` 增补目录迁出 ADR。
2. 在 `context/architecture.md` 更新代码目录约定描述。
3. 再次校验无 `code/ppt-generator` 引用。
4. 更新 `requirements/ppt-generator-extract/status.md` 阶段与任务勾选。

## 自动化验收检查
- 运行 `rg -n "code/ppt-generator" -S .`，必须无结果。
