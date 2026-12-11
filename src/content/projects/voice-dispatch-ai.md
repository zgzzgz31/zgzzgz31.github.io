---
title: "VoiceGuard"
subtitle: "高安全场景流式语音鉴权与界面控屏系统"
description: "围绕工业调度与高安全操作场景设计的实时语音交互控制系统，集浏览器端流式音频采集、热词纠偏识别、声纹双重鉴权与 LoRA 微调控屏动作输出于一体。"
year: "2026"
category: "AI 实验"
status: "持续维护"
featured: true
accent: "blue"
stickyNote: "在强噪声与高危控制场景里，听得清只是第一步，认得准、拦得住才是底线。"
metrics:
  - label: "端到端延迟"
    value: "<1.0s"
  - label: "指令合法率"
    value: "99%+"
  - label: "误触发拦截"
    value: "98%+"
stack: ["Python", "FastAPI", "WebSocket", "Web Audio API", "ECAPA-TDNN", "LoRA / Qwen", "LangGraph", "Vue"]
visualKey: "voice-control"
order: 2
---

## 面向强噪与高安全场景的语音交互挑战

把通用语音助手直接搬到专业控制室会遇到三个绕不开的瓶颈：背景设备噪声导致识别失真、领域专有名词极易听错、以及非操作员随口一句话可能触发高危指令。

## 系统设计与核心突破

### 1. 16kHz 流式音频与热词增强
前端基于 Web Audio API 与 WebSocket 实现 16kHz 分片推流，后端结合 Silero-VAD 端点检测与领域热词增强的 ASR 识别管线，在强噪环境下依然把端到端响应延迟控制在 1 秒以内，并有效压低专业术语字错率。

### 2. 声纹提取 + 会话 Token 双重鉴权
基于 ECAPA-TDNN 提取操作员声纹嵌入向量，校准余弦相似度判定阈值，再与宿主页面会话 Token 组成双重核验门禁，大幅降低非授权误触发风险。

### 3. LoRA 微调驱动确定性界面联动
针对领域私有指令集对 8B 级别底座模型进行 LoRA 微调，使 Function Calling 解析准确率与 JSON Schema 合法率达到工程可用标准，最后由 LangGraph 输出结构化 Action 实时驱动 Vue 控制界面联动。
