# AI Project Ideas

> 35+ 可落地的 AI 项目创意、MVP 方案和开源实现指南。

<p>
  <a href="https://github.com/a-bo/ai-project-ideas/stargazers"><img src="https://img.shields.io/github/stars/a-bo/ai-project-ideas?style=social" alt="GitHub stars" /></a>
  <a href="https://github.com/a-bo/ai-project-ideas/blob/main/LICENSE"><img src="https://img.shields.io/github/license/a-bo/ai-project-ideas" alt="License" /></a>
  <a href="https://github.com/a-bo/ai-project-ideas/issues"><img src="https://img.shields.io/github/issues/a-bo/ai-project-ideas" alt="Issues" /></a>
</p>

很多人想做 AI 项目，但真正卡住的不是模型 API，而是：

- 不知道做什么项目
- 不知道第一版 MVP 应该做到哪里
- 不知道技术栈怎么选
- 不知道怎样把项目写进简历、作品集或 GitHub
- 不知道一个想法有没有继续做下去的价值

这个仓库不是简单收集“点子”，而是把每个 AI 项目拆成可以直接开干的方案。

## Start Here

如果你第一次来到这个仓库，建议按下面顺序看：

1. 先读 [docs/how-to-choose-ai-project.md](docs/how-to-choose-ai-project.md)，明确你适合做哪类项目。
2. 再看 [ideas/index.md](ideas/index.md)，按分类快速筛选方向。
3. 从 5 个精选项目里挑 1 个，先做 MVP，不要同时开太多坑。
4. 如果你想做更偏工程化的项目，优先看 Developer Tools 和 AI Agent。
5. 如果你想做更容易上线验证的项目，优先看 Productivity 和 Business。
6. 想看 idea 如何落到工程契约，可直接读 [AI GitHub Profile Maker MVP 数据契约](docs/ai-github-profile-maker-mvp-contract.md)。
7. 想从代码开始，可运行零依赖的 [GitHub Profile Fact Layer](examples/github-profile-fact-layer/README.md)。
8. 想检查结构化输出如何安全落成 Markdown，可运行内置的 Profile 草稿与 review 示例。

## 适合谁

- 想做 AI 开源项目的开发者
- 想准备简历项目 / 毕设 / 作品集的学生
- 想用 AI 做副业或小产品验证的独立开发者
- 想学习 AI Agent、RAG、MCP、LLM App 的工程实践者
- 想找 GitHub 项目方向但不想再做烂大街 Demo 的人

## 项目分类

| 分类 | 说明 | 示例 |
| --- | --- | --- |
| [Developer Tools](ideas/developer-tools.md) | 面向开发者的 AI 工具 | AI Code Reviewer、Repo Reader Agent |
| [Job & Career](ideas/job-career.md) | 求职、简历、面试类 | AI Resume Optimizer、AI Interview Simulator |
| [Productivity](ideas/productivity.md) | 效率办公类 | AI Weekly Report、Meeting Summary |
| [Content Creation](ideas/content-creation.md) | 内容创作类 | AI Short Video Script、AI Blog Polisher |
| [AI Agent](ideas/ai-agent.md) | Agent / MCP / 工具调用 | Agent Tools Lab、MCP Practice CN |
| [Business](ideas/business.md) | 可商业化小产品 | AI Customer Support、AI Landing Page Reviewer |

完整索引：[ideas/index.md](ideas/index.md)

## Weekly Updates\n- 2026-11-30:\n  - 为 [AI Database Migration Evidence Reviewer](ideas/ai-database-migration-evidence-reviewer.md) 新增可运行的[离线结构校验器](docs/database-migration-evidence-reviewer-validator.md)与 10 个内置合成验收测试。\n  - 仅允许单环境、可回链 evidence、来源快照和 `recorded_not_decided` 演练记录；拒绝跨环境、可执行 SQL 标记、疑似凭证及“迁移完成”结论。\n  - 新增[中文短帖](content/2026-11-30-database-migration-evidence-validator.md)；仅运行合成测试，未连接数据库、读取 schema 或执行 SQL。\n
- 2026-11-25:
  - 新增完整项目方案 [AI Database Migration Evidence Reviewer](ideas/ai-database-migration-evidence-reviewer.md)：将操作者导入的迁移意图、schema 摘要、影响清单、演练与回退准备分为可回查事实、阻断项、待确认问题和人工动作。
  - 覆盖只读 MVP 边界、模块、JSON 数据结构、9 步实现顺序与 A01–A10 验收标准；默认不连接数据库、不生成/执行 SQL、不创建备份，也不宣告迁移安全或完成。
  - 新增[中文短帖](content/2026-11-25-database-migration-evidence-reviewer.md)；本次是设计文档，未读取真实 schema、执行迁移、备份、回退或访问生产数据。

