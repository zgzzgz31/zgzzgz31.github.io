---
title: "用 LangGraph 给 Agent 装上护栏：确定性状态机与分层上下文实践"
description: "为什么高风险场景不能把控制权完全交给自由循环的 ReAct？记录用 LangGraph 编排确定性分流状态机、三层上下文压缩与 MCP 接入的实战经验。"
pubDate: 2026-12-05
category: "AI 应用"
tags: ["LangGraph", "AI Agents", "MCP", "Langfuse", "Context"]
readingTime: "10 分钟"
featured: true
accent: "purple"
coverKey: "agentic-canvas"
---

## 自由循环 ReAct 的隐性代价

在通用个人助手里，让模型自己决定“先思考、再选工具、循环直到满意为止”非常灵活。但一旦进入**带有明确合规约束、状态流转或不可逆操作**的业务流程，自由 ReAct 循环往往会暴露出三个隐患：

- **跳过必经步骤**：模型可能直接根据历史经验口头答复，跳过核对订单状态或校验权限的前置接口。
- **工具调用雪崩**：面对模糊输入反复尝试错误参数，拉高 P95 延迟与 Token 消耗。
- **排障难以复现**：每次运行的推理路径都在漂移，出现故障时很难像传统后端那样精准定位断点。

## Workflow + Agent 混合状态机设计

更好的工程平衡点是：**用确定性的图结构管住“流程骨架”，只把局部的“语义理解与回复组织”交给模型节点**。借助 LangGraph 的强类型 State 与条件边，可以把原本不确定的多意图对话收敛为清晰的有向图：

```python
from typing import Literal, TypedDict
from langgraph.graph import StateGraph, END

class ServiceState(TypedDict):
    user_query: str
    intent: str
    evidence_ready: bool
    confidence: float
    reply: str

def route_after_gate(state: ServiceState) -> Literal["generate_reply", "handoff_human"]:
    if state["evidence_ready"] and state["confidence"] >= 0.72:
        return "generate_reply"
    return "handoff_human"

builder = StateGraph(ServiceState)
# 节点顺序固定：意图识别 -> 必经业务取数 -> 混合检索与置信度闸门
builder.add_conditional_edges("confidence_gate", route_after_gate, {
    "generate_reply": "generate_reply",
    "handoff_human": "handoff_human",
})
builder.add_edge("generate_reply", END)
builder.add_edge("handoff_human", END)
```

> 核心思想：工具执行的“先后顺序”不应该由模型每次临场发挥猜出来，而应该由架构师写进状态机的有向边里。

### 三层上下文管理与长对话保真

多轮对话和多次工具调用很容易把上下文塞满冗余 JSON，稀释真正关键的约束信息。我把上下文拆成三层协同维护：

1. **近期工作窗口**：完整保留最近几轮原始对话与当前节点的有效证据，确保即时指代（如“那第二个呢”）不丢失。
2. **异步分段摘要**：当历史轮次超过阈值时，后台异步将早期对话压缩为结构化事实摘要，不阻塞当前首字响应速度。
3. **工具结果裁剪**：只把外部 API 返回的必要字段注入 Prompt，剥离冗长元数据与重复调试字段，显著提升关键信息留存率。

## MCP 协议与 Langfuse 可观测性

在工具扩展上，采用 **MCP（Model Context Protocol）** 将业务查询能力封装为标准工具契约，使状态机节点与底层接口彻底解耦；同时在每次图执行流中接入 **Langfuse Trace**，完整记录每个节点的耗时、召回分值、Token 成本与闸门决策，让每一次线上波动都有清晰的调用链可查。

> 完整工程源码已开源：GitHub 仓库 [zgzzgz31/ecommerce-aftersales-agent](https://github.com/zgzzgz31/ecommerce-aftersales-agent) · 查看状态机图谱与评测拆解见 [ResolveFlow 项目拆解](/projects/rag-service-agent)。
