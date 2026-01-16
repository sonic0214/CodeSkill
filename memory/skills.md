# Skill 目录

## Vibe Skills（自定义）
- vibe-requirement-clarification：将模糊需求落成 `work/<feature>/spec.md`（目标、非目标、验收）。
- vibe-ux-flow-design：定义 UX 流程 `work/<feature>/ux.md` 并对齐用户故事。
- vibe-technical-design：产出技术方案 `work/<feature>/design.md`（架构、数据、API、测试）。
- vibe-design-review：评审方案并在 `work/<feature>/review.md` 签字。
- vibe-single-change：单个需求点变更流程（澄清、技术方案、签字、TDD、沉淀）。
- vibe-task-decomposition：拆分 `work/<feature>/tasks/*.md`，方法实现级别、小而可测，单任务≤1小时。
- vibe-task-execution：单任务实现（TDD、变更记录、状态更新；外部依赖需最小联通性测试与日志）。
- vibe-code-review：阶段/任务完成后的代码评审流程，产出 `work/<feature>/reviews/CRxx.md`。
- vibe-acceptance-verification：对照 spec 与测试完成验收（含真实验收案例与产物/日志记录）。
- vibe-context-refresh：验收后更新 `memory/*` 与文档。
- vibe-resume-context：从 `memory/*` 与 `work/<feature>/status.md` 恢复上下文。
- skill-evolution：阶段结束复盘并提出 skill/模板/路由优化，确认后执行。

## Superpowers Skills（可复用）
- superpowers:test-driven-development（任何代码变更的 TDD）
- superpowers:systematic-debugging（故障排查先追根因）
- superpowers:verification-before-completion（无证据不宣称完成）
- superpowers:requesting-code-review（任务后质量审查）
- superpowers:receiving-code-review（评估并处理反馈）
- superpowers:writing-plans（必要时输出详细执行计划）
- superpowers:executing-plans（分批执行并检查）
- superpowers:finishing-a-development-branch（合并/PR/清理）

## Skill-creator 原则（用于 skill-evolution）
- 简洁：只保留必要指令，避免冗余说明
- 自由度：规则松紧与任务风险匹配
- 结构：必要时拆分 scripts/references/assets，避免重复内容
- 触发描述：description 明确使用场景与触发条件
- 资源完整性：模板/示例/脚本缺失时补齐
