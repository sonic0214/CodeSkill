# Task: 004b-package-name

## 1. 目标 (对应 spec 条目)
- spec 引用：无（阶段 1 工程基础完善）
- 任务目标：将 `code/ppt-generator/package.json` 的 `name` 改为 `ppt-generator`，避免临时名称影响后续脚本与发布流程。

## 2. 输入与输出
- 输入：现有 `package.json`。
- 输出：更新后的 `package.json`。

## 3. 实施范围
- 做：仅调整 `name` 字段。
- 不做：依赖升级、脚本改动。

## 4. 实施步骤 (可让初级工程师执行)
1. 修改 `code/ppt-generator/package.json` 的 `name`。
2. 运行验收检查。
3. 更新任务清单与变更记录。

## 5. 验收标准 (至少 1 条可自动化)
- [ ] 运行 `node -e "process.exit(require('./code/ppt-generator/package.json').name==='ppt-generator'?0:1)"` 成功。

## 6. 风险与待确认
- 风险：无。
- 待确认：无。

## 7. 完成定义 (DoD)
- [ ] 至少 1 条自动化检查通过
- [ ] 变更已记录到 changes.md

## 8. 二次审查 (完成后填写)
- 审查人：
- 结构/测试/风险检查：
- 结论：通过 / 需返工
