---
title: "面向垂直场景的 LoRA 微调与 ONNX 轻量化部署笔记"
description: "何时该用 Prompt，何时必须上 LoRA？整理垂直指令解析微调、RoBERTa 多标签阈值定标以及导出 ONNX Runtime 轻量推理的关键细节。"
pubDate: 2026-11-26
category: "AI 应用"
tags: ["LoRA", "PyTorch", "ONNX", "Qwen", "RoBERTa"]
readingTime: "9 分钟"
featured: false
accent: "blue"
coverKey: "eval-bench"
---

## 别急着微调：先分清“知识问题”还是“格式与对齐问题”

团队接手大模型项目时，最常见的误区是一上来就想微调全量知识。其实绝大多数事实性问答应该交给 **RAG 检索**去动态更新；真正需要 **LoRA 微调**介入的，往往是下面两类场景：

- **高频结构化指令解析**：需要模型在强约束 JSON Schema 下稳定输出 Function Calling 参数，且包含大量行业缩写与非标准口语映射。
- **旁路轻量判别任务**：例如给线上未命中问题自动打上十余类精细主题标签，直接用 8B/70B 大模型做旁路分类既慢又贵，不如用轻量编码器（如 RoBERTa）微调后本地毫秒级运行。

## LoRA 训练与难负样本构造

在微调私有指令集时，决定最终效果上限的往往不是学习率调参，而是**训练数据的边界密度**：

1. **真实口语扰动**：把同义缩写、倒装句和常见谐音错字按比例混入训练集，防止模型只在“书面语模板”上过拟合。
2. **拒答与边界负样本**：专门构造“长得像控制指令但缺少关键参数或越权”的负样本，教模型在信息残缺时主动触发追问或拒答字段。
3. **严格验证 JSON 合法率**：每次 Checkpoint 不仅看 Loss 下降，更要在独立验证集上同时卡住**解析合法率**与**核心参数准确率**。

### RoBERTa 多标签阈值定标与 ONNX 导出

对于旁路多标签主题分类，默认统一使用 `0.5` 阈值往往会让稀疏类别的召回偏低。可以在验证集上针对每个类别独立扫描 F1 最优阈值，然后把模型导出为 ONNX 进行轻量化推理：

```python
import torch

model.eval()
dummy_ids = torch.ones((1, 128), dtype=torch.long)
dummy_mask = torch.ones((1, 128), dtype=torch.long)

torch.onnx.export(
    model,
    (dummy_ids, dummy_mask),
    "topic_classifier.onnx",
    input_names=["input_ids", "attention_mask"],
    output_names=["logits"],
    dynamic_axes={"input_ids": {0: "batch"}, "attention_mask": {0: "batch"}},
    opset_version=17,
)
```

> 经验总结：主链路用大模型保证复杂语义泛化，旁路分类、端点检测和路由用微调后的小模型 + ONNX 扛住高并发低延迟，才是最经济实用的工程组合。
