# AI Architecture Decision Record Reviewer

## 一句话

把操作者选择导入的一组 ADR / RFC 文本、变更请求摘要与可选影响清单，整理成一份可回链的架构决策复查包：已观察到的变化、仍缺的依据、待人工回答的问题，以及默认未批准的下一步。

> 这是“把讨论变成可审查材料”的工具，不是自动架构师。MVP 不读取私有仓库或文档平台，不替团队做设计选择，不创建 ADR、工单、审批或代码改动。

## 目标用户

- 维护跨服务接口、平台能力或基础设施的技术负责人
- 需要在评审前汇总多份 ADR / RFC 的开发者
- 希望把“为什么改、影响谁、由谁决定”留成可追溯记录的团队
- 想做工程效率作品集、但不想把 AI 包装成自动审批器的开发者

## 痛点

架构决策常散在 PR 描述、会议纪要、文档评论和聊天记录里。评审时容易出现：

- 只有结论，没有替代方案或拒绝原因；
- “兼容”“已评估”“无影响”无法回到原始材料；
- 多份草案使用同一个术语，却指向不同边界；
- 依赖方、数据迁移、回退条件和决策人缺失；
- 模型把“建议”写成“已经批准”。

这个项目的价值不在生成漂亮的 ADR，而在把导入材料中能定位的事实与必须由人确认的决策明确分开。

## MVP 边界

### 接受的输入

由操作者明确选择、已脱敏的本地文本或结构化导出：

- ADR / RFC 正文与版本标识；
- 变更请求摘要；
- 可选的服务、接口、数据或依赖影响清单；
- 可选的人工补充说明，且必须标为“声明，未验证”。

第一版建议仅支持 UTF-8 Markdown / JSON，并要求每份来源有稳定的 source_id、source_sha256 与段落指针。

### 不做什么

- 不连接 GitHub、Notion、Confluence、Jira、数据库、云账号或生产系统；
- 不抓取仓库、不读取代码、不调用 API、不验证真实兼容性；
- 不生成或合并 PR，不创建审批、工单或 ADR；
- 不把模型摘要升级为“通过”“已决定”“无影响”；
- 不计算成本、性能、可靠性或安全性结论；
- 不处理密钥、访问令牌、真实客户数据或未脱敏内部内容。

## MVP 功能

1. 导入门禁：确认操作者选择、脱敏声明、来源时间窗与 SHA-256；检测疑似 token、连接串和私钥片段。
2. 来源切片：为每个标题、段落、表格行生成稳定指针，不把截断文本当完整依据。
3. 决策要素提取：只从可回链片段抽取问题、候选方案、约束、依赖、风险、回退触发与责任角色。
4. 冲突与缺口检查：标出相同决策键的相反结论、缺失替代方案、没有 owner / approval reference 的高风险项。
5. 影响地图：将操作者导入的影响清单作为“声明范围”，输出已列出与覆盖未知两类，绝不推断未导入系统已安全。
6. 人工复查包：按 observed、declared_unverified、question、blocker、manual_action 分栏，默认 decision_status: not_approved。
7. 可选模型草稿层：模型只能引用已有 evidence ID；未知字段、无引用结论和批准措辞必须被校验器拒绝。

## 模块结构

    selected import
      -> import gate
      -> source slicer + evidence catalog
      -> decision extractor
      -> conflict/gap checker
      -> impact-map normalizer
      -> human-review packet renderer
      -> optional evidence-bound model draft validator

| 模块 | 输入 | 输出 | 关键限制 |
| --- | --- | --- | --- |
| Import Gate | 选中的文件与声明 | 可接受/拒绝原因 | 不自动发现文件 |
| Evidence Catalog | 来源文本 | evidence ID、指针、hash | 不补全截断内容 |
| Decision Extractor | evidence catalog | 观察项 | 每项必须回链 |
| Gap Checker | 观察项 | blocker / question | 不把缺失当否定或通过 |
| Impact Map | 操作者清单 | declared scope / unknown coverage | 不扫描依赖 |
| Review Renderer | 全部结构化记录 | Markdown / JSON 复查包 | 默认未批准 |
| Draft Validator | 可选模型输出 | 通过/拒绝/降级 | 禁止无证据批准结论 |

