# Task: 006-pptx-builder-api

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-生成并下载 .pptx
- 任务目标：实现 PPTX 生成与下载 API。

## 2. 输入与输出
- 输入：outline + images + theme_id。
- 输出：pptx 文件与下载链接。

## 3. 实施范围
- 做：`lib/pptx/builder.ts`、`/api/pptx/generate`、`/api/pptx/{id}`。
- 不做：前端下载交互。

## 4. 实施步骤 (可让初级工程师执行)
1. 使用 PptxGenJS 生成封面与内容页。
2. 保存 pptx 文件到 JobStore。
3. 编写 `/api/pptx/generate` 与 `/api/pptx/{id}` 路由。
4. 添加单元测试（生成文件存在性与基本结构）。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 验证 pptx 生成流程。

## 6. 风险与待确认
- 风险：PptxGenJS 布局与图片尺寸适配。
- 待确认：主题映射到 pptx 样式的规则。

## 7. 完成定义 (DoD)
- [ ] 通过至少 1 条测试
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