- 2026-11-23:
  - 为 [AI Feature Flag Rollout Reviewer](ideas/ai-feature-flag-rollout-reviewer.md) 新增可运行的[离线结构校验器](docs/feature-flag-rollout-reviewer-validator.md)、合成 fixture 与 10 个验收测试。
  - 校验器仅接受单环境、可回链的合成/脱敏 review 记录；拒绝环境混用、敏感文本、阶段倒退与“发布成功/可以全量”结论。
  - 新增[中文短帖](content/2026-11-23-feature-flag-rollout-validator.md)；仅运行本地合成测试，未连接或修改任何 flag、监控或生产环境。

- 2026-11-18:
  - 新增完整项目方案 [AI Feature Flag Rollout Reviewer](ideas/ai-feature-flag-rollout-reviewer.md)：把操作者导入的开关快照、灰度计划和摘要观测拆成事实、阻断项、待确认问题和人工动作。
  - 覆盖只读 MVP 边界、模块、JSON 数据结构、8 步实现顺序与 A01–A10 验收标准；默认不读取/修改远程 flag，不接入监控或生产控制面，也不宣布发布成功。
  - 新增[中文短帖](content/2026-11-18-feature-flag-rollout-reviewer.md)；本次是设计文档，未运行灰度、回滚、审批或线上验证。

- 2026-11-11:
  - [CI Failure Evidence Navigator 离线校验器](docs/ci-failure-evidence-validator.md) 已提供零依赖 Node.js 合成事件校验、fixture 与 10 个验收测试；拒绝跨 run 混入、截断日志根因断言、疑似 token、无效 SHA 与自动 rerun/merge 文本。
  - [中文短帖](content/2026-11-11-ci-failure-evidence-validator.md)：CI 失败助手先交证据链，再谈排障建议。
- 2026-11-09:
  - 新增完整项目方案 [AI API Contract Drift Reviewer](ideas/ai-api-contract-drift-reviewer.md)：将两份操作者导入的 API 契约与可选调用清单分成可定位观察、待人工复查项和覆盖未知项
  - 覆盖只读 MVP 边界、模块、JSON 数据结构、8 步实现顺序与 A01–A10 验收标准；默认不拉取私有仓库、不运行 API、不改 SDK 或代码、不宣布兼容性
  - 新增[中文短帖](content/2026-11-09-api-contract-drift-reviewer.md)；本次是设计文档，未导入真实契约、扫描仓库、运行请求、生成代码或验证兼容性

- 2026-11-04:
  - 新增完整项目方案 [AI CI Failure Evidence Navigator](ideas/ai-ci-failure-evidence-navigator.md)：把导入的 CI 失败信息分成可追溯事实、待确认假设与人工检查单
  - 覆盖只读 MVP 边界、模块、JSON 数据结构、7 步实现顺序和 A01–A10 验收标准；默认不自动重跑、不读密钥、不改代码
  - 新增[中文短帖](content/2026-11-04-ci-failure-evidence-navigator.md)；本次是设计文档，未连接 GitHub、导入真实日志、运行 CI 或验证修复

- 2026-10-30:
  - 为 [AI Dependency Upgrade Navigator](examples/dependency-upgrade-navigator/README.md) 新增可运行的离线升级证据记录校验器
  - 合成记录覆盖证据回链、相对路径、未运行检查和退出码一致性；10 个 Node.js 验收测试已通过
  - 新增[中文短帖](content/2026-10-30-dependency-evidence-validator.md)；未扫描、安装、更新任何真实依赖，也未运行真实 CI

- 2026-10-26:
  - 新增完整项目方案 [AI Dependency Upgrade Navigator](ideas/ai-dependency-upgrade-navigator.md)：以证据、未知项、验证清单和回滚单准备一次依赖升级
  - 覆盖用户痛点、只读 MVP 边界、模块、JSON 数据结构、7 步实现顺序和 A01–A10 验收标准
  - 新增[中文短帖](content/2026-10-26-dependency-upgrade-navigator.md)；该方案不是已运行工具，未执行依赖安装、测试、CI、代码修改或 PR 创建

- 2026-09-28:
  - 新增[确定性 Profile Markdown 渲染层](examples/github-profile-fact-layer/src/profile-renderer.mjs)，只接收证据 ID 合格的结构化输出
  - 已知数量冲突会省略仓库描述，Pinned 未核验状态与发布前建议会进入独立 review
  - 17 个 Node.js 自动化测试通过；真实只读运行返回 46 个公开仓库、8 位 followers 和 1 个数量冲突
  - 新增[中文短帖](content/2026-09-28-profile-maker-markdown-review.md)，仍未接入真实模型或写入 GitHub
