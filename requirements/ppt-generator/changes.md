# Changes: ppt-generator

## 变更记录
- 日期：2025-01-15
  原因：执行 T001 初始化目录结构
  变更内容：创建 /code/ppt-generator 的基础目录结构
  影响范围：/code/ppt-generator
  需要复核的点：无
- 日期：2025-01-15
  原因：执行 T002 初始化 Next.js + Tailwind
  变更内容：生成 Next.js app router 项目与配置文件
  影响范围：/code/ppt-generator
  需要复核的点：无
- 日期：2025-01-15
  原因：执行 T003 配置测试与格式化工具
  变更内容：引入 Vitest/RTL/jsdom 与 Prettier，新增测试与配置
  影响范围：/code/ppt-generator
  需要复核的点：无
- 日期：2026-01-15
  原因：流程加入阶段性代码评审
  变更内容：在任务清单与模板中加入每阶段完成后的代码评审检查点
  影响范围：requirements/ppt-generator/tasks.md、requirements/_templates/task.md
  需要复核的点：无
- 日期：2026-01-15
  原因：补充代码评审输出格式
  变更内容：新增代码评审模板与评审输出目录，并在任务清单标注产出路径
  影响范围：requirements/_templates/code-review.md、requirements/ppt-generator/reviews/、requirements/ppt-generator/tasks.md、requirements/_templates/task.md
  需要复核的点：无
- 日期：2026-01-15
  原因：执行 T004 添加环境变量示例
  变更内容：新增 `/code/ppt-generator/.env.example` 并允许提交示例文件
  影响范围：/code/ppt-generator/.env.example、/code/ppt-generator/.gitignore
  需要复核的点：无
- 日期：2026-01-15
  原因：执行 T004B 修正 package.json 名称
  变更内容：将 `package.json` 的 `name` 调整为 `ppt-generator`
  影响范围：/code/ppt-generator/package.json
  需要复核的点：无
- 日期：2026-01-15
  原因：执行 T005 搭建 API 路由骨架
  变更内容：新增 API 路由占位与路由存在性测试
  影响范围：/code/ppt-generator/app/api、/code/ppt-generator/tests/unit/api-skeleton.test.ts
  需要复核的点：无
- 日期：2026-01-15
  原因：执行 T006 实现共享 schema/types
  变更内容：新增 `lib/schema.ts` 与 schema 单测
  影响范围：/code/ppt-generator/lib/schema.ts、/code/ppt-generator/tests/unit/schema.test.ts
  需要复核的点：无
- 日期：2026-01-15
  原因：执行 T007 搭建 JobStore 抽象
  变更内容：新增 FileJobStore 实现与单测
  影响范围：/code/ppt-generator/lib/jobstore/fs.ts、/code/ppt-generator/tests/unit/jobstore-fs.test.ts
  需要复核的点：无
- 日期：2026-01-15
  原因：调整代码评审流程指引
  变更内容：新增 `vibe-code-review` skill，并在任务清单/模板中替换评审流程指引
  影响范围：AGENTS.md、context/skills.md、skills/vibe-code-review/SKILL.md、requirements/_templates/task.md、requirements/ppt-generator/tasks.md
  需要复核的点：无
- 日期：2026-01-15
  原因：执行 T010 API 测试骨架
  变更内容：新增 /api/outline/parse 的测试占位
  影响范围：/code/ppt-generator/tests/unit/outline-parse.test.ts
  需要复核的点：待启用测试断言
- 日期：2026-01-15
  原因：执行 T011 集成测试骨架
  变更内容：新增 outline 解析与校验的集成测试占位
  影响范围：/code/ppt-generator/tests/integration/outline-validate.test.ts
  需要复核的点：待启用测试断言
- 日期：2026-01-15
  原因：执行 T012 E2E 测试骨架
  变更内容：新增 markdown→outline 流程测试占位
  影响范围：/code/ppt-generator/tests/e2e/outline-flow.spec.ts
  需要复核的点：待启用测试断言
