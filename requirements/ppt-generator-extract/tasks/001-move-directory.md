# T001 迁出目录

## 目标
- 将 `code/ppt-generator` 目录移动到 `/Users/admin/Project/ppt-generator`。
- 当前仓库中不再存在 `code/ppt-generator`。

## 步骤
1. 检查目标路径不存在（避免覆盖）。
2. 执行移动：`mv code/ppt-generator /Users/admin/Project/ppt-generator`。
3. 确认移动结果。

## 自动化验收检查
- 运行 `test -d /Users/admin/Project/ppt-generator && test ! -d code/ppt-generator`。
