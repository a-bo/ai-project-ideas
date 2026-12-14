# AI Feedback-to-Experiment Planner

## 一句话

把**已脱敏、由操作者导入**的用户反馈整理为可回查的主题、反证、待验证假设和人工审核后的实验卡；它不替产品团队读取生产数据、联系用户或自动上线改动。

## 目标用户

- 在产品、增长或客服团队负责问题归纳的产品经理
- 维护 SaaS、开源工具或开发者产品的独立开发者
- 需要把零散访谈、工单摘要和调研表转换成下一轮验证计划的小团队
- 希望训练“问题证据 → 假设 → 实验”的学生或作品集作者

## 痛点

反馈常被直接压缩成一句“用户想要 X”：来源、原话、样本覆盖和反例随即丢失。团队因此容易把高声量个案当作优先级，或把“准备试验”误写成“需求已经验证”。

这个项目的价值不在于替人决定 roadmap，而是交付一份可审核的反馈包：

- 哪些是来源可定位的观察；
- 哪些只是归纳出的主题；
- 哪些反馈互相矛盾或覆盖不足；
- 哪些假设值得由负责人选择是否进入实验；
- 在批准前绝不把实验卡当成已发布、已验证或已有指标提升。

## MVP 功能

MVP 只处理用户明确选择的本地 JSON/CSV 导出，不接入客服、埋点、CRM、邮件或线上数据库。

1. **导入检查**：要求每条反馈有来源 ID、渠道类型、收集时间范围、脱敏状态和文本；拒绝疑似邮箱、手机号、token、cookie 或原始附件链接。
2. **证据卡**：保留最小必要摘录、来源指针、标签与操作者给出的上下文，不改写成“用户结论”。
3. **主题聚合**：将相近反馈归到候选主题，同时输出未归类项、冲突项和样本覆盖未知项。
4. **假设草案**：把主题转为“如果…那么…”的可证伪假设，每条必须链接支持它的反馈 ID 和至少一个待核查点。
5. **实验卡草案**：提供目标、目标人群、成功/停止信号、最小变更、负责人和人工审批字段；状态默认 `draft`。
6. **审核导出**：生成 Markdown/JSON review 包，明确区分观察、主题、假设、实验草案和未决问题。

### 不做什么

- 不读取或上传真实客服系统、分析平台或生产数据库。
- 不自动发问卷、发邮件、联系用户、创建 A/B 实验或修改 feature flag。
- 不以反馈数量推断用户规模、收入影响、因果关系或优先级。
- 不保存原始身份信息，不把模型生成的归纳当作用户原话。
- 不宣告需求已验证、实验成功、指标提升或可以发布。

## 推荐技术栈

- Node.js 20+ + TypeScript：本地 CLI、schema 与测试
- Zod 或 JSON Schema：导入与导出结构校验
- SQLite / DuckDB：可选的本地脱敏数据暂存；默认可无持久化
- 任意文本嵌入/LLM：只在用户显式配置后辅助候选聚类，输出必须经过结构校验和人工审核
- Markdown：把 review 包带进 GitHub Issue、Notion 或产品评审，不需要远程写权限

## 页面 / 模块结构

```text
feedback-experiment-planner/
├── import-gate/       # 文件选择、脱敏/字段/时间范围检查
├── evidence-ledger/   # feedback_id、来源指针、最小摘录、标签
├── theme-workbench/   # 候选主题、未归类项、冲突与覆盖缺口
├── hypothesis-board/  # 可证伪假设与支持/反证链接
├── experiment-draft/  # 仅 draft 的实验卡和审批字段
├── review-export/     # Markdown/JSON、风险与人工动作
└── policy/            # PII、保留期、禁止远程动作规则
```

## 核心数据结构