- 2026-09-23:
  - 为 `AI GitHub Profile Maker` 的生成边界新增[输出 JSON Schema 校验](examples/github-profile-fact-layer/src/output-validator.mjs)
  - A08 现覆盖“首次无效后重试一次”和“两次无效后降级”；未知证据和 Schema 外字段会被拒绝
  - 新增[中文短帖](content/2026-09-23-profile-maker-schema-boundary.md)；此实现没有接入模型供应商、生成 README 或部署
- 2026-09-21:
  - 把 `AI GitHub Profile Maker` 的第一段实现为[可运行事实层](examples/github-profile-fact-layer/README.md)
  - 支持公开资料、仓库分页、README 预筛选、限流分类、提示注入记录和数量冲突检测
  - 10 个 Node.js 自动化测试全部通过；真实只读运行识别到仓库描述 `100+` 与 README `35+` 的冲突
  - 新增[中文短帖](content/2026-09-21-github-profile-maker-fact-layer-code.md)；当前仍无模型、页面、部署或 GitHub 写入能力
- 2026-09-18:
  - 为 `AI GitHub Profile Maker` 新增 [MVP 数据契约与验收样例](docs/ai-github-profile-maker-mvp-contract.md)
  - 补充官方 API 范围、请求预算、事实/推断/建议分层、冲突处理和 10 个验收 fixture
  - 新增 [中文短帖](content/2026-09-18-github-profile-maker-fact-layer.md) 与 [内容索引](content/README.md)
  - 本次仅发布设计文档，尚无可运行实现、测试结果或线上 Demo
- 2026-07-10:
  - 深挖 `AI GitHub Profile Maker`，补充 schema、API、Prompt 和页面流转
  - 深挖 `AI README Generator`，补充 repo context schema、README 输出结构和生成流程
  - 深挖 `AI Commit Assistant`，补充 diff 分析、commit / PR / changelog 输出结构
  - 深挖 `MCP Practice CN`，补充中文教程结构、示例路线和权限设计重点
  - 深挖 `API Agent Builder`，补充 OpenAPI 解析、工具生成和风险分级设计
  - 新增 7 月中文内容计划：[docs/content-plan-july-2026.md](docs/content-plan-july-2026.md)
  - 明确把它作为最适合做成真实 MVP 的旗舰 idea
- 2026-07-07:
  - 新增 5 个详细 idea 页面
  - README 标题从 `100+` 调整为 `35+`
  - 补充周更节奏说明
  - 新增周更记录文档：[docs/weekly-updates.md](docs/weekly-updates.md)

## Weekly Updates

- 2026-12-15:
  - 新增完整项目方案 [AI Architecture Decision Record Reviewer](ideas/ai-architecture-decision-record-reviewer.md)：把操作者导入的 ADR / RFC 与影响清单分为可回查观察、未验证声明、冲突/缺口和默认未批准的人工动作。
  - 覆盖本地导入边界、来源 hash 与段落指针、模块、JSON 数据结构、9 步实现顺序与 A01–A10 验收标准；不读取私有文档、不创建 ADR/审批/PR，也不宣告兼容或通过。
  - 新增[中文短帖](content/2026-12-15-architecture-decision-reviewer.md)；本次为设计文档，未导入真实设计材料、调用模型、创建审批或执行变更。

- 2026-12-14:
  - 为 [AI Feedback-to-Experiment Planner](ideas/ai-feedback-to-experiment-planner.md) 新增[离线记录校验器](docs/feedback-to-experiment-planner-validator.md)、完全合成 fixture 和 10 个验收测试。
  - 强制保留脱敏确认、来源时间窗、主题反证与覆盖未知；拒绝敏感文本、未知引用、未审批实验和无来源的“已验证/提升”结论。
  - 新增[中文短帖](content/2026-12-14-feedback-experiment-validator.md)；仅运行合成数据校验，未导入真实反馈、访问 CRM/客服/埋点或创建实验。

- 2026-12-07:
  - 新增完整项目方案 [AI Feedback-to-Experiment Planner](ideas/ai-feedback-to-experiment-planner.md)：将操作者导入的脱敏反馈分为可回查观察、候选主题、反证/覆盖缺口、可证伪假设和默认未审批的实验草案。
  - 覆盖本地导入边界、PII 门禁、模块、JSON 数据结构、8 步实现顺序与 A01–A10 验收标准；不连接客服、CRM、埋点、A/B 平台或 feature flag。
  - 新增[中文短帖](content/2026-12-07-feedback-to-experiment-planner.md)；本次是设计文档，未导入真实反馈、调用模型、联系用户、创建实验或得到产品指标结论。

