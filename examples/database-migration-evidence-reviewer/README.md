# Database Migration Evidence Reviewer validator

Node.js 20+ 零依赖示例，只验证完全合成或已脱敏的单环境迁移 review 记录结构。

```bash
node validate-migration-evidence.mjs fixtures/migration.synthetic.json
node test/test.mjs
```

通过只表示记录结构可交给人工复查；不表示 SQL 正确、数据库可用、备份有效或迁移可以执行。
