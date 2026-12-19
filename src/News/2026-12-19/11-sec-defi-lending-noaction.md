---
title: "SEC Staff Clarifies Permissionless Onchain Lending Pools Fall Outside Federal Securities Laws（SEC 明确：无需许可链上借贷池不属联邦证券法管辖）"
shortTitle: "SEC 借贷池澄清"
sidebarGroup: "2026-12-19"
order: 11
date: 2026-12-18
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "SEC 员工澄清：针对非证券类加密资产的无需许可链上借贷池不在联邦证券法管辖范围内，市场应声大涨——ETH 因该消息一度涨近 10%。"
---

# SEC Staff Clarifies Permissionless Onchain Lending Pools for Non-Security Crypto Assets Fall Outside Federal Securities Laws（SEC 明确：无需许可链上借贷池不属联邦证券法管辖）

> 📅 2026-12-18 | 🏷️ Web3 & Crypto | ⭐ 📰 Google News · 2026-12-18
> 🔗 原文：https://news.google.com/rss/articles/CBMi9AFBVV95cUxNcHhFcmM4UTBqOVJIeWxmajUtZFZXUUtkMGlfQU1qT2NXWXhoSExHeld0VzJrM2JuSnFiWnRJRUtzZUwyWU9nRGtwdlVpQ2pEVGtlMmI0dUYxR3lEbWp1Z3E4YWVCV2VnSFRsRU4xem82RkRXZkpkcVlJV0Frckw0Rk1DbU5pY0taUTNMZGpJeE1uZXBiMEJhMnRtTDBwY1dMTTdCVzhrWWF2WFMxNktpZE0xTFhMRzVwNG1TWE1WbzRvdzN4cEsxdmF5MlRzSnRoSG5CYnVuNC0xeEx4QnB4S0xia2E1ZGU3cllGZUFhWDZRX0Zn?oc=5

## 是什么

SEC（美国证券交易委员会）员工层面澄清：针对非证券类加密资产的**无需许可（permissionless）链上借贷池**，不在联邦证券法的管辖范围内。这是 DeFi 监管确定性的重大落地信号——消息公布后市场反应剧烈，多家行情媒体将 ETH 单日近 10% 的涨幅直接归因于此事件。

## 🔍 小白解读

### 先说几个词

- **SEC**：美国证券交易委员会，管「什么东西算证券」的最高机构。一个加密产品若被认定为证券，就要背上一整套注册与合规义务，成本极高。
- **员工澄清（Staff Clarification）**：SEC 官员以公开声明形式说明执法口径，不是正式立法，但在实务中权重极高——相当于「我们暂时不会按证券法来查这类业务」。
- **无需许可借贷池（Permissionless Lending Pool）**：任何人无需审批就能存币/借币的智能合约，是 DeFi 的核心原语，类似「自动运行的公共钱庄」。
- **非证券类加密资产**：未被认定为证券的加密货币（如被普遍视为商品的 BTC、ETH 等），它们上面的借贷活动因此不触发证券法。

### 这篇到底在说什么

过去几年，DeFi 借贷协议最怕的问题是：我这个池子会不会被 SEC 认定为「非法发行证券」？这次 SEC 员工明确表态——只要借贷的是非证券类资产、且池子保持无需许可（谁都能用、没有中心化把关），就不归联邦证券法管。这等于给 DeFi 最基础的业务形态发了一张「暂免通行证」。市场立刻用价格投票：行情媒体记录 ETH 因这一「SEC DeFi 重大进展」单日一度上涨近 10%。打个比方：菜市场摆摊的摊主们常年担心被按「商场专柜」的标准收租和审查，现在管理方明确说「路边露天摊不按商场规矩管」——摊主和顾客都松了口气。

### 这跟普通人有什么关系

在合规 DeFi 平台上存币生息、抵押借币，其法律不确定性显著下降；对普通开发者与创业者，围绕非证券资产的借贷类产品创新有了更清晰的合规边界。

## 为什么值得架构师关注

- **DeFi 轨道的企业可用性评估解冻**：支付、财资、跨境结算场景中涉及链上借贷（如抵押稳定币获得流动性）的方案，合规风险假设需要更新，此前因证券法不确定性搁置的 POC 可重新立项。
- **「无需许可」成为关键架构约束**：豁免的前提是 permissionless——若产品加入 KYC 白名单、中心化风控开关，可能滑出豁免范围，架构设计要在「合规增强」与「保持无需许可」之间做显式权衡。
- **注意豁免的层级与稳定性**：员工澄清≠正式规则，后续仍可能被新任官员改写或被法院检验；架构上应保留合规模式切换能力作为对冲。

## 核心内容

- SEC 员工澄清：非证券类加密资产的无需许可链上借贷池不属联邦证券法管辖（HedgeCo.Net，2026-12-18）。
- 市场反应：ETH 因「SEC DeFi 重大进展」单日一度涨近 10%（The Motley Fool，12-17；TradingView「Ethereum Powers Up on SEC Clarity」多源交叉印证）。
- 豁免适用范围以「非证券资产 + 无需许可」两个条件为前提。
- 性质为员工级澄清，非正式立法，政策反复风险犹存。

## 行动建议

了解并跟踪：金融科技、支付、有出海稳定币业务的公司应指定法务+架构联席跟进后续正式规则；现有 DeFi 相关 POC 重新评估合规边界；暂不建议据此做激进的架构承诺，保留「中心化合规模式」开关。