## 精选项目

### 1. AI GitHub Profile Maker

输入 GitHub 用户名，AI 自动生成 Profile README、个人定位、Pinned 仓库建议和涨粉计划。

- 难度：中等
- 关键词：GitHub API、LLM、Profile README、个人品牌
- 适合人群：开源作者、求职者、技术博主
- 当前状态：已补充页面流转、结构化 schema、API 设计、Prompt 模块及 [MVP 数据契约](docs/ai-github-profile-maker-mvp-contract.md)，并提供[可运行事实层与 Markdown 导出边界](examples/github-profile-fact-layer/README.md)；完整应用尚未实现
- 详情：[ideas/ai-github-profile-maker.md](ideas/ai-github-profile-maker.md)

### 2. Repo Reader Agent

输入一个 GitHub 仓库地址，AI 帮你读懂项目结构、启动方式、技术栈和核心模块。

- 难度：中等
- 关键词：Repository Analysis、Code Reading、Agent、RAG
- 适合人群：开源学习者、代码审查者、技术写作者
- 详情：[ideas/repo-reader-agent.md](ideas/repo-reader-agent.md)

### 3. AI Code Reviewer

读取 Git diff 或 Pull Request，AI 自动生成代码审查报告，指出风险、坏味道和可改进点。

- 难度：中等偏上
- 关键词：Code Review、GitHub Actions、Diff Analysis、Security
- 适合人群：开发团队、开源维护者、工程效率工具作者
- 详情：[ideas/ai-code-reviewer.md](ideas/ai-code-reviewer.md)

### 4. AI Resume Optimizer

上传简历和目标 JD，AI 分析匹配度、优化项目描述、生成面试准备清单。

- 难度：简单到中等
- 关键词：Resume、JD Matching、Career、LLM App
- 适合人群：求职者、应届生、培训机构、技术博主
- 详情：[ideas/ai-resume-optimizer.md](ideas/ai-resume-optimizer.md)

### 5. Agent Tools Lab

用真实代码讲清楚 AI Agent 如何安全、可控、可扩展地调用工具，并接入 MCP。

- 难度：中等
- 关键词：AI Agent、Tool Calling、MCP、Permission
- 适合人群：AI 应用开发者、Agent 学习者、工程化实践者
- 详情：[ideas/agent-tools-lab.md](ideas/agent-tools-lab.md)

## 每个 Idea 包含什么

每个项目方案都会尽量包含：

- 一句话介绍
- 目标用户
- 真实痛点
- MVP 功能范围
- 推荐技术栈
- 页面 / 模块结构
- 数据结构建议
- 实现步骤
- 可扩展方向
- 简历包装方式
- 开源传播标题

## 如何使用这个仓库

1. 先从精选项目里挑一个你最有兴趣的方向。
2. 根据 MVP 范围做第一版，不要一开始做大平台。
3. 把开发过程写成文章或视频。
4. 项目上线后把反馈沉淀回仓库。
5. 如果某个 idea 反馈好，再升级成独立开源项目。

## 贡献方式

欢迎提交新的 AI 项目创意，但请不要只提交项目名。

请使用模板：[templates/idea-template.md](templates/idea-template.md)

贡献指南：[CONTRIBUTING.md](CONTRIBUTING.md)

一个合格的 idea 至少要说明：

- 谁会用
- 解决什么痛点
- 第一版怎么做
- 为什么值得做

## 推荐 Star 的理由

这个仓库会持续维护：

- 更多可落地 AI 项目方向
- 更完整的 MVP 拆解
- 更适合简历 / 毕设 / 开源作品集的项目方案
- 从 idea 到真实项目的实现案例

## 当前重点维护方向

- 继续把 `35+` ideas 扩展到 `50+`
- 优先补深度，而不是只加标题
- 优先把 `AI GitHub Profile Maker` 从事实层与确定性导出边界推进到真实模型适配器
- 把 `AI README Generator` 补成第二个 GitHub 场景旗舰工具
- 把 `AI Commit Assistant` 补成第三个可 CLI 化的 GitHub 工具
- 每周至少沉淀 1 篇可外发的中文内容

中文短帖索引：[content/README.md](content/README.md)

## Star History

如果这个仓库帮你找到了一个值得做的 AI 项目，欢迎 Star。

## Roadmap

见：[docs/roadmap.md](docs/roadmap.md)

## License

MIT
