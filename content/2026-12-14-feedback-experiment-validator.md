# 做反馈助手的第一段代码：先拒绝“需求已验证”

我把 [AI Feedback-to-Experiment Planner](../ideas/ai-feedback-to-experiment-planner.md) 从方案推进到了一个可运行但很克制的离线校验器。

它检查的不是“AI 会不会总结”，而是 review 记录有没有资格交给人看：

- 反馈是否已声明脱敏、是否带来源与时间窗；
- 主题能否回链原始反馈，反例和覆盖未知有没有保留；
- 假设是不是可证伪，而不是一句“用户都想要”；
- 实验卡是不是仍然 `draft`；
- 文本里有没有邮箱、token URL，或“已验证、指标提升”这种无来源结论。

这次实际运行了完全合成的两条反馈 fixture 和 10 个验收测试。通过只代表 JSON 结构合格，**不代表**需求成立、实验获批或指标会上升。

代码、fixture 和测试都在：[离线记录校验器](../docs/feedback-to-experiment-planner-validator.md)。下一步才是考虑显式选择的本地文件导入，而且仍应由人决定主题、实验和上线。
