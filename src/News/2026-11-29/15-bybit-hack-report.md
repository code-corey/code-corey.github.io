---
title: "Crypto exchange Bybit declines to publish full report into $1.4 billion hack（Bybit 拒绝公布 14 亿美元被盗事件完整报告）"
shortTitle: "Bybit 拒发 14 亿美元黑客报告"
sidebarGroup: "2026-11-29"
order: 15
date: 2026-11-28
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "CoinDesk 报道：Bybit 拒绝公布 2025 年 14 亿美元被盗事件的完整技术报告，史上最大交易所失窃案的透明度争议再起。"
---

# Crypto exchange Bybit declines to publish full report into $1.4 billion hack（Bybit 拒绝公布 14 亿美元被盗事件完整报告）

> 📅 2026-11-28 | 🏷️ Web3 & Crypto | ⭐ 一手报道（CoinDesk）
> 🔗 原文：https://news.google.com/rss/articles/CBMitwFBVV95cUxQdjNmQnZqNmVKZzIwbDBieFFRYXJuNThtRm9jR1VOY2xVTko3VEtyZUJSYTBZR1JKeVZuS1dxUWsxcW91MkNGYU9HcF80Sm40U3lVemExUklkVlVycU53YmU2ODN3OENfaGRpQnd0Zzhvd2lxR09VYWExQ2hJcTI2bFdKWDluUnBjR2dOei1NR2VOTUhmd0o4SjVRdVRUMTNzakVSbkgxQjU3d0dEaExZUzdva3lXZkU?oc=5

## 是什么

据 CoinDesk 报道，Bybit 拒绝公布其 2025 年 14 亿美元被盗事件（加密史上最大规模交易所失窃案）的完整技术报告。距离案发已逾一年半，这家交易所以多种原因选择不公开完整复盘，透明度争议再次被推上台面。

## 🔍 小白解读

### 先说几个词

- **Bybit**：全球头部加密货币交易所之一，2025 年 2 月被盗走约 14 亿美元（主要是 ETH），是迄今金额最大的加密交易所失窃事件。
- **完整报告（Full Report/Post-mortem）**：详细说明攻击如何发生、哪些防线失效、如何补救的技术复盘文档，是安全行业公认的"事后学习"机制。
- **对手方风险（Counterparty Risk）**：你依赖的机构自身暴雷或失窃，导致你的资产受损的风险——放在交易所的币，对手方就是交易所。
- **储备证明（Proof of Reserves）**：交易所自证"用户的币都在"的审计机制，与事后透明度共同构成交易所信任基础。

### 这篇到底在说什么

2025 年 2 月，Bybit 被黑客盗走约 14 亿美元资产，震动全行业——那之后整个行业都在等一份完整的技术复盘：攻击怎么突破的？签名流程哪里失守？同业能学到什么？一年半过去，Bybit 的答案是不公布。CoinDesk 的这条报道把行业公开的秘密摆上了台面：对于这么大金额、这么典型案例的事件，拒绝发布完整报告意味着全行业失去了从最大损失案例中学习的机会，也让人质疑"损失是否被完全说清"。从风险管理角度，这和 2022 年 FTX 崩盘后行业建立的"储备证明"惯例是同一个逻辑——交易所的信任机制需要披露来支撑，披露不足本身就是风险信号。

### 这跟普通人有什么关系

如果你在中心化交易所存有资产，这条新闻是对手方风险评估的直接输入：头部交易所的"安全"不仅取决于技术防护，也取决于出事后的披露意愿。

## 为什么值得架构师关注

- **对手方风险清单要加入"披露意愿"维度**：评估交易所/托管商时，历史事件的透明度与储备证明同等重要——Bybit 提供了最新的负面样本。
- **14 亿美元案例的学习价值被浪费**：签名流程（Safe 多签界面劫持类攻击手法）的行业级防御经验只能靠同业自行拼凑，自建托管/多签方案要按最坏情况设计。
- **"事后披露"应写入采购合同**：与托管服务商的协议中应约定安全事件的披露时限与最小信息集。

## 核心内容

- Bybit 拒绝公布 2025 年 14 亿美元被盗事件的完整技术报告（CoinDesk，11-28）。
- 该案为加密史上最大规模交易所失窃案（2025 年 2 月，损失以 ETH 为主）。
- 距案发超过一年半，完整复盘仍未公开，行业失去最大单案例的学习样本。
- 透明度争议与当前市场脆弱期（比特币跌破 6 万美元）叠加，对手方风险敏感度上升。
- 不公布的具体理由以 Bybit 官方声明为准，缓存未收录其回应细节。

## 行动建议

1. 重新评估所依赖交易所/托管商的对手方风险：把"历史事件披露完整度"加入评分表。
2. 大额资产遵循"分散托管+冷热分离"原则，单一平台敞口设上限。
3. 自建多签/托管方案的团队：按"签名界面可被劫持"的最坏假设设计验证流程（多设备核对、交易内容独立验证）。
