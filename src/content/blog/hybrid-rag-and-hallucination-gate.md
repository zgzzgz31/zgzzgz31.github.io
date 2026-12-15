---
title: "混合 RAG 与四信号幻觉治理：让智能问答学会“有据才答”"
description: "单路向量检索为何总在型号、编号与专有名词上翻车？复盘 BGE-M3 + BM25 + RRF 混合召回、Reranker 精排与四信号置信度闸门的完整工程链路。"
pubDate: 2026-12-09
category: "AI 应用"
tags: ["RAG", "BGE-M3", "Reranker", "Milvus", "Hallucination"]
readingTime: "11 分钟"
featured: true
accent: "orange"
coverKey: "rag-agent"
---

## 为什么单路向量检索在真实业务里不够用？

在 Demo 阶段，把文档切块写进向量库、用 Cosine Similarity 捞出 Top-K 似乎已经能回答大多数“语义相近”的问题。但一进入真实场景，单路语义检索很快会暴露出两类硬伤：

- **精确标识符失敏**：面对订单前缀、错误码（例如 `ERR-4092`）、专有协议字段时，稠密向量倾向于寻找“上下文长相相似”的句子，反而漏掉唯一包含该编号的段落。
- **语义漂移与高分误导**：长文本切片混入无关背景句后，向量距离依然可能靠前，导致模型拿到“似是而非”的上下文后自信地编造结论。

> 经验法则：检索层漏召回，生成层就会补脑；想要压低幻觉，第一道防线永远在召回与精排，而不是靠最后一段 System Prompt 反复叮嘱“请不要编造”。

## 混合召回与 RRF 名次融合

更稳妥的做法是让**稠密语义（BGE-M3）**与**稀疏字面匹配（BM25）**并行召回，再用倒数排名融合（Reciprocal Rank Fusion, RRF）消除不同打分尺度之间的不可比性：

```python
def rrf_fuse(dense_hits: list[str], sparse_hits: list[str], k: int = 60, top_n: int = 20) -> list[str]:
    """将语义召回与 BM25 关键词召回按名次融合，避免分数分布不一致。"""
    scores: dict[str, float] = {}
    for rank, doc_id in enumerate(dense_hits, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    for rank, doc_id in enumerate(sparse_hits, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)

    ranked = sorted(scores.items(), key=lambda item: item[1], reverse=True)
    return [doc_id for doc_id, _ in ranked[:top_n]]
```

融合后的候选池（如 Top-20）再交由 **Cross-Encoder（BGE-Reranker）** 做细粒度交叉打分，只把真正紧扣当前提问意图的 Top-5 段落送入后续链路。

### 两级四信号置信度幻觉闸门

哪怕做完精排，知识库本身仍可能存在**“完全没收录”**的空白问题。因此，在模型组织最终回复之前，我增加了一套“**第一级三信号硬门控 + 第二级 LLM Self-Check**”的两级四信号置信度闸门：

1. **精排最高分与断崖差（第一级）**：Top-1 分数是否越过及格线，且与后续噪声切片拉开了合理差距。
2. **关键词与实体覆盖率（第一级）**：问题中的关键实体或规则编号，是否真实出现在召回证据文本里。
3. **多意图状态一致性（第一级）**：前置状态机识别出的意图，与命中文档的所属域标签是否一致。
4. **LLM Self-Check 充分性复核（第二级）**：三信号合取放行后，再由 Pydantic 严格约束的二次复核节点确认证据充分；任一级不通过即立刻拒答转人工，并写入低置信待审池。

## 数据飞轮与迭代对比

把线下评测集与线上被闸门拦下的问题连成飞轮后，整个系统的演进变得非常清晰：

| 方案阶段 | 检索策略 | 拒答机制 | 典型问题 |
| :--- | :--- | :--- | :--- |
| 阶段一：基线 | 单路向量 Top-5 | 仅靠 Prompt 约束 | 专有名词漏召回，偶尔自信编造 |
| 阶段二：混合精排 | BGE-M3 + BM25 + RRF + Reranker | 固定阈值截断 | 召回大幅提升，但模糊提问仍会误答 |
| 阶段三：闸门闭环 | 混合精排 + 实体校验 | 四信号加权置信度闸门 | 误放率近乎归零，未命中样本自动沉淀入库 |

**真正的可靠性，不是强迫模型回答每一个问题，而是让系统清楚自己何时“证据足够”、何时应当安静停下。**

> 完整工程源码已开源：GitHub 仓库 [zgzzgz31/ecommerce-aftersales-agent](https://github.com/zgzzgz31/ecommerce-aftersales-agent) · 查看架构与评测数据见 [ResolveFlow 项目拆解](/projects/rag-service-agent)。
