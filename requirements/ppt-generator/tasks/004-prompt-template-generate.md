# Task: 004-prompt-template-generate

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-生成图片 prompt 并支持逐页编辑
- 任务目标：实现 prompt 模板加载与生成 API。

## 2. 输入与输出
- 输入：outline + theme_id。
- 输出：逐页 prompt 列表。

## 3. 实施范围
- 做：`lib/prompt/generate.ts`、模板加载器、`/api/prompts/generate`。
- 不做：图片生成调用。

## 4. 实施步骤 (可让初级工程师执行)
1. 实现模板加载器（从 `lib/prompt/templates/` 读取）。
2. 生成默认 prompt（按封面/内容页规则）。
3. 编写 `/api/prompts/generate` 路由。
4. 添加单元测试（模板读取与 prompt 生成）。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 覆盖 prompt 生成与模板读取。

## 6. 风险与待确认
- 风险：模板格式不统一导致渲染失败。
- 待确认：封面页与内容页的 prompt 拼装规则细节。

## 7. 完成定义 (DoD)
- [ ] 通过至少 1 条测试
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
