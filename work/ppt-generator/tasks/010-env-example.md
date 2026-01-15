# Task: 010-env-example

## 1. 目标 (对应 spec 条目)
- spec 引用：5. 约束与依赖 - ModelScope 鉴权 token
- 任务目标：补齐 `/code/ppt-generator/.env.example`，提供必要的环境变量示例。

## 2. 输入与输出
- 输入：ModelScope API 鉴权需求（`MODELSCOPE_TOKEN`）。
- 输出：`.env.example` 文件。

## 3. 实施范围
- 做：新增/更新 `.env.example`，包含 `MODELSCOPE_TOKEN` 占位。
- 不做：读取环境变量的业务逻辑实现。

## 4. 实施步骤 (可让初级工程师执行)
1. 创建 `/code/ppt-generator/.env.example` 并写入 `MODELSCOPE_TOKEN`。
2. 仅在必要时补充注释说明。
3. 更新任务清单与状态记录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `test -f code/ppt-generator/.env.example` 成功。

## 6. 风险与待确认
- 风险：无。
- 待确认：是否需要额外环境变量（如 base URL）。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
