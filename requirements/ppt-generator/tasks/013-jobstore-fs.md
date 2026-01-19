# Task: 013-jobstore-fs

## 1. 目标 (对应 spec 条目)
- spec 引用：Job 状态存储（V1 本地）
- 任务目标：搭建文件型 JobStore 抽象与基础实现。

## 2. 输入与输出
- 输入：Job 数据模型。
- 输出：`/code/ppt-generator/lib/jobstore/fs.ts` 与单测。

## 3. 实施范围
- 做：JobStore 接口、文件存储实现、单元测试。
- 不做：与 ModelScope 的业务集成。

## 4. 实施步骤 (可让初级工程师执行)
1. 先写 JobStore 单元测试。
2. 实现 `FileJobStore`（create/get/update）。
3. 运行验收检查并记录变更。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 通过 `tests/unit/jobstore-fs.test.ts`。

## 6. 风险与待确认
- 风险：文件写入并发问题（后续扩展）。
- 待确认：Job 数据落盘路径是否需要可配置化（当前允许注入 baseDir）。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
