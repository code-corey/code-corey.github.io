---
title: "CIRG: Initial Assessment of Anthropic's Findings on Lattice Cryptography（CIRG 对 Anthropic 格密码发现的初步评估）"
shortTitle: "CIRG 评估格密码风波"
sidebarGroup: "2026-12-02"
order: 13
date: 2026-11-30
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "本周最大密码学事件的最高信号节点：独立评估组织 CIRG 发布对 Anthropic 格密码分析结果的首份第三方评估。HN 800 分/435 评论。"
---

# Initial Assessment of Anthropic's Findings on Lattice Cryptography（CIRG 初步评估）

> 📅 2026-11-30 | 🏷️ Web3 & Crypto | ⭐ HN 800 分/435 评论
> 🔗 原文：https://cirg.org/statements/1/

## 是什么
本周最大密码学事件的权威节点：Anthropic 的 formal-math 仓库流出「格问题准多项式量子算法」论文后（Guardian 报道标题直指「破解抗量子加密 ML-KEM」），独立评估组织 CIRG 发布第一号声明，对该发现给出初步评估。HN 800 分/435 条评论，为该事件全网最高信号讨论。

## 🔍 小白解读

### 先说几个词
- **格密码**：基于「高维格子中找最近点很难」的加密体系，抗量子算法主力，如 ML-KEM。
- **ML-KEM**：NIST 标准化的抗量子密钥封装算法，正在被 TLS 等协议采用。
- **量子威胁**：量子计算机未来可能破解当前主流公钥加密。
- **CIRG**：对重大密码分析事件发布独立评估的组织。
- **链上签名**（公认常识）：区块链使用的 ECDSA/EdDSA 签名，与格难题属不同数学问题。

### 这篇到底在说什么
打个比方：有人宣布「银行金库锁的理论开法被找到了」，全网恐慌。CIRG 的角色像独立的锁具鉴定协会：发出第一份正式鉴定报告，说明这个「开法」是什么性质、离真能开锁还有多远。同期 Cloudflare 也发文《Post-quantum cryptography is still safe》（HN 229 分）。从社区讨论与厂商回应看，共识方向是：学术冲击真实且重大，但「现行加密立即失效」并不成立。CIRG 的具体结论以原文为准，本条目不代读。

### 这跟普通人有什么关系
对普通用户与链上用户：比特币/以太坊的签名体系不依赖格难题，短期无直接风险；但「AI 做出重大密码分析」本身，意味着安全行业的威胁模型需要重写。

## 为什么值得架构师关注
- **Web3 关联判断**（公认技术常识）：主流链签名（ECDSA/EdDSA）与常用哈希不在格算法打击范围内，链上资产短期无迁移恐慌依据；长期 PQC 迁移规划（钱包、硬件、多签方案）应重启排期。
- 企业侧：已启动 PQC 迁移（ML-KEM/ML-DSA）的团队不必回滚，但需跟踪 CIRG 与标准组织后续评估。
- 元信号：AI 系统产出严肃 cryptanalytic 结果——「AI×安全」从攻防辅助进入可产生原创数学突破的阶段。

## 核心内容
- CIRG 第一号声明：对 Anthropic 格密码发现的初步独立评估（一手信源）。
- HN 800 分/435 评论，本期全部条目中评分最高的单一讨论。
- 同主题去重后仅收录本篇；关联条目（未收录，仅标注）：Anthropic formal-math 论文 PDF（HN 311 分）、Scott Aaronson「论文标题泄露」（556 分/771 评论）、argmin.net《Cryptopocalypse》（453 分）、Cloudflare《PQ is still safe》（229 分）。
- 评估结论以 CIRG 原文为准。

## 行动建议
安全负责人通读 CIRG 声明 + Cloudflare 回应，校准内部「PQC 是否受影响」口径；加密资产业务核对自身签名算法暴露面；其余团队了解即可，勿据二级转述做迁移决策。
