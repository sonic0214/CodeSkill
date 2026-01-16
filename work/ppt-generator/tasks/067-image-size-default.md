# Task: 067-image-size-default

## 1. 目标 (对应 spec 条目)
- spec 引用：设计-提示词与模板约束（16:9 画幅）。
- 任务目标：在图片生成阶段显式传入 16:9 尺寸，避免 PPTX 导出时拉伸。

## 2. 输入与输出
- 输入：ModelScope 图片生成未设置 size 参数。
- 输出：默认 size 16:9（可用环境变量覆盖）。

## 3. 实施范围
- 做：`/code/ppt-generator/lib/modelscope/image.ts`、`/code/ppt-generator/tests/unit/modelscope-image.test.ts`、`/code/ppt-generator/.env.example`。
- 不做：PPTX 裁切/缩放策略调整。

## 4. 实施步骤 (可让初级工程师执行)
1. 先补测试：新增单测断言 images/generations 请求包含 size。
2. 在图片生成逻辑中添加默认 size，并支持环境变量覆盖。
3. 更新 `.env.example` 说明可选配置。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `bun run test -- tests/unit/modelscope-image.test.ts` 通过。

## 6. 风险与待确认
- 风险：默认 2K 分辨率可能增加生成耗时。
- 待确认：是否需要将默认尺寸下调至 1024x576。

## 7. 完成定义 (DoD)
- [x] 至少 1 条自动化检查通过
- [x] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