- 日期：2026-01-15
  原因：执行 T013 Markdown 解析
  变更内容：新增 Markdown 到 Outline 的解析逻辑与单元测试
  影响范围：/code/ppt-generator/lib/outline/parse.ts、/code/ppt-generator/tests/unit/outline-parse.test.ts
  需要复核的点：解析规则需与设计保持一致
- 日期：2026-01-15
  原因：执行 T014 页数校验
  变更内容：新增大纲页数校验逻辑与单元测试
  影响范围：/code/ppt-generator/lib/outline/validate.ts、/code/ppt-generator/tests/unit/outline-validate.test.ts
  需要复核的点：提示文案需保持一致
- 日期：2026-01-15
  原因：执行 T015 解析 API
  变更内容：实现 /api/outline/parse 路由并启用相关测试
  影响范围：/code/ppt-generator/app/api/outline/parse/route.ts、/code/ppt-generator/tests/unit/outline-parse.test.ts、/code/ppt-generator/tests/integration/outline-validate.test.ts
  需要复核的点：错误码与提示一致性
- 日期：2026-01-15
  原因：执行 T016 前端展示
  变更内容：新增 Markdown 输入与大纲展示组件，更新首页布局与 E2E 测试
  影响范围：/code/ppt-generator/components/MarkdownInput.tsx、/code/ppt-generator/components/OutlineEditor.tsx、/code/ppt-generator/app/page.tsx、/code/ppt-generator/app/layout.tsx、/code/ppt-generator/app/globals.css、/code/ppt-generator/tests/e2e/outline-flow.spec.ts
  需要复核的点：UI 交互与文案一致性
- 日期：2026-01-15
  原因：执行 CR03 阶段 3 代码评审
  变更内容：新增阶段 3 代码评审记录
  影响范围：requirements/ppt-generator/reviews/CR03.md
  需要复核的点：低优先级缺陷待跟进
- 日期：2026-01-15
  原因：修复 CR03 低优先级问题
  变更内容：大纲 API 增加空白校验，OutlineEditor 列表 key 调整，并更新评审结论
  影响范围：/code/ppt-generator/app/api/outline/parse/route.ts、/code/ppt-generator/components/OutlineEditor.tsx、/code/ppt-generator/tests/unit/outline-parse.test.ts、requirements/ppt-generator/reviews/CR03.md
  需要复核的点：无
- 日期：2026-01-15
  原因：调整技能指引
  变更内容：强化测试失败自动修复与评审问题闭环
  影响范围：skills/verification-before-completion/SKILL.md、skills/vibe-code-review/SKILL.md
  需要复核的点：无
- 日期：2026-01-15
  原因：调整任务执行指引
  变更内容：用户故事阶段默认先执行测试任务并自动修复测试失败
  影响范围：skills/vibe-task-execution/SKILL.md
  需要复核的点：无
- 日期：2026-01-15
  原因：执行 T020 调整 API 测试
  变更内容：新增 /api/outline/adjust 的单元测试
  影响范围：/code/ppt-generator/tests/unit/outline-adjust.test.ts
  需要复核的点：实现 API 后补齐绿测
- 日期：2026-01-15
  原因：执行 T021 调整集成测试
  变更内容：新增大纲调整与校验的集成测试
  影响范围：/code/ppt-generator/tests/integration/outline-adjust-flow.test.ts
  需要复核的点：实现 API 后补齐绿测
- 日期：2026-01-15
  原因：执行 T022 调整 E2E 测试
  变更内容：新增大纲调整端到端测试用例
  影响范围：/code/ppt-generator/tests/e2e/outline-adjust.spec.ts
  需要复核的点：完成前端 AI 调整交互后补齐绿测
