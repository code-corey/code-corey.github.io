---
title: "Bitcoin developers explore a cheaper way to shield BTC from quantum attacks（比特币开发者探索低成本抗量子方案）"
shortTitle: "比特币抗量子迁移"
sidebarGroup: "2026-12-22"
order: 11
date: 2026-12-21
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "CoinDesk：比特币开发者探索成本更低的抗量子攻击方案；同日财联社称公开公钥池月减 156 万枚、Glassnode 称量子暴露供应减少 160 万枚，BitGo 承诺 2027 Q1 全覆盖。"
---

# Bitcoin developers explore a cheaper way to shield BTC from quantum attacks（比特币开发者探索低成本保护 BTC 免遭量子攻击）

> 📅 2026-12-21 | 🏷️ Web3 & Crypto | ⭐ CoinDesk 一手报道 + 财联社/Glassnode/BitGo 多源交叉印证（2026-12-21）
> 🔗 原文：https://news.google.com/rss/articles/CBMixAFBVV95cUxORGluVTJPOE5jZDRqMk5Uek9zQXFEeURIenBzcmFtUDVUSjlreFZ3VW9QOVB1S3EwR3VTZWc1azlKZloyTWVTUHFtSTlVaGdzbE03d3Mtc01aNnM1QTRsV2tTcUpPbVpKRDZ6VkFPYjNsSzNua1dFZk5lQ1hISl9aelNEbjM5dzBvN09kSzhmMUIzWjhILXdsYUsycFVCdTY0S2NBemVTbnpacnR1Q0s2OU82Vy16ZldITjJYQTY4Q3NCTVpa?oc=5

## 是什么

CoinDesk（2026-12-21）报道：**比特币开发者正在探索一种成本更低的方式，使 BTC 免受量子计算机攻击的威胁**。这不是孤立新闻——同日多源数据交叉印证了「后量子迁移」正在真实发生：财联社报道量子攻击担忧升温，比特币「公开公钥池」一个月内减少 156 万枚；Glassnode 数据（经 TradingView/CoinMarketCap 转述）称面临量子暴露的 BTC 供应量减少约 160 万枚，且迁移已扩展至交易所之外；BitGo 宣布目标在 2027 年 Q1 前实现 100% 比特币量子风险覆盖；而 Bloomberg 报道 Strategy 的 Saylor 则公开淡化量子威胁——市场观点明显分化。

## 🔍 小白解读

### 先说几个词

- **量子计算**：一种新型计算方式，未来足够成熟时可以快速破解目前主流的数字签名算法（如比特币使用的签名体系）。
- **公钥暴露**：比特币地址分两类——有的把「公钥」藏在后台不露面，有的已经公开。公钥一旦公开，理论上量子计算机可以据此反推出私钥（即控制权）。
- **PQC（后量子密码）**：能抵抗量子计算机攻击的新一代密码算法。
- **链上迁移**：把币从「易受攻击的旧格式地址」转到「抗量子或暂未暴露公钥的地址」。

### 这篇到底在说什么

打个比方：比特币的「门锁」（签名算法）在未来足够强的量子计算机面前可能被撬开；最危险的是那些「钥匙挂在门口」的地址——公钥已经公开的币。开发者们现在讨论的是：怎么用**最少的链上手续费**把大家搬进更安全的「新锁」房子里（CoinDesk 标题中的 cheaper way）。链上数据显示搬家已经在进行：公钥暴露的比特币一个月内少了约 156 万枚（财联社口径）/ 量子暴露供应减少约 160 万枚（Glassnode 口径，且交易所之外的钱包也在搬）——两个数字口径不同但方向一致。托管机构 BitGo 给出了明确时间表（2027 Q1 全覆盖），而持有大量比特币的 Strategy 掌门人 Saylor 则说「别慌」。**技术方案、真实链上数据、机构承诺、观点分歧——四要素齐了，说明量子安全已从论文话题变成行业工程议题。**

### 这跟普通人有什么关系

普通持币人：未来可能需要把币迁到新地址格式，关注钱包服务商的 PQC 支持公告即可，无需恐慌操作；不持币的人：比特币网络能否平稳完成这场「全网络搬家」，关系到其作为基础设施的可靠性，属行业观察范畴。

## 为什么值得架构师关注

- **托管/钱包产品路线图**：必须包含 PQC 迁移能力（地址格式升级、批量迁移工具、手续费优化），BitGo 的时间表是竞品基准线。
- **协议升级跟踪**：低成本迁移方案大概率涉及共识层/脚本层变更讨论，节点运营方与托管方要提前跟踪相关提案节奏与客户端升级窗口。
- **风险评估更新**：把「量子暴露度」（公钥已公开的资产占比）纳入加密资产托管的风险指标，Glassnode 类数据可作监控源。
- **观点分歧即风险**：Saylor 淡化 vs BitGo 冲刺，说明行业没有统一时间表——架构决策要以自家资产敞口与技术尽调为准，不站队口号。

## 核心内容

- CoinDesk：比特币开发者探索成本更低的抗量子攻击方案（2026-12-21）
- 财联社：量子担忧升温，比特币公开公钥池一个月内减少 156 万枚（2026-12-21）
- Glassnode（经转述）：量子暴露供应量减少约 160 万枚 BTC，迁移已扩展至交易所之外（2026-12-21/22）
- BitGo：目标 2027 年 Q1 前实现 100% 比特币量子风险覆盖（Crypto News 源，2026-12-21）
- Bloomberg：Strategy 增持比特币，Saylor 淡化量子威胁（2026-12-21）——行业观点分化

## 行动建议

- 托管/钱包团队：评估 PQC 支持进度，参考 BitGo 时间表制定自家迁移路线图
- 节点/基础设施运营方：订阅比特币抗量子相关提案与邮件组动态（细节见 CoinDesk 原文）
- 资产管理方：把量子暴露度纳入持仓风险评估指标
- 无加密敞口者：作为「后量子迁移」工程案例了解即可，方法论可借鉴到企业 PKI 体系的 PQC 规划