```json
{
  "review_id": "feedback_checkout_20261207",
  "scope": {
    "product_area": "checkout",
    "source_window": {"from": "2026-11-01", "to": "2026-11-30"},
    "operator_confirmed_redacted": true
  },
  "feedback": [
    {
      "feedback_id": "fb_001",
      "source_type": "interview_summary",
      "source_pointer": "interviews/2026-11-08#q3",
      "excerpt": "找不到已保存的发票。",
      "collected_at": "2026-11-08",
      "tags": ["invoice", "discoverability"]
    }
  ],
  "themes": [
    {
      "theme_id": "theme_invoice_findability",
      "statement": "部分反馈提到发票入口难找。",
      "supporting_feedback_ids": ["fb_001"],
      "counterexample_feedback_ids": [],
      "coverage_status": "unknown"
    }
  ],
  "hypotheses": [
    {
      "hypothesis_id": "hyp_invoice_entry",
      "if_then": "如果在订单页显示发票入口，那么相关查找困难的反馈可能减少。",
      "supporting_theme_ids": ["theme_invoice_findability"],
      "unknowns": ["未确认该反馈是否代表主要付费人群"],
      "status": "needs_human_review"
    }
  ],
  "experiment_drafts": [
    {
      "experiment_id": "exp_invoice_entry_v1",
      "hypothesis_id": "hyp_invoice_entry",
      "status": "draft",
      "success_signal": "由负责人定义并批准",
      "stop_rule": "由负责人定义并批准",
      "approval_ref": null
    }
  ]
}
```

这里的 `coverage_status: "unknown"` 和 `status: "draft"` 很重要：它们阻止工具把有限样本伪装成结论，或把草案伪装成已执行实验。

## 实现步骤

1. 定义单文件导入契约：来源 ID、时间范围、脱敏确认和允许的渠道类型。
2. 实现敏感文本拦截、字段校验和本地删除提示；失败时不进入聚类。
3. 构建不可变的 evidence ledger，所有后续对象只能引用 `feedback_id`。
4. 用确定性规则先做主题候选；若接入模型，只允许输出候选分组和解释，不允许生成事实。
5. 为每个主题记录支持、反证、未归类反馈和覆盖未知项。
6. 把主题转换为可证伪假设；缺少来源或未知项时阻止生成实验卡。
7. 生成默认 `draft` 的实验卡和 Markdown review 包，不调用任何远程 API。
8. 为导入、PII 拒绝、冲突反馈、覆盖未知、未审批导出和“成功”措辞分别写验收测试。

## 验收标准

- A01：缺失 `feedback_id`、来源指针、时间范围或脱敏确认的导入必须拒绝。
- A02：疑似邮箱、手机号、token、cookie、完整 URL 参数或原始附件链接必须阻断并提示人工处理。
- A03：每个主题都能回链至少一条 `feedback_id`；没有证据的主题不可导出。
- A04：冲突反馈必须同时保留，不能静默合并成单一结论。
- A05：样本量、用户分层或渠道覆盖未知时必须显式标记 `unknown`。
- A06：假设必须包含支持主题与至少一个可证伪/待核查字段。
- A07：实验卡在人工批准前只能是 `draft`，不得生成远程动作。
- A08：Markdown review 要分栏展示观察、主题、假设、草案和未决问题。
- A09：输出中出现“已验证”“提升”“成功发布”等无来源结论时必须拒绝。
- A10：删除本地导入文件后，导出包仍不得包含被禁止的身份信息或原文附件地址。

## 可扩展方向

- 加入由操作者手动映射的反馈渠道与用户分层，但仍只处理脱敏导入。
- 支持双人审核和审计日志，记录谁批准了哪张实验卡。
- 为研究团队加入采样计划模板，先补覆盖缺口再讨论优先级。
- 在获得明确授权后，制作**只生成待复制**的问卷、访谈提纲或实验配置草稿；永不自动发送或提交。

## 简历包装

> 设计并实现一个本地优先的 AI Feedback-to-Experiment Planner：将脱敏用户反馈转换为可回链主题、可证伪假设和默认未审批的实验草案，并用 PII 门禁、反证记录和覆盖未知状态防止 AI 将零散反馈误写成产品结论。

## 开源传播标题

- 《别让 AI 把三条反馈写成“用户都想要”：一个反馈到实验的可审计 MVP》
- 《产品反馈助手的边界：主题、假设和实验草案为什么必须分开》
- 《我会让 AI 归类反馈，但不会让它替我宣布需求已验证》

## 当前状态

2026-12-14 已新增[离线记录校验器](../docs/feedback-to-experiment-planner-validator.md)、完全合成 fixture 与 10 个验收测试。它只检查 JSON review 记录的脱敏、来源回链、反证/覆盖未知、假设和 `draft` 边界；不导入真实反馈或创建实验。

本文是可实施的项目设计，不是已运行应用。尚未导入真实反馈、调用模型、连接客服/CRM/埋点系统、联系用户、创建实验、修改 feature flag，或得到任何产品指标结论。