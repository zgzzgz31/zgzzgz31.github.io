---
title: "本地优先（Local-First）笔记应用的增量同步笔记"
description: "在开发离线画布笔记应用的过程中，关于 IndexedDB 本地存储、CRDT 冲突解决与离线队列设计的工程复盘。"
pubDate: 2026-09-14
category: "系统架构"
tags: ["Local-First", "CRDT", "IndexedDB", "Sync"]
readingTime: "9 分钟"
featured: false
accent: "yellow"
coverKey: "local-first"
---

## 为什么把数据先放在用户的浏览器里？

传统 Web 应用的每次点击都要经过一次网络往返（Round-trip），哪怕云端服务只有 80ms 延迟，用户依然能感觉到拖拽卡顿与输入等待。而在 **Local-First（本地优先）** 架构中：

1. UI 的所有读写直接面向本地存储（IndexedDB / OPFS），交互响应稳定在 **1ms 以内**。
2. 即使在高铁、飞机或完全断网的环境下，画布拖拽与文本编辑依然完整可用。
3. 网络恢复后，后台同步线程以幂等增量包的形式悄悄对齐云端状态。

## 增量状态与逻辑时钟

在实现双端同步时，直接拿本机物理时间戳（`Date.now()`）做“最后写入胜出（LWW）”非常危险——只要两台设备的系统时间相差几秒，旧数据就可能覆盖新编辑。引入 **混合逻辑时钟（HLC）** 可以优雅地避开时钟漂移：

```ts
interface HLC {
  wallTime: number;
  counter: number;
  nodeId: string;
}

export function compareHLC(a: HLC, b: HLC): number {
  if (a.wallTime !== b.wallTime) return a.wallTime - b.wallTime;
  if (a.counter !== b.counter) return a.counter - b.counter;
  return a.nodeId.localeCompare(b.nodeId);
}
```

### 存储分层策略

为了让百兆级别的画布与附件在浏览器端依然保持顺滑，我将数据拆成三层存储：

- **热索引层（Memory + IndexedDB 元数据）**：卡片坐标、标题与颜色标签，启动时一次性加载，体积极小。
- **正文增量层（Operation Log）**：按文档 ID 分片存储操作日志，定期做 Snapshot 压缩以防止日志无限膨胀。
- **二进制资产层（OPFS）**：图片与导出的 SVG 缩略图直接写入 Origin Private File System，避免阻塞主线程序列化。

本地优先并不是要抛弃云端，而是重新排列优先级：**本地是唯一的主人，云端只是异步备份与跨端协作的桥梁。**
