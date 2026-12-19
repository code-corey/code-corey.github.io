---
title: "SEC staff issues no-action letter letting Equiniti, Bullish convert shares to tokens（SEC 无异议函：Equiniti/Bullish 股票可实时代币化）"
shortTitle: "股票代币化获批"
sidebarGroup: "2026-12-19"
order: 12
date: 2026-12-18
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "SEC 员工向证券服务机构 Equiniti 与交易所 Bullish 发出无异议函，允许将股票实时转换为链上代币——传统证券基础设施与链上互转的 RWA 里程碑。"
---

# SEC staff issues no-action letter letting Equiniti, Bullish convert shares to tokens（SEC 无异议函：Equiniti/Bullish 股票可实时代币化）

> 📅 2026-12-18 | 🏷️ Web3 & Crypto | ⭐ 📰 Google News · 2026-12-18
> 🔗 原文：https://news.google.com/rss/articles/CBMi1AFBVV95cUxPQkZTNkNiMXhqOG4tZnBHRWlyWXd0dFZ1Mmc0X3hkLThrMzluZmlPOUpFOVA5T1lXZ2J6dkRxZTVUT1FDR0dsNzByLVRmUnNyd1ZTUDRIbF9qWWlwczFfWHl4TUxYSnNwN3BZUnFCNWVUZlZXdjdIdkpjUnhuNGNzZ2xGcURDRF9ZVWhBYVBEOXdBbWZDRjVTR1VTa2lmOWNqR1BsOXlqNU9wbHhYcDhCVEN2VmRjZE1zTlh3bXNFZEE2MndSOHBHRHgta191NzdwY2ZlTQ?oc=5

## 是什么

SEC 员工向 Equiniti 与 Bullish 发出**无异议函（no-action letter）**：允许将股票转换为链上代币。中文财经源（CoinDesk 中文版）进一步确认：两家机构获 SEC 豁免，可**实时**转换代币化股票。这是传统证券登记基础设施与链上资产直接互转的标志性许可，代币化股票（RWA 最大品类之一）在美国的合规通路被实质性打通。

## 🔍 小白解读

### 先说几个词

- **无异议函（No-action Letter）**：SEC 的官方文件，意思是「你按这个方案做，我们不会执法找你麻烦」——监管绿灯中最实用的一种。
- **代币化股票（Tokenized Stock）**：把一股股票变成链上代币，让股票能像加密货币一样 7×24 小时流转、切分、编程，但背后仍对应真实股权。
- **Equiniti**：英国的证券登记/过户服务机构（背景常识），负责公司股东名册的官方记账——相当于「股票的户口本管理员」。
- **Bullish**：上市加密交易所（股票代码 BLSH，见 CoinDesk 报道标题），做「正牌交易所 + 链上」的桥梁。
- **RWA（Real World Assets，真实世界资产代币化）**：把债券、股票、基金等传统资产搬上链，是当前机构加密叙事的主线。

### 这篇到底在说什么

股票想「上链」最大的障碍是法律：股票的官方登记、清算、交割都有一套百年老规矩。这次 SEC 给两家关键角色开了绿灯——Equiniti 管着大量公司的股东名册（户口本），Bullish 有交易所牌照和链上能力。无异议函允许它们把股票实时转换成链上代币，等于官方认可了「户口本 ↔ 链上账户」之间的直通车。CoinDesk 中文报道确认转换可以是「实时」的，不再是 T+2 式的批处理。打个比方：以前把房产证信息搬到网上要经过一堆中介手工誊抄，现在房管局批准了一个官方接口，扫码就能验证真伪并即时过户。美股生态的链上化，从「试点demo」阶段进入「持证上岗」阶段。

### 这跟普通人有什么关系

未来非美股交易时段也能交易「股票代币」、可以更小面额地买贵价股，全球用户的美股参与门槛在降低；对普通投资者，也要注意代币化股票与直接持股在权利细节上的差异。

## 为什么值得架构师关注

- **RWA 基础设施的参考架构落地**：过户代理（登记）+ 交易所（流动性）+ 链上（结算）三层直连，是后续所有代币化证券系统的模板，值得作为目标架构研究。
- **实时互转对清算系统的冲击**：「实时」意味着传统批处理清算链路可能被绕开，做证券/支付清算相关系统的团队要评估桥接与对账的新模式。
- **合规数据链路是新护城河**：股东名册 ↔ 链上地址的映射、KYC 传递、公司行动（分红/投票）如何同步到代币持有者，这些工程问题现在有了合规前提，正是提前布局的窗口。
- **与本期 US Bank 稳定币认购代币化基金一文连读**：股票、基金两条 RWA 主线同周获得监管/银行侧进展，机构级 RWA 供应链在加速成形。

## 核心内容

- SEC 员工向 Equiniti 与 Bullish 发出无异议函，允许股票转换为代币（The Block，2026-12-18）。
- CoinDesk 中文交叉确认：Bullish（BLSH）与 Equiniti 获豁免，可实时转换代币化股票。
- 意义：证券登记基础设施与链上资产的官方直通许可，代币化股票合规通路打通。
- 与同日 SEC DeFi 借贷澄清构成「一周双箭头」，监管清晰化节奏明显加快。

## 行动建议

关注并预研：资管、券商科技、支付公司应研究该无异议函披露的架构与风控安排（函件原文 + 两家公司公告）；做 RWA 平台规划的团队把「实时互转 + 登记直连」写入目标架构；普通团队了解即可——这是行业里程碑，非行动信号。
