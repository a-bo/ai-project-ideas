# 数据库迁移 review 的第一段代码：先验证“证据能不能被审”

“有演练记录”不等于“迁移可以执行”。

我把 [AI Database Migration Evidence Reviewer](../ideas/ai-database-migration-evidence-reviewer.md) 的第一段实现限制得很窄：一个 Node.js 离线校验器，只接收完全合成或脱敏的单环境 JSON。

它会要求变更意图、schema 快照、演练与回退准备都能回链到 evidence ID；拒绝跨环境、未知证据、无快照、可执行 SQL 标记、疑似连接串和“迁移完成”这类越界结论。

随附的合成 fixture 已运行通过：

```text
VALID_FOR_HUMAN_REVIEW_ONLY dmr_orders_status_staging_20261130 / staging / 4 evidence items
10 acceptance tests passed
```

实现与 A01–A10 说明见：[合成记录校验器](../docs/database-migration-evidence-reviewer-validator.md)。

边界同样重要：这里没有连接任何数据库，没有执行 SQL、备份、迁移或回退。它验证的是“交给人审的记录是否自洽”，不是数据库安全结论。