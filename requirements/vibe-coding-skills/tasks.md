# 任务清单：vibe-coding-skills

**目标**：实现 `vibe-coding-skills` 安装类 skill：将 kit 文件复制到目标项目目录，并提供可重复的自动化冒烟验收。

**输入**：`requirements/vibe-coding-skills/` 下的 `spec.md`、`design.md`、`review.md`

## T001 kit 资产准备（assets/kit）
- 目标：明确“要被安装”的最小文件集合，并放入 `skills/vibe-coding-skills/assets/kit/`。
- 步骤：
  1) 将 `AGENTS.md` 复制到 `assets/kit/AGENTS.md`
  2) 将 `context/_templates/` 复制到 `assets/kit/context/_templates/`
  3) 将 `context/*.md` 复制到 `assets/kit/context/`
  4) 将 `skills/_templates/` 与 `skills/vibe-*`（不含 `vibe-coding-skills` 本身）复制到 `assets/kit/skills/`
  5) 将 `requirements/README.md` 复制到 `assets/kit/requirements/README.md`
- 自动化检查：由 T004 冒烟脚本覆盖

## T002 安装脚本
- 目标：提供 `skills/vibe-coding-skills/scripts/install.sh`，支持默认不覆盖与 `--force` 备份覆盖。
- 步骤：
  1) 参数解析（target-dir / --force / --dry-run）
  2) 复制逻辑（优先 rsync；无 rsync 使用 cp 兜底）
  3) 覆盖前备份（仅 --force 且文件已存在时）
  4) 生成日志（写入 `target/.vibe-kit-install/logs/`）
- 自动化检查：`validate.sh` + 冒烟脚本

## T003 校验脚本
- 目标：提供 `skills/vibe-coding-skills/scripts/validate.sh`，检查目标目录关键文件是否齐全。
- 步骤：
  1) 检查 `AGENTS.md`、`context/facts.md`、`skills/_templates/spec.md`、任一 `skills/vibe-task-execution/SKILL.md`
  2) 缺失项输出到 stderr，返回非 0
- 自动化检查：T004 冒烟脚本

## T004 冒烟验收（自动化）
- 目标：仓库内可一键验证安装成功与幂等。
- 步骤：
  1) 创建临时目录
  2) 执行安装（默认模式）→ 校验
  3) 再次执行安装（默认模式）→ 校验（应幂等）
  4) 执行安装（--force）→ 校验（应产生备份目录与日志）
- 自动化检查：`skills/vibe-coding-skills/scripts/smoke.sh`（返回 0 为通过）

