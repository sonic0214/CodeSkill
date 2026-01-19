# Skill 目录

## Vibe Skills（自定义）
- vibe-requirement-clarification：将模糊需求落成 `requirements/<feature>/spec.md`（目标、非目标、验收）。
- vibe-ux-flow-design：定义 UX 流程 `requirements/<feature>/ux.md` 并对齐用户故事。
- vibe-technical-design：产出技术方案 `requirements/<feature>/design.md`（架构、数据、API、测试）。
- vibe-design-review：评审方案并在 `requirements/<feature>/review.md` 签字。
- vibe-single-change：单个需求点变更流程（澄清、技术方案、签字、TDD、沉淀）。
- vibe-task-decomposition：拆分 `requirements/<feature>/tasks/*.md`，方法实现级别、小而可测，单任务≤1小时。
- vibe-task-execution：单任务实现（TDD、变更记录、状态更新；外部依赖需最小联通性测试与日志）。
- vibe-code-review：阶段/任务完成后的代码评审流程，产出 `requirements/<feature>/reviews/CRxx.md`。
- vibe-acceptance-verification：对照 spec 与测试完成验收（含真实验收案例与产物/日志记录）。
- vibe-context-refresh：验收后更新 `context/*` 与文档。
- vibe-resume-context：从 `context/*` 与 `requirements/<feature>/status.md` 恢复上下文。

## Skill-creator 原则（用于阶段复盘优化）
- 简洁：只保留必要指令，避免冗余说明
- 自由度：规则松紧与任务风险匹配
- 结构：必要时拆分 scripts/references/assets，避免重复内容
- 触发描述：description 明确使用场景与触发条件
- 资源完整性：模板/示例/脚本缺失时补齐
