# Task: 065-outline-prompt-template

## 1. 目标 (对应 spec 条目)
- spec 引用：验收-自动生成大纲。
- 任务目标：将大纲生成 prompt 抽取为模板文件，便于后续调整。

## 2. 输入与输出
- 输入：文章内容（Markdown/纯文本）。
- 输出：Outline JSON（title + slides + bullets）。

## 3. 实施范围
- 做：`lib/outline/templates/outline.md`、`lib/outline/template-loader.ts`、`lib/outline/generate.ts`、相关测试与文档更新。
- 不做：调整大纲输出结构。

## 4. 实施步骤 (可让初级工程师执行)
1. 新建大纲 prompt 模板文件并写入占位符（AUDIENCE/GOAL/ARTICLE/MAX_SLIDES）。
2. 新增模板加载器并在生成逻辑中调用。
3. 更新单测覆盖模板变量替换与生成调用。
4. 同步 design/status/changes/tasks 记录。

## 5. 验收标准 (至少 1 条可自动化)
- [x] 运行 `bun run test -- tests/unit/outline-parse.test.ts` 通过。

## 6. 风险与待确认
- 风险：模板文件内容为空或路径错误导致生成失败。
- 待确认：后续是否需要支持多版本模板。

## 7. 完成定义 (DoD)
- [x] 通过至少 1 条自动化测试
- [x] 与 spec/design 对齐
- [x] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
