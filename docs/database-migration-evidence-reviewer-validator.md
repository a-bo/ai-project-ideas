# Database Migration Evidence Reviewer：合成记录校验器

> 面向计划中的 [AI Database Migration Evidence Reviewer](../ideas/ai-database-migration-evidence-reviewer.md)。这是一个 Node.js 20+ 零依赖示例：仅校验完全合成或已脱敏的单环境 review 记录结构，输出只可用于人工复查。

## 它解决什么

迁移 review 常把“有一条变更说明”“演练记录存在”和“已经可以执行”混在一起。本校验器把它们限制为可追溯字段：

- 变更意图、schema 摘要、演练和回退准备都要连接已声明的 evidence ID。
- schema 对象必须携带来源快照，并显式声明不包含可执行 SQL。
- 演练只能标为 `recorded_not_decided`；它是记录，不是通过结论。
- 演练环境必须等于目标环境；缺回退触发、责任角色或人工审批引用即拒绝。
- 拒绝疑似凭证、连接串、绝对路径和“迁移完成/可以执行”类完成性措辞。

## 运行（只处理合成 fixture）

```bash
node examples/database-migration-evidence-reviewer/validate-migration-evidence.mjs \
  examples/database-migration-evidence-reviewer/fixtures/migration.synthetic.json
node examples/database-migration-evidence-reviewer/test/test.mjs
```

预期输出：

```text
VALID_FOR_HUMAN_REVIEW_ONLY dmr_orders_status_staging_20261130 / staging / 4 evidence items
10 acceptance tests passed
```

## A01–A10 覆盖

| 编号 | 校验点 | 结果 |
| --- | --- | --- |
| A01 | 完整单环境记录 | 接受 |
| A02 | 演练环境不同 | 拒绝 |
| A03 | schema 无来源快照 | 拒绝 |
| A04 | 含可执行 SQL 标记 | 拒绝 |
| A05 | 非小写 SHA-256 | 拒绝 |
| A06 | 未知 evidence ID | 拒绝 |
| A07 | 将演练标为 passed | 拒绝 |
| A08 | 回退责任角色缺失 | 拒绝 |
| A09 | “迁移完成”结论 | 拒绝 |
| A10 | 重复 evidence ID | 拒绝 |

## 证据边界

本次仅运行了随仓库提交的合成 JSON fixture 与本地 Node.js 测试。没有连接数据库、读取真实 schema、导入 SQL、生成或执行 SQL、创建备份、演练迁移/回退、访问生产数据或凭证。校验通过不代表迁移安全、可执行或已完成；这些结论及所有外部操作仍需人工负责。