---
title: "ResolveFlow"
subtitle: "电商售后智能客服 Agent & 混合 RAG 系统（ecommerce-aftersales-agent）"
description: "面向电商售后场景的高可靠智能客服与知识运营系统。采用确定性 Workflow + 有界 ReAct Agent 混合编排，打通 BGE-M3 + BM25 混合检索、两级拒答门控、LangGraph interrupt 人工审批（HITL）、三层动态记忆与闭环数据飞轮。"
year: "2026"
category: "AI 实验"
status: "开源"
featured: true
accent: "orange"
stickyNote: "必经步骤交给状态机，证据不足宁可拒答转人工，也绝不胡乱承诺。"
metrics:
  - label: "混合 Recall@5"
    value: "95.3%"
  - label: "未知拒答率"
    value: "100%"
  - label: "主题 Micro-F1"
    value: "97.25%"
stack: ["Python", "FastAPI / SSE", "LangGraph", "Milvus 3.0", "BGE-M3 / Reranker", "MCP", "Langfuse", "PyTorch / RoBERTa", "Docker"]
visualKey: "rag-agent"
repoUrl: "https://github.com/zgzzgz31/ecommerce-aftersales-agent"
order: 1
---

## 为什么采用 Workflow + 有界 ReAct 混合编排？

在真实电商售后场景中，如果让大模型自由决定工具调用顺序，很容易出现“没查订单就答应退款”或“政策尚未检索就开始脑补”的高风险错误。本项目（开源仓库：[ecommerce-aftersales-agent](https://github.com/zgzzgz31/ecommerce-aftersales-agent)）选择了一条更稳妥的混合编排路径：

- **8 类意图 → 6 路条件分流**：通过 Fast-Path 规则与 LLM JSON 兜底（`< 0.70` 降级）收敛意图入口，把鉴权、订单槽位校验、售后政策检索等必经步骤固定在 LangGraph 节点中。
- **有界 ReAct + HITL 工单审批**：仅在证据校验放行后进入 `agent_node`（限制 `≤4` 步 / `6k` Token，带重复工具调用拦截），涉及售后工单与退货等写操作时，通过 LangGraph `interrupt` 触发人工确认卡片。
- **MCP 工具解耦**：将物流查询（`9101`）与售后工单（`9102`）封装为独立 Streamable HTTP MCP Server，与主状态机解耦协作。

![系统整体架构图：LangGraph 混合编排、Milvus 3.0 混合检索与 MCP 服务](../../assets/projects/ecommerce-aftersales-agent/architecture-overview.png)

## 混合检索与两级幻觉治理

1. **Milvus 3.0 混合召回与精排**：针对专有名词与商品型号失敏问题，同时触发 `BAAI/bge-m3` 语义检索与 BM25 稀疏检索，经 RRF 名次融合后交给 `BAAI/bge-reranker-v2-m3` 精排。在 68 题线上知识库排查中，`hybrid` 策略达到 **95.3% Recall@5**；在 50 题五桶基准集上，`hybrid_rerank` 实现 **100.0%** 未知问题拒答率（Unknown Refusal）。
2. **两级拒答门控**：生成回复前先执行三信号合取门控，再经 Pydantic 严格约束的 LLM Self-Check 复核证据充分性；一旦不足立即进入拒答兜底，并将问题写入低置信待审池。

## 界面与知识运营台预览

![智能客服三栏工作台：状态胶囊、引用溯源与 HITL 工单确认卡片](../../assets/projects/ecommerce-aftersales-agent/ui-chat-preview.png)

![知识运营审核台：低置信待审队列、RoBERTa 17 类主题缺口分布与成本趋势](../../assets/projects/ecommerce-aftersales-agent/ui-ops-console.png)

## 三层动态记忆与闭环数据飞轮

- **双视图三层上下文管理**：`ContextManager` 在不改写数据库原始消息的前提下，投影 `history_ctx` 与 `model_ctx` 双视图（完整近期轮窗口 / 半压缩工具结果裁剪 / 异步分段摘要），后台加锁生成摘要且不阻塞前台 SSE 首字输出。
- **持久化 Worker 与 17 类主题分类**：后台租约 Worker 自动归并线上拒答与点踩样本回流知识运营审核台；`topic_training/` 基于 `hfl/chinese-roberta-wwm-ext` 微调 17 类多标签分类器并导出至 CPU 推理服务，在独立测试集上取得 **Macro-F1 97.14% / Micro-F1 97.25%**（Exact Match 95.65%）。

![三层动态上下文记忆与闭环数据飞轮机制图](../../assets/projects/ecommerce-aftersales-agent/memory-and-flywheel.png)

## 开源仓库与文档入口

- GitHub 主仓库：[zgzzgz31/ecommerce-aftersales-agent](https://github.com/zgzzgz31/ecommerce-aftersales-agent)
- [用户使用指南（USER_GUIDE.md）](https://github.com/zgzzgz31/ecommerce-aftersales-agent/blob/main/docs/USER_GUIDE.md)
- [知识运营台使用说明](https://github.com/zgzzgz31/ecommerce-aftersales-agent/blob/main/docs/%E7%9F%A5%E8%AF%86%E8%BF%90%E8%90%A5%E5%8F%B0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E.md)
- [检索与生成评测基准报告（ch04/latest.md）](https://github.com/zgzzgz31/ecommerce-aftersales-agent/blob/main/reports/ch04/latest.md)
