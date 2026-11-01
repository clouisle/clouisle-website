import type { ScenariosPageTranslations } from "../types";

export const zh: ScenariosPageTranslations = {
  eyebrow: "落地场景",
  title: "把 AI 放进真实的工作里",
  intro:
    "AI 的价值不在演示里，而在每天重复发生的事情里。下面这些场景都有对应的产品能力支撑，也都有可以衡量的结果——不是概念，是能上线、能验收的工作方式。",
  problemLabel: "要解决的问题",
  howLabel: "用 Clouisle 怎么落地",
  metricsLabel: "可以衡量的结果",
  scenarios: [
    {
      id: "knowledge-qa",
      title: "内部知识问答",
      problem:
        "资料散落在文档、表格和旧系统里，新人反复问同一个问题，熟手每天花时间找答案。",
      how: [
        "把 PDF、DOCX、XLSX、Markdown 接入知识库",
        "向量与全文混合检索，重排后给出可引用的来源",
        "按团队与权限控制可见范围",
      ],
      metrics: ["首次解决率", "平均查找时长", "重复提问量"],
    },
    {
      id: "support-triage",
      title: "客服与工单分流",
      problem: "工单压在一两个人身上，答案口径不一致，升级路径靠口头约定。",
      how: [
        "智能体结合知识库与工具，先给出有依据的答复",
        "工作流按规则分流，关键节点交人工审批",
        "飞书渠道接入，通知直达处理人",
      ],
      metrics: ["首次响应时间", "自动解决率", "人工升级率"],
    },
    {
      id: "document-review",
      title: "文档处理与审阅",
      problem: "合同、标书、报告靠人工逐份比对，一份要半天，漏项往往在最后一刻才发现。",
      how: [
        "多格式文档解析后进入知识库或工作流",
        "沙箱内执行提取、比对与汇总脚本",
        "人工复核节点留痕，改动可回溯",
      ],
      metrics: ["单份处理时长", "字段抽取准确率", "复核返工率"],
    },
    {
      id: "data-answer",
      title: "数据分析与经营问答",
      problem: "业务问数要排队，数据团队被重复的取数需求占满，口径还经常对不上。",
      how: [
        "只读查询工具连接 PostgreSQL、MySQL、Redis、MongoDB",
        "沙箱执行计算与结果整理",
        "按团队分配模型与配额，权限随角色走",
      ],
      metrics: ["取数排队时长", "自助查询占比", "口径一致性"],
    },
    {
      id: "engineering-ops",
      title: "研发与运维协作",
      problem: "告警处置、变更检查、排障经验留在个人手里，人一换就断档。",
      how: [
        "HTTP 与 MCP 工具连接内部系统",
        "工作流串起告警、检查与审批环节",
        "Skills 从 Git 导入，知识跟着代码走",
      ],
      metrics: ["平均处置时间", "重复操作次数", "交接成本"],
    },
    {
      id: "cross-system",
      title: "跨系统流程自动化",
      problem: "同一份数据在多个系统之间手工搬运，审批链断在邮件和聊天里。",
      how: [
        "工作流编排多步任务与人工节点",
        "工具连接内部 API 与数据库",
        "通知与 API Key 对接现有系统",
      ],
      metrics: ["流程周期", "人工触点数量", "异常处理率"],
    },
  ],
  start: {
    title: "怎么开始",
    steps: [
      {
        title: "选一个高频场景",
        description: "从一个发生频繁、结果可衡量、出错代价可控的流程开始。",
      },
      {
        title: "小范围试点",
        description: "先上线一到两个场景，用真实问题验证检索质量与流程设计。",
      },
      {
        title: "固化再推广",
        description: "把跑通的流程沉淀为模板，再扩展到相邻团队与业务线。",
      },
    ],
  },
  cta: {
    title: "把场景落到你的业务里",
    description: "场景落地与支持可以帮你完成选型、试点与推广，从第一个场景开始。",
    action: "联系我们",
  },
};