- 日期：2026-01-15
  原因：执行 T033 prompt 生成与模板加载
  变更内容：新增 prompt 模板读取与生成逻辑，补充 prompt 单测并调整 schema 字段为 snake_case
  影响范围：/code/ppt-generator/lib/prompt/generate.ts、/code/ppt-generator/tests/unit/prompt-template.test.ts、/code/ppt-generator/lib/schema.ts
  需要复核的点：prompt 输出格式与下游 API/前端一致性
- 日期：2026-01-15
  原因：执行 T030/T034 prompts API
  变更内容：实现 /api/prompts/generate 并修复 prompt 相关 mock 的 hoist 初始化
  影响范围：/code/ppt-generator/app/api/prompts/generate/route.ts、/code/ppt-generator/tests/unit/prompt-generate.test.ts、/code/ppt-generator/tests/integration/prompt-image-flow.test.ts
  需要复核的点：错误码与前端提示一致性
- 日期：2026-01-15
  原因：执行 T035 ModelScope 图像模型封装
  变更内容：新增图像生成与轮询逻辑及单元测试
  影响范围：/code/ppt-generator/lib/modelscope/image.ts、/code/ppt-generator/tests/unit/modelscope-image.test.ts
  需要复核的点：ModelScope API 响应字段兼容性
- 日期：2026-01-15
  原因：执行 T031/T036 图像生成流程
  变更内容：实现图片生成 API 与 job 状态查询，并打通 prompt+image 集成测试
  影响范围：/code/ppt-generator/app/api/images/generate/route.ts、/code/ppt-generator/app/api/jobs/[jobId]/route.ts、/code/ppt-generator/tests/integration/prompt-image-flow.test.ts
  需要复核的点：异步任务在非测试环境的执行与容错
- 日期：2026-01-15
  原因：执行 T037 PPTX 生成器
  变更内容：新增 PPTX 生成逻辑、依赖与单测
  影响范围：/code/ppt-generator/lib/pptx/builder.ts、/code/ppt-generator/tests/unit/pptx-builder.test.ts、/code/ppt-generator/package.json、/code/ppt-generator/bun.lock
  需要复核的点：图片来源与字体样式在不同环境的兼容性
- 日期：2026-01-15
  原因：执行 T038 PPTX API
  变更内容：实现 PPTX 生成与下载 API，并补充单元测试覆盖
  影响范围：/code/ppt-generator/app/api/pptx/generate/route.ts、/code/ppt-generator/app/api/pptx/[jobId]/route.ts、/code/ppt-generator/tests/unit/pptx-api.test.ts
  需要复核的点：下载响应头与错误码对前端提示的影响
- 日期：2026-01-15
  原因：执行 T032/T039 前端生成流程
  变更内容：补充提示词生成、图片生成与下载流程 UI，并更新端到端测试
  影响范围：/code/ppt-generator/components/PromptEditor.tsx、/code/ppt-generator/components/JobProgress.tsx、/code/ppt-generator/components/DownloadPanel.tsx、/code/ppt-generator/app/page.tsx、/code/ppt-generator/tests/e2e/full-flow.spec.ts
  需要复核的点：前端状态机与 API 错误提示一致性
- 日期：2026-01-15
  原因：执行 CR05 阶段 5 代码评审
  变更内容：新增阶段 5 代码评审记录
  影响范围：requirements/ppt-generator/reviews/CR05.md
  需要复核的点：无
- 日期：2026-01-15
  原因：修复测试与别名解析
  变更内容：outline adjust API 改为相对路径导入，统一测试 mock 的 hoisted 写法，调整 E2E 文本匹配
  影响范围：/code/ppt-generator/app/api/outline/adjust/route.ts、/code/ppt-generator/tests/unit/outline-adjust.test.ts、/code/ppt-generator/tests/integration/outline-adjust-flow.test.ts、/code/ppt-generator/tests/unit/modelscope-text.test.ts、/code/ppt-generator/tests/e2e/outline-adjust.spec.ts
  需要复核的点：无

