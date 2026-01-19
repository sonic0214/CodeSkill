# Design: vibe-coding-skills

## 1. 方案概览
- 设计目标：
  - 将“vibe 规范文件集（kit）”随 skill 一起分发，并提供可重复执行的安装脚本。
  - 支持安全安装（默认不覆盖）与可控覆盖（备份 + 日志）。
- 关键权衡：
  - kit 内置在 skill 的 `assets/kit/`：便于打包分发，但需要维护 snapshot。
  - 默认不覆盖：最大化安全性；通过 `--force` 满足强制覆盖场景。
- 设计模式/原则：最小可用集合；不可逆操作必须可回滚（备份）；可重复执行（幂等）。

## 2. 领域模型与业务架构
- 领域拆分：
  - Installer：解析参数 → 复制文件 → 输出日志/结果
  - Kit：被复制的一组规范文件与模板
- 业务流程：
  1) 用户触发安装并给出目标目录
  2) 执行安装脚本：复制 kit → 输出安装日志
  3) 执行校验脚本：检查关键文件存在、覆盖策略符合预期
- 关键角色/边界：用户（选择目标目录与覆盖策略）/ 脚本（只做文件复制与校验）

## 3. 代码架构与模块边界
- 模块 A：`skills/vibe-coding-skills/SKILL.md`（交互与使用说明）
- 模块 B：`skills/vibe-coding-skills/scripts/`（install + validate）
- 禁止跨界依赖：不读取/修改目标项目业务代码；不依赖网络服务。

## 4. 代码目录结构
- skill 目录：
  - `skills/vibe-coding-skills/SKILL.md`
  - `skills/vibe-coding-skills/scripts/install.sh`
  - `skills/vibe-coding-skills/scripts/validate.sh`
  - `skills/vibe-coding-skills/assets/kit/`（被安装的文件集合）

## 5. 关键数据流
- 数据流 1（kit -> install -> target）：
  - 来源：`assets/kit/`
  - 处理：按覆盖策略复制；必要时将被覆盖文件备份到 `target/.vibe-kit-backups/<timestamp>/`
  - 输出：`target/` 下的规范文件与 `target/.vibe-kit-install/logs/<timestamp>.log`

## 6. 接口设计（脚本参数）
- `install.sh <target-dir> [--force] [--dry-run]`
  - `--force`：覆盖同名文件（覆盖前备份）
  - `--dry-run`：仅打印将执行的复制/覆盖动作，不落盘
- `validate.sh <target-dir>`
  - 失败时返回非 0，并输出缺失项列表

## 7. 测试用例
- 冒烟（自动化）：
  - 创建临时目录 → 执行安装 → 执行校验
  - 覆盖策略：默认模式重复安装应幂等；`--force` 触发备份目录生成

## 8. 非目标与范围守护
- 不做的事：
  - 不改写目标目录已有规范内容（除非显式 `--force`）。
  - 不维护远程版本与升级。
- 未来可扩展点：
  - kit manifest（显式列出复制清单与版本）
  - 提供 `--select` 选择性安装（只装 templates / 只装 skills 等）

