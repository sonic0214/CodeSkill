# Task: 007-frontend-flow

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-大纲展示/编辑、prompt 编辑、生成与下载
- 任务目标：实现前端主流程界面与状态流转。

## 2. 输入与输出
- 输入：Markdown、AI 指令、prompt 编辑。
- 输出：生成进度与下载链接。

## 3. 实施范围
- 做：`app/page.tsx` 及 `components/*` 的 UI 与调用。
- 不做：复杂编辑器功能（仅基础操作）。

## 4. 实施步骤 (可让初级工程师执行)
1. 实现 MarkdownInput 与“生成大纲”。
2. 实现 OutlineEditor（增删/合并/重排）。
3. 实现 AIAdjustPanel 与 PromptEditor。
4. 实现 JobProgress 与 DownloadPanel。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 覆盖基础 UI 组件渲染。

## 6. 风险与待确认
- 风险：大纲编辑交互复杂。
- 待确认：拖拽或简化操作方式。

## 7. 完成定义 (DoD)
- [ ] 通过至少 1 条测试
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
