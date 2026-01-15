# Task: 005-image-generation-jobstore

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-调用 ModelScope 生成图片
- 任务目标：实现图片生成服务、任务轮询与 job 存储。

## 2. 输入与输出
- 输入：prompt 列表。
- 输出：job_id、图片 URL 列表与状态。

## 3. 实施范围
- 做：`lib/modelscope/image.ts`、`lib/jobstore/fs.ts`、`/api/images/generate`、`/api/jobs/{id}`。
- 不做：PPTX 生成。

## 4. 实施步骤 (可让初级工程师执行)
1. 封装 ModelScope 图像生成与轮询接口。
2. 实现 JobStore 本地持久化。
3. 编写 `/api/images/generate` 与 `/api/jobs/{id}`。
4. 增加 mock 测试与失败重试路径。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 覆盖 job 状态流与错误处理。

## 6. 风险与待确认
- 风险：轮询耗时与超时策略。
- 待确认：失败重试次数与间隔。

## 7. 完成定义 (DoD)
- [ ] 通过至少 1 条测试
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
