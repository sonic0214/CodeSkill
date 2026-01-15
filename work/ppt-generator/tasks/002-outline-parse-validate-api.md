# Task: 002-outline-parse-validate-api

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-自动生成大纲、页数上限 10
- 任务目标：实现 Markdown -> Outline 解析与页数校验，并提供 API。

## 2. 输入与输出
- 输入：Markdown 文本（仅标题/列表）。
- 输出：Outline JSON 与 warnings。

## 3. 实施范围
- 做：`lib/outline/parse.ts`、`lib/outline/validate.ts`、`app/api/outline/parse/route.ts`。
- 不做：AI 调整、前端编辑。

## 4. 实施步骤 (可让初级工程师执行)
1. 实现 Markdown 解析函数与数据结构。
2. 实现页数 <=10 的校验逻辑与 warnings。
3. 编写 API 路由 `/api/outline/parse`。
4. 添加单元测试覆盖解析与校验。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 覆盖解析与校验用例。

## 6. 风险与待确认
- 风险：Markdown 解析规则边界不清。
- 待确认：标题层级到页结构的映射细节（H1/H2/H3）。

## 7. 完成定义 (DoD)
- [ ] 通过至少 1 条测试
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
