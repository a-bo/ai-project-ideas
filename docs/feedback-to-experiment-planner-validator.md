# Feedback-to-Experiment Planner：先校验记录，再讨论实验

[AI Feedback-to-Experiment Planner](../ideas/ai-feedback-to-experiment-planner.md) 的第一段可运行实现，是一个零依赖 Node.js 离线校验器。它不把“几条反馈”变成优先级结论，而是检查一份 review 记录能否交给人审。

- 代码：[validate-feedback-review.mjs](../examples/feedback-to-experiment-planner/validate-feedback-review.mjs)
- 合成 fixture：[feedback.synthetic.json](../examples/feedback-to-experiment-planner/fixtures/feedback.synthetic.json)
- 验收测试：[test.mjs](../examples/feedback-to-experiment-planner/test/test.mjs)

## 输入边界

记录必须有已确认的脱敏标记和来源时间窗。每条反馈须带唯一 ID、渠道、来源指针、收集日期和最小摘录；校验器拒绝邮箱、电话号码、token/cookie 形态，以及带常见敏感参数的 URL。

主题必须回链反馈，同时固定 `coverage_status: "unknown"`。这不是保守的装饰：在没有抽样和人群资料时，工具不能把局部记录伪装成覆盖充分。

假设必须含“如果…那么…”、支持主题和未知项，且状态只能是 `needs_human_review`。实验卡只能是未审批的 `draft`，不能携带“已验证”“指标提升”或“成功发布”结论。

## 本次实际验证

在 Node.js 20 环境中执行了：

```text
VALID_FOR_HUMAN_REVIEW_ONLY feedback_invoice_20261214 / 2 feedback items
10 acceptance tests passed
```

10 项测试覆盖有效合成记录、缺失脱敏确认、邮箱、token URL、重复 ID、未知反馈引用、错误覆盖状态、缺失未知项、非 draft 状态和无来源的提升表述。

## 结论边界

fixture 完全虚构；测试只验证离线数据契约。没有读取真实反馈、CRM、客服系统、埋点或本地业务文件；没有调用模型、联系用户、创建实验、改 feature flag 或得到任何产品指标。
