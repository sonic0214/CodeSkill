# Task: 070-pptx-remove-text

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-导出 PPTX（包含封面与内容页）。
- 任务目标：PPTX 生成时不叠加大纲文字，仅保留图片。

## 2. 输入与输出
- 输入：大纲与图片资源。
- 输出：不包含文本框的 PPTX 文件。

## 3. 实施范围
- 做：`/code/ppt-generator/lib/pptx/builder.ts`、`/code/ppt-generator/tests/unit/pptx-builder.test.ts`。
- 不做：图片内嵌文字、PPTX 样式优化。

## 4. 实施步骤 (可让初级工程师执行)
1. 先补测试：断言生成的 pptx 中不包含大纲标题/要点文本。
2. 移除 PPTX 生成中的 addText 调用。
3. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `bun run test -- tests/unit/pptx-builder.test.ts` 通过。

## 6. 风险与待确认
- 风险：PPTX 中无文字可能影响可读性。
- 待确认：是否需要改为“图片内生成文字”。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
