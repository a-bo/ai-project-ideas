# Developer Tools

面向开发者的 AI 工具最适合 GitHub 增长，因为目标用户就在 GitHub 上，传播链路短，容易被 Star 和 Fork。

## 1. AI GitHub Profile Maker

输入 GitHub 用户名，AI 自动生成 Profile README、个人定位、Pinned 仓库建议和涨粉计划。

详情：[ai-github-profile-maker.md](ai-github-profile-maker.md)

## 2. Repo Reader Agent

输入一个 GitHub 仓库地址，AI 帮你读懂项目结构、启动方式、技术栈和核心模块。

详情：[repo-reader-agent.md](repo-reader-agent.md)

## 3. AI Code Reviewer

读取 Git diff 或 Pull Request，AI 自动生成代码审查报告，指出风险、坏味道和可改进点。

详情：[ai-code-reviewer.md](ai-code-reviewer.md)

## 4. AI README Generator

根据仓库代码、目录结构和 package/go.mod 等配置，自动生成高质量 README。

详情：[ai-readme-generator.md](ai-readme-generator.md)

## 5. AI Commit Assistant

根据 git diff 自动生成规范 Commit Message、变更摘要和 Release Note。

详情：[ai-commit-assistant.md](ai-commit-assistant.md)

## 6. AI OSS Issue Triage Copilot

自动分析 GitHub Issues，识别重复问题、建议标签和优先级，并帮维护者起草回复。

详情：[ai-oss-issue-triage-copilot.md](ai-oss-issue-triage-copilot.md)

## 7. AI API Changelog Translator

把 API 更新日志自动翻译成开发者能直接执行的升级说明、风险提醒和迁移步骤。

详情：[ai-api-changelog-translator.md](ai-api-changelog-translator.md)

## 8. AI Dependency Upgrade Navigator

把依赖升级拆成可审计的证据、待确认项、验证清单和回滚单；MVP 只读，不自动修改依赖或代码。

详情：[ai-dependency-upgrade-navigator.md](ai-dependency-upgrade-navigator.md)

## 9. AI CI Failure Evidence Navigator

把导入的 CI 运行、job/step 摘要和日志片段整理成可审计的事实、假设与人工动作；MVP 不自动重跑、不改代码。

详情：[ai-ci-failure-evidence-navigator.md](ai-ci-failure-evidence-navigator.md)

## 10. AI API Contract Drift Reviewer

把两份由操作者导入的 API 契约和可选调用清单拆成可定位的观察、待人工复查项与覆盖未知项；MVP 不拉取私有数据、不改代码、不宣布兼容性。

详情：[ai-api-contract-drift-reviewer.md](ai-api-contract-drift-reviewer.md)

## 11. AI Feature Flag Rollout Reviewer

把操作者导出的开关配置、灰度阶段与摘要观测拆成可回查事实、阻断项、待确认问题和人工动作；MVP 不连接远程 flag、监控或生产控制面。

详情：[ai-feature-flag-rollout-reviewer.md](ai-feature-flag-rollout-reviewer.md)

## 12. AI Database Migration Evidence Reviewer

把本地导入的迁移意图、schema 摘要、影响清单、演练与回退准备拆成可回查事实、阻断项、待人工确认问题和人工动作；MVP 不连接数据库、不执行 SQL。

详情：[ai-database-migration-evidence-reviewer.md](ai-database-migration-evidence-reviewer.md)

## 13. AI Architecture Decision Record Reviewer

把操作者导入的 ADR / RFC、变更摘要和影响清单整理为 evidence-first 的人工复查包；MVP 不读取私有文档、不替人批准决策或执行变更。

详情：[ai-architecture-decision-record-reviewer.md](ai-architecture-decision-record-reviewer.md)