## 结构校准 (每 2-3 个任务一次)
- 本次检查日期：
- 发现的问题：
- 调整措施：
- 日期：2026-01-16
  原因：执行 T050 更新文档
  变更内容：更新 /code/ppt-generator/README.md 的项目说明、运行与测试指引
  影响范围：/code/ppt-generator/README.md
  需要复核的点：README 与实际脚本保持一致
- 日期：2026-01-16
  原因：执行 T051 代码清理与重构
  变更内容：抽取路由参数解析工具、更新相关 API 引用、对齐文本模型版本为 DeepSeek-V3.2，并忽略本地 data 目录
  影响范围：/code/ppt-generator/lib/http/route-params.ts、/code/ppt-generator/app/api/jobs/[jobId]/route.ts、/code/ppt-generator/app/api/pptx/[jobId]/route.ts、/code/ppt-generator/lib/modelscope/text.ts、/code/ppt-generator/tests/unit/route-params.test.ts、/code/ppt-generator/tests/unit/modelscope-text.test.ts、/code/ppt-generator/.gitignore
  需要复核的点：路由参数解析与模型版本保持与设计一致
- 日期：2026-01-16
  原因：执行 T052 跨故事性能优化
  变更内容：为提示词模板加载增加缓存，并抽取模板读取函数
  影响范围：/code/ppt-generator/lib/prompt/generate.ts、/code/ppt-generator/lib/prompt/template-loader.ts、/code/ppt-generator/tests/unit/prompt-template.test.ts
  需要复核的点：模板变更后缓存刷新策略
- 日期：2026-01-16
  原因：执行 T053 安全加固
  变更内容：新增 JSON 体积限制解析、补充 payload 过大响应，并对错误日志进行脱敏
  影响范围：/code/ppt-generator/lib/http/json.ts、/code/ppt-generator/app/api/outline/parse/route.ts、/code/ppt-generator/app/api/outline/adjust/route.ts、/code/ppt-generator/app/api/prompts/generate/route.ts、/code/ppt-generator/app/api/images/generate/route.ts、/code/ppt-generator/app/api/pptx/generate/route.ts、/code/ppt-generator/lib/logging/redact.ts、/code/ppt-generator/tests/unit/outline-parse.test.ts、/code/ppt-generator/tests/unit/logging-redact.test.ts
  需要复核的点：默认 body 限制是否满足业务输入规模
- 日期：2026-01-16
  原因：执行 CR06 收尾阶段代码评审
  变更内容：新增收尾阶段代码评审记录
  影响范围：requirements/ppt-generator/reviews/CR06.md
  需要复核的点：无
- 日期：2026-01-16
  原因：兼容 LLM JSON 代码块输出并强化格式约束
  变更内容：为 JSON 解析增加代码块/前后缀兼容逻辑，更新大纲 prompt 禁止 Markdown 代码块，并补充单测覆盖
  影响范围：/code/ppt-generator/lib/modelscope/text.ts、/code/ppt-generator/lib/outline/templates/outline.md、/code/ppt-generator/tests/unit/modelscope-text.test.ts、/code/ppt-generator/tests/unit/outline-parse.test.ts、requirements/ppt-generator/tasks/066-llm-json-compat.md
  需要复核的点：多段 JSON 输出时的提取策略是否满足预期
- 日期：2026-01-16
  原因：验收通过并更新项目沉淀
  变更内容：状态更新为 accept，补充 context/facts 与 decisions 记录
  影响范围：requirements/ppt-generator/status.md、context/facts.md、context/decisions.md
  需要复核的点：验收结论与记载一致
- 日期：2026-01-16
  原因：补充验收阶段冒烟用例与阶段说明
  变更内容：在 spec/status 与验收 skill 中明确冒烟用例与验收阶段说明，并更新模板字段
  影响范围：requirements/ppt-generator/spec.md、requirements/ppt-generator/status.md、skills/vibe-acceptance-verification/SKILL.md、requirements/_templates/task.md、requirements/_templates/status.md
  需要复核的点：冒烟用例命令与验收说明一致性
