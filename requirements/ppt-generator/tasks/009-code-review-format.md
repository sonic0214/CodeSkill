# Task: 009-code-review-format

## 1. 目标 (对应 spec 条目)
- spec 引用：无（流程治理/用户指示）
- 任务目标：为阶段性代码评审提供统一输出模板与产出路径，便于每阶段审查留档。

## 2. 输入与输出
- 输入：`requirements/ppt-generator/tasks.md` 的阶段评审节点与评审流程要求。
- 输出：`requirements/_templates/code-review.md` 模板、`requirements/ppt-generator/reviews/` 目录、任务清单中明确评审产出路径。

## 3. 实施范围
- 做：新增模板文件、更新任务清单与模板、创建评审输出目录。
- 不做：实际阶段评审内容填充。

## 4. 实施步骤 (可让初级工程师执行)
1. 新增 `requirements/_templates/code-review.md` 模板。
2. 在 `requirements/ppt-generator/tasks.md` 与 `requirements/_templates/task.md` 的 CR 项补充产出路径与模板引用。
3. 创建 `requirements/ppt-generator/reviews/` 目录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `test -f requirements/_templates/code-review.md` 成功。

## 6. 风险与待确认
- 风险：无。
- 待确认：评审输出命名是否统一为 CRxx。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
