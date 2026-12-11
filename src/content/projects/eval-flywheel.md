---
title: "EvalFlywheel"
subtitle: "RAG / Agent 离线分层评测与知识缺口诊断套件"
description: "把提示词和检索调优从盲猜抽卡变成可量化回归工程：覆盖五桶分层评估集、召回/幻觉双轨指标追踪，以及基于 ONNX 轻量分类器的知识缺口分布洞察。"
year: "2026"
category: "开源工具"
status: "开源"
featured: true
accent: "purple"
stickyNote: "没有评测集的 Prompt 调优，本质上都是在蒙眼抽卡。"
metrics:
  - label: "评估结构"
    value: "5 桶分层"
  - label: "推理部署"
    value: "ONNX"
  - label: "主题 F1"
    value: "97.25%"
stack: ["Python", "PyTorch", "RoBERTa", "ONNX Runtime", "Langfuse", "SQLite"]
visualKey: "eval-bench"
repoUrl: "https://github.com/zgzzgz31/ecommerce-aftersales-agent"
order: 3
---

## 为什么单独抽出一套评测与飞轮套件？

在做多路检索与 Agent 编排时，很多改动表面上修好了某个坏例子，却在未知角落悄悄拉低了拒答边界或召回精度。**EvalFlywheel** 用来充当每一次架构改动前的“安全护栏”。

### 核心能力

1. **五桶分层评估集**：按常见问答、多跳关联、模糊意图、拒答边界与对抗干扰五个维度组织测试集，确保指标不被简单样本稀释。
2. **检索与生成解耦度量**：独立记录 Recall@K、MRR、证据覆盖度、人工复核幻觉率与误拦率，一眼分辨问题究竟出在切片检索还是模型生成。
3. **ONNX 轻量主题归因**：导出经阈值定标的 RoBERTa 多标签分类模型至 ONNX Runtime，低开销分析线上未命中问题的主题分布，直接反哺知识库补齐优先级。
