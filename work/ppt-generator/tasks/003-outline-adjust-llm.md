# Task: 003-outline-adjust-llm

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-自定义指令调整大纲（结构可变）
- 任务目标：实现大纲结构调整 API（DeepSeek-V3.2）。

## 2. 输入与输出
- 输入：现有 outline + 用户指令。
- 输出：调整后的 outline（严格 JSON）。

## 3. 实施范围
- 做：`lib/outline/adjust.ts`、`lib/modelscope/text.ts`、`app/api/outline/adjust/route.ts`。
- 不做：前端交互与提示词模板管理。

## 4. 实施步骤 (可让初级工程师执行)
1. 封装 ModelScope 文本模型调用（OpenAI SDK）。
2. 设计 outline 调整 prompt 与 JSON 解析。
3. 编写 `/api/outline/adjust` 路由。
4. 增加 mock 测试与错误处理。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 覆盖调整 API 的成功/失败路径。

## 6. 风险与待确认
- 风险：模型输出不符合 JSON 结构。
- 待确认：失败时是否回退到原 outline。

## 7. 完成定义 (DoD)
- [ ] 通过至少 1 条测试
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
