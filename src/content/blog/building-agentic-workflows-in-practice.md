---
title: "从聊天框到画布：构建可控的 Agentic 工作流"
description: "当我们不再把 AI 塞进单一的对话框，而是拆分为可预览、可中断、可评测的画布节点时，工程实践会发生什么变化。"
pubDate: 2026-11-18
category: "AI 应用"
tags: ["AI Agents", "Workflow", "Eval", "TypeScript"]
readingTime: "10 分钟"
featured: true
accent: "orange"
coverKey: "agentic-canvas"
---

## 为什么长对话总会失控？

过去两年，大多数 AI 应用都在复用同一种界面范式：**左侧历史列表 + 右侧无限向下滚动的聊天气泡**。这种模式在自由问答时非常直观，但一旦进入真实的研发、创作或数据分析任务，它很快会暴露出三个结构性问题：

- **上下文污染**：前几轮试错残留的废话和错误代码，会持续拉低后续推理的注意力信噪比。
- **中间状态不可见**：当 Agent 连续调用 5 个工具后输出错误结果，用户很难定位究竟是第几步的输入假设出了偏差。
- **局部修改成本高**：为了改掉结果里的一个小字段，不得不重新发一句自然语言提示词，结果模型顺带把原本正确的部分也改坏了。

## 把工作流拆成“状态机 + 画布卡片”

在重构我的实验项目 **EvalFlywheel** 时，我把单线程对话拆成了显式的有向步骤节点。每个节点只接收严格定义的 Zod Schema 输入，产出一个可视化的中间卡片：

```ts
import { z } from 'zod';

export const StepOutputSchema = z.object({
  summary: z.string().max(160),
  confidence: z.number().min(0).max(1),
  artifacts: z.array(
    z.object({
      kind: z.enum(['markdown', 'json', 'diff']),
      title: z.string(),
      content: z.string(),
    })
  ),
  needsHumanReview: z.boolean(),
});

export type StepOutput = z.infer<typeof StepOutputSchema>;
```

这样做最大的好处是：**人类永远可以像在 Figma 画布里选中一张卡片那样，直接编辑某一环的输出并从该节点重新向下执行**，而不必重头来过。

### 评测（Eval）必须先于提示词微调

在没有自动化评测之前，调 Prompt 往往是一种玄学——改好了 Case A，却悄悄弄坏了 Case B。我总结了一套轻量级本地评测闭环：

1. **收集真实失败样本**：只要线上一旦出现幻觉或格式崩坏，立刻脱敏写入 `fixtures/` 目录。
2. **区分确定性与语义断言**：JSON Schema 校验、引用链接存在性用代码直接硬断言；文风和完整度再交给小模型做成对比较（Pairwise Judge）。
3. **追踪延迟与 Token 预算**：每次改动跑完评测后，同时输出准确率变化与 P95 耗时。

> 经验法则：如果一个复杂任务可以用“3 个确定性脚本 + 1 次聚焦的模型调用”解决，就永远不要把它交给一个自由循环 10 轮的自主 Agent。

## 结语

AI 应用下一阶段的竞争，不再是“谁接入了最新的模型 API”，而是**谁能把模型的不确定性包裹在极其确定、可观测、令人安心的交互界面里**。
