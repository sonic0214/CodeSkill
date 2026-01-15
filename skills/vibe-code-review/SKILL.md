---
name: vibe-code-review
description: "阶段/任务完成后的代码评审流程，基于 requesting-code-review 与 receiving-code-review，输出评审记录并更新状态。"
---

# 代码评审

- 宣告："使用 vibe-code-review 进行代码评审。"
- 适用场景：每阶段完成后、重要任务完成后、合并前。
- 读取 `work/<feature>/tasks.md` 与 `work/<feature>/status.md`，确认当前评审节点（CRxx）。
- 参照 `skills/requesting-code-review/SKILL.md` 收集输入（git base/head、diff、测试证据）。
- 输出评审结果到 `work/<feature>/reviews/CRxx.md`，模板为 `work/_templates/code-review.md`。
- 如有反馈项，遵循 `skills/receiving-code-review/SKILL.md` 逐条处理；修复后补充测试证据并更新评审结论，默认需要在同一轮内修到“通过”。
- 完成后勾选 `tasks.md` 中对应 CR 项，更新 `status.md`，并提交一次 git commit。
