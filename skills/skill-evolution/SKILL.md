---
name: skill-evolution
description: "阶段结束后复盘对话与产出，基于 skill-creator 原则识别 workflow/skill/模板优化点并给出改进方案；在用户确认后实施优化。用于每个阶段或里程碑完成时。"
---

# Skill 进化（阶段复盘与优化）

- 宣告："使用 skill-evolution 复盘本阶段并提出优化。"
- 读取本阶段产出：`work/<feature>/spec.md`、`ux.md`、`design.md`、`review.md`、`status.md`（存在则读）。
- 汇总本阶段对话中的调整点与反复修改处（如：模板缺失、规则不清、反复澄清）。
- 识别 1-2 个最有收益的优化点（避免过度优化），并按 skill-creator 原则评估：
  - **简洁性**：是否有冗余说明，能否移动到 references/ 或删减
  - **自由度**：当前规则是否过松/过紧，需提高或收紧
  - **结构**：是否需要 scripts/、references/、assets/，并避免重复内容
  - **触发描述**：description 是否清楚包含使用场景
  - **资源完整性**：是否有缺失模板/示例/脚本
- 输出优化方案（简短、可执行）：
  - 变更目标
  - 影响文件
  - 预期收益
  - 潜在风险
- 询问确认：“是否应用这些优化？如确认请说明范围。”
- 约束边界：仅允许优化 skills/模板/AGENTS/memory 文档；不得修改业务产出（spec/ux/design/review）的内容。
- 用户确认后执行变更，按 skill-creator 流程检查：
  - 有具体用例与触发语句（至少 2 个）
  - 需要时初始化或更新资源目录（scripts/references/assets）
  - SKILL.md 仅含必要指令，保持精简
  - 无多余文档（README/CHANGELOG 等）
- 变更完成后：
  - 更新 `memory/decisions.md` 记录关键变更
  - 更新 `memory/skills.md`（如新增/调整 skill）
