# Task: 001-bootstrap-project

## 1. 目标 (对应 spec 条目)
- spec 引用：目标-导出 .pptx、验收-可下载、基础流程
- 任务目标：创建 `/code/ppt-generator` 的 Next.js + Tailwind 基础骨架与测试脚手架。

## 2. 输入与输出
- 输入：设计文档中的目录结构与技术栈。
- 输出：可运行的 Next.js 项目结构、基础页面、`.env.example`。

## 3. 实施范围
- 做：初始化 Next.js（app router）、Tailwind 配置、基础首页占位、测试工具配置。
- 不做：业务功能实现、API 逻辑。

## 4. 实施步骤 (可让初级工程师执行)
1. 在 `/code/ppt-generator` 初始化 Next.js 项目与 Tailwind。
2. 创建基础页面 `app/page.tsx` 与简单布局。
3. 添加 `.env.example`（包含 `MODELSCOPE_TOKEN` 占位）。
4. 配置单元测试工具（Vitest + React Testing Library）。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `npm run test` 能通过基础测试。

## 6. 风险与待确认
- 风险：测试工具配置耗时。
- 待确认：测试框架选择是否固定为 Vitest。

## 7. 完成定义 (DoD)
- [ ] 通过至少 1 条测试
- [ ] 与 spec/design 对齐
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