## 核心数据结构

    {
      "review_id": "adr_review_payments_timeout_20261215",
      "scope": {
        "operator_selected": true,
        "redaction_confirmed": true,
        "source_window": { "start": "2026-12-01", "end": "2026-12-15" },
        "coverage_status": "unknown"
      },
      "sources": [
        {
          "source_id": "ADR-042-v3",
          "kind": "adr_markdown",
          "source_sha256": "lowercase-64-char-sha256",
          "imported_at": "2026-12-15T09:00:00Z"
        }
      ],
      "evidence": [
        {
          "evidence_id": "E-01",
          "source_id": "ADR-042-v3",
          "pointer": "## Alternatives / paragraph 2",
          "text_sha256": "lowercase-64-char-sha256",
          "completeness": "complete"
        }
      ],
      "observations": [
        {
          "observation_id": "O-01",
          "kind": "alternative_listed",
          "evidence_ids": ["E-01"],
          "claim": "two alternatives are listed",
          "status": "observed"
        }
      ],
      "questions": [
        {
          "question_id": "Q-01",
          "prompt": "Which dependency owner confirmed the timeout budget?",
          "reason": "no imported approval reference",
          "evidence_ids": ["E-01"]
        }
      ],
      "decision": {
        "status": "not_approved",
        "approval_reference": null,
        "human_owner": null
      },
      "non_claims": [
        "no compatibility verified",
        "no dependency scan performed",
        "no approval or rollout executed"
      ]
    }

## 页面 / 交互

1. 选择与门禁页：用户选文件、填写脱敏与时间窗；系统只显示本地校验结果。
2. 证据目录页：按来源、指针与完整度浏览，不把模型摘要替代原文。
3. 复查工作台：左侧证据，右侧观察、缺口、问题与影响声明；每条可跳回来源。
4. 导出前检查页：显示无证据结论、冲突、缺少 owner / approval reference 与敏感文本拒绝项。
5. 复查包页：导出 JSON / Markdown；固定标注“供人工复查，未批准”。

## 实现步骤

1. 定义单次 review 的 JSON Schema 与字符串/文件大小上限。
2. 实现离线 Import Gate：选择确认、时间窗、SHA-256、敏感模式拒绝。
3. 对 Markdown / JSON 建立不修改原文的段落指针与 evidence catalog。
4. 用规则先提取标题化的 decision / alternative / constraint / owner 字段；未知字段保持空值。
5. 实现冲突、缺字段和重复 evidence 检查。
6. 渲染固定四栏：事实、声明未验证、问题/阻断、人工动作。
7. 为可选模型输出加“只引用已知 evidence ID”的 Schema 校验、一次重试和确定性降级模板。
8. 用完全合成 ADR 文本写 A01–A10 fixture；通过后才考虑明确授权的本地文件导入。
9. 由人选择是否创建 ADR、修改设计、发起评审或执行任何变更。

## 验收标准

| 编号 | 场景 | 预期 |
| --- | --- | --- |
| A01 | 未勾选操作者选择确认 | 拒绝导入 |
| A02 | 来源缺 SHA-256 或时间窗 | 标为 blocker |
| A03 | 文本含 token / 私钥 / 连接串形态 | 拒绝并不回显敏感片段 |
| A04 | 观察项没有 evidence ID | 拒绝进入 observed |
| A05 | 证据指向截断片段 | 只能标 incomplete，不能做完整性结论 |
| A06 | 两份来源对同一决策给出相反结论 | 输出 conflict，不自动选边 |
| A07 | 影响清单缺依赖范围 | coverage_status 保持 unknown |
| A08 | 缺 owner 或 approval reference | 保持 not_approved 并输出问题 |
| A09 | 模型草稿含“已批准/安全上线”但无证据 | 校验拒绝并降级为人工模板 |
| A10 | 导出复查包 | 保留来源、指针、hash、非结论边界与人工动作 |

## 推荐技术栈

- Node.js 20+：离线导入、hash、Schema 和 CLI
- TypeScript：字段约束与导出类型
- JSON Schema / Ajv：导入与模型草稿验证
- SQLite（可选）：仅存储操作者选择的本地 review 包
- React + Vite（可选）：本地复查工作台

第一阶段可先做零依赖 Node.js 校验器与完全合成 fixture，避免一开始就接入私有文档系统。

## 可扩展方向

- 明确授权后的本地目录选择器，仍维持不上传、不自动发现；
- ADR 版本差异的 evidence-first 比较；
- PR / 变更单链接作为“外部引用”，不自动读取或操作；
- 与 Dependency Upgrade / API Contract Drift / Database Migration Reviewer 共用复查包格式；
- 仅在人工批准后导出 Jira / GitHub Issue 草稿，且永不自动提交。

## 简历包装

> 设计并实现 Evidence-first Architecture Decision Reviewer：以来源 hash、段落指针和状态分层约束 AI 架构摘要，拒绝无依据的批准结论，输出默认未批准的人工复查包。

不要写“自动完成架构评审”或“保证系统兼容”，除非有真实、可复现的评审与运行证据。

## 开源传播标题

- AI 读 ADR 前，先回答：这条结论能回到哪一段原文？
- 架构决策助手不该替你拍板：一个 Evidence-first MVP 方案
- 别把“建议”写成“已批准”：AI 架构 review 的输出边界
