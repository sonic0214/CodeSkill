# T002 清理引用

## 目标
- 删除当前仓库内对 `code/ppt-generator` 的路径引用。

## 步骤
1. 使用 `rg -n "code/ppt-generator" -S .` 搜索。
2. 移除所有引用该路径的文本。

## 自动化验收检查
- 运行 `rg -n "code/ppt-generator" -S .`，必须无结果。
