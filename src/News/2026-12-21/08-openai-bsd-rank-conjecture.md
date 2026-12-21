---
title: "The rank conjecture of Birch and Swinnerton-Dyer（OpenAI 声称证明千禧年难题 BSD 秩猜想）"
shortTitle: "OpenAI 证明 BSD 猜想"
sidebarGroup: "2026-12-21"
order: 8
date: 2026-12-20
category:
  - "每日 AI 简报"
tag:
  - "模型发布 & 行业动态"
description: "HN 376 分/278 评论：OpenAI 声称攻克千禧年奖金问题 BSD 秩猜想并公开证明仓库，数学界与 HN 的验证之争同步展开。"
---

# The rank conjecture of Birch and Swinnerton-Dyer（OpenAI 声称证明千禧年难题 BSD 秩猜想）

> 📅 2026-12-20 | 🏷️ 模型发布 & 行业动态 | ⭐ HN 376分/278评论
> 🔗 原文：https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture
> 📄 证明仓库：https://github.com/openai/math/tree/82134501e62799757b9ca899d24403885c3dd1bf/preprints/The-rank-conjecture-of-Birch-and-Swinnerton-Dyer-for-elliptic-curves-over-Q-December-19-2026
> 💬 讨论：https://news.ycombinator.com/item?id=50972208

## 是什么

OpenAI 声称其 AI 系统完成了千禧年奖金难题之一——Birch and Swinnerton-Dyer（BSD）秩猜想的证明，证明文稿已在 GitHub 公开仓库发布（日期标注 2026-12-19），The Verge、Scientific American、Business Insider 等多家媒体 12-20 跟进报道。HN 相关讨论获 376 分/278 评论，数学界的严谨验证与公众的震撼反应同时展开。OpenAI 此前一日还发布官方博文《Staying in the loop》，专门讨论「人类如何监督智能体参与的科研」。

## 🔍 小白解读

### 先说几个词

- **千禧年奖金问题**：克雷数学研究所 2000 年悬赏百万美元征集证明的七大数学难题，至今大多悬而未决。
- **BSD 秩猜想**：七大难题之一，关于椭圆曲线（一类三次方程曲线）与数论的核心问题——描述方程整数解的「秩」与一个复变函数在零点的行为之间的关系。
- **秩（Rank）**：衡量椭圆曲线有多少组有理数解的「丰富程度」，秩越高解越多，是数论的中心概念之一。
- **可验证性**：数学证明的价值在于同行能逐步检验，AI 证明尤其需要机器可核验的形式化或严格的逐行审查。

### 这篇到底在说什么

打个比方：七大数学难题像七座从没人登顶过的高峰，登山界（数学家）摸索了几十年都没找到路线。OpenAI 现在宣布：我们的 AI 登上了其中一座（BSD 秩猜想），而且把登山的每一步路迹（证明文稿）都放在了公开仓库里，欢迎大家来验。和以往「AI 辅助解题」的演示不同，这次的不同点有三：目标是公认的百万美元级难题而非竞赛题；证明全文公开可查而非只给结论；同日配套发布了关于人类监督 AI 科研过程的官方博文。HN 上 278 条评论的焦点高度一致——先别庆祝，等数学家验完：有人逐段审读文稿找漏洞，有人讨论「AI 写的证明谁来背书」，也有人提到同期另一桩风波（有研究者指控 Claude 把未发表结果当作自己的猜想提出），提醒 AI 数学声明的可信度需要制度化的验证流程。

### 这跟普通人有什么关系

如果证明被确认，这是「AI 能做顶尖科研」的第一个硬证据，未来数学、密码学、物理的科研工具链都会被重塑；对依赖数论的现代密码学（椭圆曲线正是 HTTPS 加密的数学基础），基础理论被 AI 攻关的速度意味着安全研究的节奏也可能被加速。当然，在验证完成前，把它当作「一个待审的重大声明」更稳妥。

## 为什么值得架构师关注

- **验证基础设施成为瓶颈**：AI 生成证明的审查成本高于生成成本，形式化验证工具链（Lean 类）与证明载体的机器可读性会成为新基建需求。
- **科研智能体的工程化信号**：OpenAI 同步发布「人类监督智能体科研」的度量方法，说明 agentic research 已进入其生产流程并需要治理框架。
- **信任模型要重建**：AI 声称的重大发现必须默认「待验证」状态，企业的技术情报流程需要增加「AI 科研声明 → 独立验证」两级过滤。
- **数学/密码学敏感性**：BSD 相关的椭圆曲线理论是现代公钥密码的基础之一，基础突破的工程传导（哪怕以十年计）值得放进长期技术雷达。

## 核心内容

- OpenAI 声称完成 BSD 秩猜想证明，证明文稿以「2026-12-19」为日期标签公开在 github.com/openai/math 仓库 preprints 目录。
- 媒体覆盖（12-20）：The Verge、Scientific American、Business Insider、The Defiant 均以「另一个百万美元难题」为框架报道。
- HN 主讨论（376 分/278 评论）：验证方法、同行评审流程、以及「AI 数学声明如何背书」的争议。
- OpenAI 官方配套博文（12-18）：《Staying in the loop: Measuring human oversight of agent-mediated AI research》，量化人类在智能体科研中的监督机制。
- 信任背景：同期 HN 有帖（93 分）指控 Claude Conjectures 将他人未发表结果作为自己的猜想提出，AI 数学声明的诚信与验证问题被双重放大。

## 行动建议

了解即可，但把两件事放进流程：技术雷达中为「AI 科研成果」建立「声明/已验证」双状态标记，杜绝未验证声明直接进入决策依据；关注 OpenAI math 仓库与数学社区的审读结论，验证结果（无论正反）都将是 agentic research 治理的关键判例。
