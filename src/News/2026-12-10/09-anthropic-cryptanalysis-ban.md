---
title: "Anthropic Bans Claude from Cryptanalysis; Researchers Push Back（Anthropic 禁止用 Claude 研究密码破解，学术界公开反弹）"
shortTitle: "Anthropic 密码分析禁令"
sidebarGroup: "2026-12-10"
order: 9
date: 2026-12-09
category:
  - "每日 AI 简报"
tag:
  - "安全 & 评测"
description: "Anthropic 更新使用政策禁止用 Claude 研究破解密码学并上线网络防护；密歇根大学研究者发文反对（HN 493 分），数学界称禁令「过于严苛」，NYT 报道 NSA 担忧 AI 威胁加密根基。"
---

# Anthropic Bans Claude from Cryptanalysis; Researchers Push Back（Anthropic 密码分析禁令与学术圈反弹）

> 📅 2026-12-09 | 🏷️ 安全 & 评测 | ⭐ HN 493 分/193 评论（研究者长文）+ 官方 changelog HN 227 分/222 评论
> 🔗 原文：https://web.eecs.umich.edu/~paulgrub/essay.html
> 📄 官方：[Usage Policy 更新与密码分析安全防护](https://claude.com/changelog/cyber-safeguards-cryptanalysis) | [可接受使用政策](https://www.anthropic.com/legal/aup)
> 📰 报道：[BBC](https://www.bbc.com/news/articles/cmg46px4gee7o) · [华盛顿邮报](https://news.google.com/rss/articles/CBMiuwFBVV95cUxQdklnNUhnMzVDZTYzSnZlNnQ0QWE0cW5sSGRweUFKRFJGRHFrX29XQllMS0lOckdsdnFiYzViUnlYTjFnMnZaQkVETDJIVkU4bGxCZnVvbGVWS2JQNFFRbzJwakpUZTVhSTRKWWNpVVRDWXBZdlY3UXhUSWMyNzVyS08xbnJocy0wYm40a05rUjNxVnpRZFluTXpzN2w3Y2VOeF9xRzFzam9MZ1k3eVg0RnNWSVRULWJiUGdN?oc=5) · [NYT：AI 发现引发互联网防护竞赛](https://news.google.com/rss/articles/CBMijAFBVV95cUxOc01GZWVoMGl2bHpPOHB6ZzZuSy0zYmFMaTBYNDVHdEd1b2t4T0Y1N01GalZjRWVwU3M0UzlVU0VOeEZlNVQxZWdkems5YmtlZFBqNjcxMnVlWkp1ZDZxRC1EeGh3blg3UkVRWWZkSHp5dFJfMVlLOXVPNGVUYjZQSVZCb2x5VHo4S19Qbg?oc=5) · [Business Insider：数学界不满](https://news.google.com/rss/articles/CBMiqAFBVV95cUxPOE1pdDRxUnI4TEgzeTFpN2hzQmJEdDJISURabFQtZmNUTUJqM3pCRGNoMDljdnI5Um54cUVLbGRXYkVvRGdvTGJuZXBCdklIcmJJeXVhV0Z2bERCNUJDX01RbXhIVGxRMGVQVmFQeTVvTURoV3ctWUR1QVNRSVhvV3FuUWlObXFyeEVHdlBIeEt4MWw4U1hsYUZzaWJDeVNtQ3FiREF3cEE?oc=5)

## 是什么

Anthropic 本周更新使用政策：明确禁止使用 Claude「研究破解密码学的方法」，并同步上线针对密码分析（cryptanalysis）的安全防护机制。随后密歇根大学研究者发布长文《Un cri de Cœur chiffré: restricting LLM usage for cryptography research is bad》，从学术研究自由角度系统反对这类限制（HN 493 分/193 评论）；Business Insider 报道数学界称该禁令「过于严苛（draconian）」。更大的背景是：NYT 报道「Anthropic 的一个 AI 发现引爆了保护互联网的竞赛」，并援引 NSA 的担忧——AI 可能威胁数字安全的基础工具（加密）。

## 🔍 小白解读

### 先说几个词

- **密码分析（Cryptanalysis）**：研究「怎么破解加密」的学科。听起来像反派技能，实际上是安全行业的正统学科——密码学家靠「攻破自己的方案」来证明它可靠。
- **使用政策（Usage Policy）**：AI 公司划定的「这个模型不能用来干什么」清单，违反会被封号。这次 Anthropic 把「研究破解密码」加了进去。
- **红队（Red Team）**：企业安全团队里专门扮演攻击者的角色，靠模拟真实攻击来检验防御。LLM 已是他们的重要工具。
- **NSA（美国国家安全局）**：美国负责信号情报与密码安全的顶级机构，其表态在密码学界分量极重。

### 这篇到底在说什么

打个比方：物理课上教「怎么开锁」本来是 locksmith（锁匠）的必修课——不懂开锁就造不出好锁。Anthropic 现在宣布：它的 AI 不再教开锁，哪怕你是想造更好锁的锁匠。一位密歇根大学的研究者写了长文抗议：这会误伤正经的密码学研究——学术界需要 AI 帮忙分析加密方案，一刀切禁令会让防御方的研究速度落后。而 Anthropic 的动机也有出处：NYT 报道暗示其内部 AI 发现了与加密相关的能力/风险，引发了「保护互联网」的连锁反应；NSA 也公开担心 AI 被用于威胁数字安全的根基。这是一场没有反派的争议：AI 公司要防滥用，学术界要保研究自由，而两边都指向同一个事实——AI 正在快速改变攻防密码学的力量对比。

### 这跟普通人有什么关系

你的银行转账、聊天记录全靠加密保护。如果 AI 显著加速了破解技术，而防御研究又被政策捆住手脚，最终埋单的是所有互联网用户。反过来，如果 Anthropic 的防护措施有效，则相当于给全网的加密体系争取了升级时间。

## 为什么值得架构师关注

- **AI 安全工具的政策风险进入选型清单**：核心安全团队依赖的 LLM 能力可能因厂商政策一夜收缩。凡是把 LLM 深度嵌入安全工作流（红队、代码审计、密码工程）的团队，必须做「政策断供」预案。
- **多供应商冗余的实证理由**：各家政策走向不同（本次仅 Anthropic 收紧），安全研究类工作流的模型采购应保持跨供应商冗余，并跟踪各家 AUP 的变更日志。
- **密码学迁移的加速信号**：NSA 级别的公开担忧 + 厂商紧急防护，是把「后量子/密码敏捷性」迁移从「规划项」提级为「实施项」的外部信号——与今日 Web3 侧以太坊 2027 量子时间表形成跨行业呼应。

## 核心内容

- Anthropic 官方 changelog：更新使用政策与「密码分析安全防护」，AUP 明文禁止用 Claude 研究破解密码学的方法（HN 227 分/222 评论）。
- 密歇根大学研究者长文《Un cri de Cœur chiffré》系统批评该限制对密码学研究的影响（HN 493 分/193 评论）。
- BBC/WaPo/UPI 多家跟进报道「Anthropic 试图阻止 Claude 被用于破解安全系统」。
- Business Insider：数学界不满，称禁令「过于严苛（draconian）」。
- NYT 两条线：Anthropic 的 AI 发现「引爆保护互联网的竞赛」；NSA 担忧 AI 威胁数字安全的 vital tool（加密）。

## 行动建议

- 安全团队：立即梳理自家工作流中依赖 Claude 的密码学相关任务（协议分析、密钥审计、红队工具链），评估政策影响并准备替代路径。
- 全体架构师：把「厂商 AUP 变更」纳入模型供应商风险台账，设置季度复查；检查自己系统中 ECC/加密相关组件的迁移计划是否需要提前（参考今日 Web3 量子条目）。
