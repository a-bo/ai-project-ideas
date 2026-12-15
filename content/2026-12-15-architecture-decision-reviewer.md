# 架构决策助手不该替你拍板：先交一份可回查的 review 包

团队写 ADR / RFC 时，最容易丢的往往不是结论，而是结论的来路：

- 这个替代方案到底写在哪？
- “无影响”是验证过，还是还没查？
- 谁需要确认依赖与回退？
- 哪些只是建议，哪些真的已经批准？

我为 [AI Project Ideas](../ideas/ai-architecture-decision-record-reviewer.md) 新增了 **AI Architecture Decision Record Reviewer** 项目方案。

它的第一版只处理操作者明确选择、已脱敏导入的 ADR / RFC 与影响清单，把输出固定分成：

1. 可回到来源段落的观察；
2. 操作者声明但尚未验证的范围；
3. 冲突、缺口和待人工回答的问题；
4. 默认 not_approved 的人工动作。

核心不是“让模型替团队选架构”，而是拒绝把没有 evidence ID 的话包装成结论。比如缺少依赖 owner 或审批引用时，系统只能产出 blocker 和 question，不能写“方案已通过”。

这个方案还定义了 A01–A10：从未确认导入、缺 hash、疑似密钥，到冲突来源、未知覆盖范围和无证据的“已批准”措辞，都必须被拒绝或降级。

当前是设计文档，尚未实现导入器、模型调用、私有文档读取、审批、ADR 创建、代码改动或实际兼容性验证。下一步适合先用完全合成的 ADR 文本实现离线校验器与验收样例。

- 项目方案：[AI Architecture Decision Record Reviewer](../ideas/ai-architecture-decision-record-reviewer.md)
- 适合人群：技术负责人、平台团队、需要把设计讨论变得可审计的开发者
- 开源边界：AI 可以协助整理证据，但批准和执行始终由人负责
