# Task: 060-image-poll-config

## 1. 目标 (对应 spec 条目)
- spec 引用：11. 安全与性能（轮询间隔可配置）
- 任务目标：为图像生成轮询加入可配置超时参数，便于真实验收与生产调优。

## 2. 输入与输出
- 输入：`lib/modelscope/image.ts` 当前默认轮询配置。
- 输出：支持环境变量覆盖轮询间隔与最大尝试次数。

## 3. 实施范围
- 做：读取环境变量覆盖轮询参数，并补充单测与 `.env.example`。
- 不做：变更 API 交互或模型调用逻辑。

## 4. 实施步骤 (可让初级工程师执行)
1. 在 `lib/modelscope/image.ts` 读取 `MODELSCOPE_IMAGE_POLL_INTERVAL_MS` 与 `MODELSCOPE_IMAGE_MAX_ATTEMPTS`。
2. 为 env 默认值补充单测覆盖。
3. 更新 `.env.example` 说明可选配置。
4. 更新任务清单、状态与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `bun run test -- tests/unit/modelscope-image.test.ts` 通过。

## 6. 风险与待确认
- 风险：过高的最大尝试次数导致响应时间拉长。
- 待确认：默认最大尝试次数是否需要调整。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
