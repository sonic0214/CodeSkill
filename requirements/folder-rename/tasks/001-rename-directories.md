# T001 重命名目录

## 目标
- 将根目录 `work/` 重命名为 `requirements/`。
- 将根目录 `memory/` 重命名为 `context/`。

## 步骤
1. 使用 `git mv` 或 `mv` 重命名目录：`work/ -> requirements/`，`memory/ -> context/`。
2. 确认新目录存在且旧目录不存在。

## 自动化验收检查
- 运行 `test -d requirements && test -d context && test ! -d work && test ! -d memory`。
