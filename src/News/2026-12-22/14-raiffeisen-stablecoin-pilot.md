---
title: "Raiffeisen Bank International pilots cross-border stablecoin payments（RBI 试点跨境稳定币支付）"
shortTitle: "RBI 跨境稳定币试点"
sidebarGroup: "2026-12-22"
order: 14
date: 2026-12-21
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "Finextra：Raiffeisen Bank International 试点跨境稳定币支付；同日 OCC 开放稳定币发行商申请、MoonPay 宣布稳定币 Visa 借记卡、Kakao Pay 携手 Coinbase 布局韩元稳定币。"
---

# Raiffeisen Bank International pilots cross-border stablecoin payments（RBI 试点跨境稳定币支付）

> 📅 2026-12-21 | 🏷️ Web3 & Crypto | ⭐ Finextra 报道 + 同日三源印证（2026-12-21）
> 🔗 原文：https://news.google.com/rss/articles/CBMisgFBVV95cUxQZDFXLXhmbzVVeUhlMF9UcnhrLWF4R0lrQnU4VW92YjdvY1FLbGtvbGF5ZHBpV2NYeWlXcElSQmJwUVYwNTd3bVg1TmRlRnNUVHUwbjdSN2VjSVZQUFVHbWdEU2F5NGFFOHI3T0JBeGx4cTl3bkFKTUhjM2Y4UVl5R2JCWUw0c3llZk1KMDA5dk5GRnVrMVBUSnpVSFRRV1FSVXFpWm5tNWZDcDgyNUpWQ2pn?oc=5

## 是什么

Finextra（2026-12-21）报道：**Raiffeisen Bank International（RBI，奥地利 Raiffeisen 集团旗下、覆盖中东欧的大型银行）开始试点跨境稳定币支付**。同日稳定币基础设施三条动态互相印证（均出自缓存）：美国 OCC 开放稳定币发行商申请（Kitco）；MoonPay 宣布明年 1 月推出稳定币 Visa 借记卡服务，首批支持 USDC、USDT、PYUSD（TradingView）；Kakao Pay 与 Coinbase 合作开展韩元稳定币业务（TradingView）。**监管、银行、消费端三条线在同一天各自推进。**

## 🔍 小白解读

### 先说几个词

- **稳定币**：价格锚定法币（如 1 USDC ≈ 1 美元）的加密代币，兼具链上转账速度与传统货币的价值稳定性。
- **跨境支付**：钱从一个国家到另一个国家。传统路径要经过多家中转银行（代理行体系），慢、贵、 opaque；稳定币路径则是链上直转，分钟级到账。
- **OCC（货币监理署）**：美国联邦银行监管机构，其「发行商申请」相当于稳定币发行的联邦牌照通道。
- **Visa 借记卡（稳定币）**：卡内余额是稳定币，刷卡时 Visa 网络负责把稳定币实时换成法币结算——把链上资产接进日常消费。

### 这篇到底在说什么

打个比方：跨国汇款以前像「辗转多个邮局的中转信件」，每过一手慢一点、贵一点；稳定币像「全球通用快递」，银行现在开始试水用它直接送件。RBI 的意义在于**身份**——不是加密创业公司，而是传统大型银行集团；银行亲自下场试点，说明稳定币正从「交易所里的交易筹码」转型为「银行间支付基础设施」。配合同日另外三件事看：监管发牌照（OCC）、消费端发卡（MoonPay×Visa）、区域钱包进场（Kakao Pay×Coinbase）——**稳定币的「监管-银行-消费」三层基础设施在同一天补齐了三块砖**，行业叙事已从「炒币」切换到「支付清算网络」。

### 这跟普通人有什么关系

有跨境汇款/外贸收款需求的个人与小企业，未来多一个更快更便宜的选择（等试点成熟、渠道合规后）；普通消费者若稳定币借记卡普及，链上余额也能日常刷卡消费。

## 为什么值得架构师关注

- **支付架构预留稳定币通道**：出海/外贸业务的支付中台应预留稳定币出入金通道设计（托管、合规筛查、对账三件套），试点期即可小额验证。
- **成本模型重估**：稳定币通道 vs 传统 SWIFT/代理行在自家业务走廊（币种、金额段、时效要求）的真实成本曲线，值得按季度重算——RBI 试点是其成熟的信号。
- **对手方风险治理**：跟踪 OCC 牌照名单（美国合规发行商）与银行级试点机构，确定可信交易对手白名单，规避灰色发行方。
- **卡组织接入的启示**：Visa×稳定币说明传统卡网络在主动兼容链上资产，做收单/发卡系统的团队要评估链上结算模块的前瞻接入。

## 核心内容

- RBI（Raiffeisen Bank International）试点跨境稳定币支付（Finextra，2026-12-21）
- 美国 OCC 开放稳定币发行商申请（Kitco，2026-12-21）——联邦牌照通道打开
- MoonPay：明年 1 月推出稳定币 Visa 借记卡，首批支持 USDC、USDT、PYUSD（TradingView，2026-12-21）
- Kakao Pay × Coinbase：合作开展韩元稳定币业务（TradingView，2026-12-21）
- 信号：监管、银行、消费端三层同日推进，稳定币机构化加速

## 行动建议

- 出海/外贸企业：小额试点验证稳定币通道的到账时效与综合成本，与现有电汇方案对比
- 支付团队：完成稳定币通道的技术调研（托管方案、链选型、对账设计），纳入支付架构路线图
- 风控团队：建立发行方白名单（OCC 牌照 + 银行级机构优先），动态跟踪
- 无跨境业务者：了解即可
