---
title: "Belshe 警告：SHRINCS 路线可能让比特币'搬石砸脚'——抗量子迁移路线激辩升级（Bitcoin Could 'Shoot Itself in the Foot' Over SHRINCS, Belshe Warns）"
shortTitle: "SHRINCS路线激辩"
sidebarGroup: "2026-12-16"
order: 15
date: 2026-12-15
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "CoinDesk 报道：Belshe 警告比特币在 SHRINCS（BIP 2407）路线上处理不当恐自伤——12-13 期 Adam Back'不宜只押 SHRINCS'观点的延续与升级，抗量子迁移的路线之争白热化。"
---

# Bitcoin Could 'Shoot Itself in the Foot' Over SHRINCS, Belshe Warns（Belshe 警告：SHRINCS 路线可能让比特币搬石砸脚）

> 📅 2026-12-15 | 🏷️ Web3 & Crypto | ⭐ CoinDesk 2026-12-15 报道（协议层技术激辩）
> 🔗 原文：https://news.google.com/rss/articles/CBMiygFBVV95cUxQNHdpWk9EUDQwcmJwS2VpRjlIRjYyRXpvR1JQWGljODc3MF9VWURzNFF1QWdFX2R6dWlnOUlaMmFob0NLUTEyQXpja3phUEl4cVRPbkNjTkxjRlVtMmEyZzdpclJLSklWekdfTVZSbHdqbmhfZW5haEJUMVphdlBIeTRpUVl6LTRaX3B3VFhLbU1OWTlUSDc0RXNPZUtEcFRrc2VSRC0xUlpzQ3pWRmE3VTB6Rm1EYlZ0X0RFTFJTZkNYbmZlWkR5ZEln?oc=5
> 📎 相关一手材料：[SHRINCS 测试向量库（bitcoin/bips#2407，多实现交叉验证）](https://github.com/devdavidejesus/shrincs-test-vectors) ｜ [Circle 宣布 2027 年 3 月前完成稳定币抗量子升级](https://news.google.com/rss/articles/CBMinAFBVV95cUxNRkM2MGdTWUlCdUdWZFE2d0w0WUhEbHVoREN4MndqU3pQZDFtYWt0T1JDRmx2c2hRRlNrWE1XQjkyRmNLeXlqZTF5Q1VnX3BNbDBacmhmc0REa0tfNlNPRENLenlLSmRnNGlHRTA1VTFSU05rQ2szSnhGRDJ0Rm9kUzVLNEItVVdBSWUtNS1LaGlNMmJELVE0QUFVYjE?oc=5)

> 📎 **与往期报道的关系**：12-13 期报道过谷歌量子估算引发的比特币迁移大讨论，其中已提及 Adam Back 主张"升级不宜只采用 SHRINCS、需保留椭圆曲线选项"。本篇是同一技术路线之争的**新一轮且更明确的警告**——从"建议保留选项"升级为"处理不当恐自伤"。

## 是什么

据 CoinDesk 2026-12-15 报道，比特币开发者 **Belshe 公开警告**：比特币若在 **SHRINCS** 抗量子迁移路线上处理不当，可能会 **"shoot itself in the foot"（搬石砸脚）**。SHRINCS 是比特币的抗量子签名相关提案（对应 bitcoin/bips 仓库的 **#2407** 号提案），目前社区已出现多个独立实现（缓存中的测试向量库即对参考实现与 C++/C/Rust 多个实现做每日交叉验证）。这是后量子迁移讨论自 12-13 期发酵以来的又一次高烈度路线交锋。

## 🔍 小白解读

### 先说几个词

- **SHRINCS**：比特币社区提出的抗量子相关提案（BIP #2407）。背景是量子计算机理论上可以破解现行签名算法，比特币需要提前准备新算法。
- **抗量子密码（post-quantum）**：能抵御量子计算机攻击的新一代密码算法——相当于给保险柜换一种连"量子撬棍"都撬不开的锁。
- **BIP**：比特币改进提案。协议级变更必须走 BIP 流程：提案 → 讨论 → 审查 →（可能）激活。
- **迁移风险**：换锁比造锁更难——新旧算法如何共存、老地址怎么处理、谁先升级谁后被卡，任何一步出错都可能造成资产永久丢失或网络分裂。
- **搬石砸脚（shoot itself in the foot）**：本意是防身动作反而伤到自己——指"为了防量子而仓促升级，结果升级本身造成更大的损失"。

### 这篇到底在说什么

打个比方：全村都知道小偷（量子计算机）将来可能学会开现在的锁（现有签名算法），于是有人提议统一换一种新型号锁（SHRINCS 提案）。Belshe 的警告是：**换锁这个动作本身可能比小偷更早伤到全村**——如果新锁方案仓促上线，万一有设计缺陷，或者新旧锁过渡期处理不当，村民可能被锁在自己的房子外面（资产无法动用），甚至两拨村民各装各的锁导致村子分裂（链分叉）。值得注意的是，这已经不是空对空的担忧：缓存里可以看到 SHRINCS 已有多个团队在写实现并互相验证测试向量——工程在真实推进，争论因此从"要不要换"变成了"怎么换才不自伤"。同期，稳定币发行商 Circle 已宣布 2027 年 3 月前完成抗量子升级——链下机构先动了，链上协议层的路线之争只会更紧迫。

### 这跟普通人有什么关系

如果你持有比特币，这场争论的结果决定了你的币未来要不要做迁移操作、什么时候做、会不会遇到"升级期无法转账"的情况。短期内无需行动，但值得持续关注路线定论。

## 为什么值得架构师关注

- **协议升级的迁移成本模型**：SHRINCS 之争是"新技术引入 vs 兼容性风险"的教科书案例——任何关键系统引入后量子算法时，迁移与共存方案的风险高于算法本身。
- **多实现交叉验证的工程范式**：测试向量库对参考实现与 C++/C/Rust 多实现做每日自动比对——密码协议落地的质量基线，可直接借鉴到企业密码学升级项目。
- **时间表的外部压力**：Circle 给出 2027 年 3 月的死线，机构侧抗量子化先于比特币协议定案——混合架构（传统 + 链上）的系统要同时服务两种密码体制，过渡期设计现在就要开始。
- **节点/钱包运维含义**：一旦路线定论，节点与钱包的升级排期、旧地址兼容策略将直接影响可用性，运维方应提前预案。

## 核心内容

- CoinDesk（2026-12-15）：Belshe 警告比特币在 SHRINCS 路线上处理不当恐"搬石砸脚"。
- SHRINCS 对应 bitcoin/bips#2407 提案；社区已有参考实现之外的 C++/C/Rust 多实现，测试向量每日交叉验证。
- 与 12-13 期 Adam Back"不宜只押 SHRINCS、保留椭圆曲线选项"同属一条路线之争，本期为更明确的风险警告。
- 相邻信号：Circle 宣布 2027 年 3 月前完成稳定币抗量子升级（缓存同日条目），机构侧时间表先行。

## 行动建议

- 节点与钱包运维方：将 BIP #2407 及其反对意见纳入协议升级跟踪清单，重点关注迁移与兼容性章节。
- 密码学/基础设施团队：研究其多实现 + 测试向量交叉验证的工程流程，用于自身密码升级项目。
- 涉币业务：短期无需迁移操作，按 14 篇（btc-migration-kit）做好公钥暴露敞口盘点即可。