- 日期：2026-01-16
  原因：补齐冒烟用例覆盖多业务流程
  变更内容：更新 smoke 测试覆盖大纲生成、AI 调整与完整生成流程，并补齐任务记录
  影响范围：/code/ppt-generator/tests/unit/smoke.test.ts、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/055-smoke-suite.md
  需要复核的点：冒烟用例与验收阶段要求一致
- 日期：2026-01-16
  原因：冒烟用例纳入端到端全流程测试
  变更内容：更新冒烟用例命令包含 E2E 全流程测试，并补齐任务记录
  影响范围：requirements/ppt-generator/status.md、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/056-smoke-e2e.md
  需要复核的点：冒烟命令与端到端测试路径一致
- 日期：2026-01-16
  原因：端到端冒烟改用真实 API 路由
  变更内容：E2E 冒烟测试改为调用真实 API 路由，并收紧 smoke 用例断言与补齐任务记录
  影响范围：/code/ppt-generator/tests/e2e/full-flow.spec.ts、/code/ppt-generator/tests/unit/smoke.test.ts、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/057-smoke-real-api.md
  需要复核的点：真实 API 冒烟链路稳定性
- 日期：2026-01-16
  原因：补充验收示例说明
  变更内容：在 spec 中增加端到端验收示例，并补齐任务记录
  影响范围：requirements/ppt-generator/spec.md、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/058-acceptance-example.md
  需要复核的点：示例与验收流程一致性
- 日期：2026-01-16
  原因：补充真实验收案例脚本
  变更内容：新增真实验收脚本，支持自定义最大等待时间，并补齐任务记录
  影响范围：/code/ppt-generator/scripts/acceptance-real-case.ts、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/059-real-acceptance-case.md
  需要复核的点：外部依赖调用稳定性
- 日期：2026-01-16
  原因：图像轮询参数支持配置
  变更内容：支持 env 覆盖图像轮询间隔与最大尝试次数，并补充单测与示例配置
  影响范围：/code/ppt-generator/lib/modelscope/image.ts、/code/ppt-generator/tests/unit/modelscope-image.test.ts、/code/ppt-generator/.env.example、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/060-image-poll-config.md
  需要复核的点：轮询参数对生产等待时长的影响
- 日期：2026-01-16
  原因：补充 ModelScope 真实接口单测
  变更内容：新增真实接口验证测试与日志记录，并补充环境变量说明与任务记录
  影响范围：/code/ppt-generator/tests/integration/modelscope-live.test.ts、/code/ppt-generator/.env.example、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/061-modelscope-live-test.md
  需要复核的点：外部接口稳定性与测试耗时
- 日期：2026-01-16
  原因：兼容 ModelScope 图像任务响应字段
  变更内容：支持 task_status/output_images 解析，新增单测覆盖并补齐任务记录
  影响范围：/code/ppt-generator/lib/modelscope/image.ts、/code/ppt-generator/tests/unit/modelscope-image.test.ts、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/062-modelscope-image-response.md
  需要复核的点：ModelScope 返回字段变动的兼容性
- 日期：2026-01-16
  原因：切换 ModelScope 文本接口为 chat.completions
  变更内容：调整文本客户端调用与响应解析，更新单测与任务记录
  影响范围：/code/ppt-generator/lib/modelscope/text.ts、/code/ppt-generator/tests/unit/modelscope-text.test.ts、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/063-modelscope-text-chat.md
  需要复核的点：chat.completions 返回字段与 JSON 输出稳定性
- 日期：2026-01-16
  原因：跑通真实验收案例
  变更内容：执行验收脚本产出 PPTX 并更新任务状态记录
  影响范围：/code/ppt-generator/scripts/acceptance-real-case.ts、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/059-real-acceptance-case.md
  需要复核的点：外部依赖波动导致验收复现性
