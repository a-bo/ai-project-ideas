# Feedback-to-Experiment Planner：离线记录校验器

这是 [AI Feedback-to-Experiment Planner](../../ideas/ai-feedback-to-experiment-planner.md) 的最小可运行边界。它只校验操作者准备的、完全合成或已脱敏的 JSON 记录；不读取客服、CRM、分析平台、文件夹或网络资源。

## 运行

需要 Node.js 20+：

```bash
node validate-feedback-review.mjs fixtures/feedback.synthetic.json
node test/test.mjs
```

已包含的 fixture 是虚构的两条发票入口反馈。它不代表真实用户、需求、样本量、实验或业务结论。

## 会校验什么

- 明确的时间窗口与操作者脱敏确认；
- 每条反馈的唯一 ID、来源指针、渠道、时间和最小摘录；
- 邮箱、电话号码、token/cookie 字样和带常见敏感查询参数的 URL；
- 主题到反馈、假设到主题、实验草案到假设的可追溯引用；
- 主题的 `coverage_status: "unknown"`、反证引用和假设的未知项；
- 未批准的 `draft` 实验卡，以及“已验证/指标提升/成功发布”等无来源结论。

## 边界

通过校验只说明这份 JSON 符合离线 review 结构，**不**说明反馈已被导入、主题正确、需求已验证、实验被批准、指标会提升或可以发布。校验器不发送问卷、不联系用户、不创建实验、不修改 feature flag，也不存储任何输入。
