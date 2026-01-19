# Task: 068-outline-manual-edit

## 1. 目标 (对应 spec 条目)
- spec 引用：用户故事-手动调整大纲结构。
- 任务目标：在大纲预览区支持编辑/删除并保存修改，用于后续 prompt 与 PPT 生成。

## 2. 输入与输出
- 输入：已生成的大纲（标题/页/要点）。
- 输出：用户手动修改后的大纲（仅当前会话内生效）。

## 3. 实施范围
- 做：`/code/ppt-generator/components/OutlineEditor.tsx`、`/code/ppt-generator/app/page.tsx`、`/code/ppt-generator/tests/unit/outline-editor.test.ts`。
- 不做：持久化存储、复杂拖拽排序、多人协作。

## 4. 实施步骤 (可让初级工程师执行)
1. 新增 OutlineEditor 单测覆盖编辑、删除与保存触发回调。
2. OutlineEditor 增加编辑模式与保存/取消按钮，支持页标题与要点编辑、删除。
3. 首页接入 OutlineEditor 的保存回调，更新大纲后重置后续生成状态。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `bun run test -- tests/unit/outline-editor.test.ts` 通过。

## 6. 风险与待确认
- 风险：用户删除到空大纲会影响后续提示词生成。
- 待确认：是否允许新增页或拖拽排序（本任务不做）。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