- 日期：2026-01-16
  原因：替换大纲生成为 LLM 并调整页数上限
  变更内容：新增 LLM 大纲生成逻辑，更新页数校验与文案，并同步相关测试与文档
  影响范围：/code/ppt-generator/lib/outline/generate.ts、/code/ppt-generator/lib/outline/validate.ts、/code/ppt-generator/lib/outline/adjust.ts、/code/ppt-generator/app/api/outline/parse/route.ts、/code/ppt-generator/tests、/code/ppt-generator/app/page.tsx、requirements/ppt-generator/spec.md、requirements/ppt-generator/design.md、requirements/ppt-generator/ux.md、requirements/ppt-generator/review.md、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/064-llm-outline-generation.md、context/facts.md
  需要复核的点：LLM JSON 输出稳定性与页数上限合理性
- 日期：2026-01-16
  原因：抽取大纲生成 prompt 模板
  变更内容：新增大纲 prompt 模板与加载器，生成逻辑改为读取模板并替换变量，补齐单测与文档记录
  影响范围：/code/ppt-generator/lib/outline/templates/outline.md、/code/ppt-generator/lib/outline/template-loader.ts、/code/ppt-generator/lib/outline/generate.ts、/code/ppt-generator/tests/unit/outline-parse.test.ts、requirements/ppt-generator/design.md、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/065-outline-prompt-template.md
  需要复核的点：模板路径与占位符替换是否稳定
- 日期：2026-01-16
  原因：更新图片风格模板内容
  变更内容：替换矢量插画风格模板为古代卷轴插画描述
  影响范围：/code/ppt-generator/lib/prompt/templates/vector-illustration.md
  需要复核的点：默认主题仍为 `vector`，确认是否符合预期风格
- 日期：2026-01-16
  原因：图片生成默认尺寸显式配置
  变更内容：为图片生成请求默认传入 16:9 size，并支持环境变量覆盖，补充单测与示例配置
  影响范围：/code/ppt-generator/lib/modelscope/image.ts、/code/ppt-generator/tests/unit/modelscope-image.test.ts、/code/ppt-generator/.env.example、requirements/ppt-generator/tasks.md、requirements/ppt-generator/tasks/067-image-size-default.md
  需要复核的点：默认分辨率是否需要调整（2K 或 1024x576）
- 日期：2026-01-17
  原因：修复 ModelScope 图片尺寸超限报错
  变更内容：默认图片尺寸调整为 2048x1152，并同步示例配置
  影响范围：/code/ppt-generator/lib/modelscope/image.ts、/code/ppt-generator/.env.example
  需要复核的点：生成时长与清晰度是否满足预期
- 日期：2026-01-17
  原因：补齐大纲手动编辑能力
  变更内容：大纲预览支持编辑/删除/保存，并在前端更新大纲用于后续提示词与生成流程
  影响范围：/code/ppt-generator/components/OutlineEditor.tsx、/code/ppt-generator/app/page.tsx、/code/ppt-generator/tests/unit/outline-editor.test.ts
  需要复核的点：大纲为空或删除到空页的处理是否符合预期
- 日期：2026-01-17
  原因：补充图片任务失败排查信息
  变更内容：保存图片任务 task_id 与最后一次 /tasks 响应到 jobstore
  影响范围：/code/ppt-generator/lib/modelscope/image.ts、/code/ppt-generator/app/api/images/generate/route.ts、/code/ppt-generator/lib/schema.ts、/code/ppt-generator/tests/unit/image-job.test.ts
  需要复核的点：job 文件体积增长与日志敏感信息
- 日期：2026-01-17
  原因：PPTX 生成不再叠加文字
  变更内容：移除 PPTX 中的标题与要点文字，保持纯图片
  影响范围：/code/ppt-generator/lib/pptx/builder.ts、/code/ppt-generator/tests/unit/pptx-builder.test.ts
  需要复核的点：可读性是否需要由图片本身承担
