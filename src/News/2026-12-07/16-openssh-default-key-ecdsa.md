---
title: "OpenSSH 默认密钥类型切换为 ECDSA NISTP384（一行默认值引爆 625 分讨论）"
shortTitle: "OpenSSH默认密钥改ECDSA"
sidebarGroup: "2026-12-07"
order: 16
date: 2026-12-05
category:
  - "每日 AI 简报"
tag:
  - "Web3 & Crypto"
description: "OpenSSH 上游把 ssh-keygen 默认密钥类型从 ed25519 改为 ECDSA NISTP384，同期并入 ML-DSA-87 复合签名支持——密码学信任动摇正在改写基础设施默认值。"
---

# OpenSSH: "switch default key type generated to ECDSA NISTP384"（OpenSSH 默认密钥类型切换为 ECDSA NISTP384）

> 📅 2026-12-05 | 🏷️ Web3 & Crypto | ⭐ HN 625分/335评论 · 上游 commit 一手（2026-12-03，djm）
> 🔗 原文：https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8

## 是什么

OpenSSH（全球 SSH 远程管理的事实标准）上游仓库的一个三行改动：`ssh-keygen` 生成密钥的默认类型从 `ed25519` 切换为 `ecdsa`（NIST P-384 曲线）。改动本身极小（`DEFAULT_KEY_TYPE_NAME` 常量换值），却在 HN 引爆 625 分、335 条评论——因为在「AI 发现密码学弱点、Google 被曝紧急更换 Chrome P-256 签名密钥」的这一周，基础设施默认参数的每一次变动都会被放在放大镜下解读。

## 🔍 小白解读

### 先说几个词

- **SSH 密钥类型**：你登录服务器用的「钥匙」有多种制式：RSA（最老）、ECDSA（椭圆曲线）、Ed25519（新一代椭圆曲线，性能好、实现简洁）。OpenSSH 上游改的是「你不加参数时默认给你配哪种钥匙」。
- **P-256 vs P-384（NIST 曲线）**：两种美国标准组织定义的椭圆曲线，P-384 的数学参数更长、安全余量更大。本周 Chrome 被曝在 NSA 警告前 11 天紧急更换 P-256 签名密钥（XDA 报道标题），「P-256 还稳不稳」成为敏感话题。
- **复合签名（composite ML-DSA-87 / ECDSA P-384）**：同一周 OpenSSH 并入的支持（HN 406 分条目）——「传统算法 + 后量子算法」两把锁一起上，任一把被攻破仍有另一把兜底，是密码学敏捷迁移的过渡形态。
- **ECDSA 的 nonce 陷阱**：ECDSA 签名每次要用一个随机数（nonce），只要 nonce 有统计偏差，私钥就可能被直接算出来（HN 讨论提到 PuTTY 曾因此翻车）——这是 Ed25519 设计上规避的经典坑。

### 这篇到底在说什么

打个比方：全世界的服务器管理员每天配钥匙，钥匙铺（OpenSSH）宣布「以后默认给你配 P-384 款式的锁芯，不再默认配 Ed25519」。commit 一手信息显示：这是 12 月 3 日由 OpenSSH 核心开发者 djm 提交、markus 确认的改动，diff 只有 3 行（`ssh-keygen.c` 的默认常量从 `ed25519` 换成 `ecdsa`，另涉默认位数定义）。commit 未附动机说明，于是 335 条评论分成了几个阵营：有人从纯技术角度比较（Ed25519 签名/验证性能更高、ECDSA 有 nonce 偏差风险的历史教训、且硬件安全模块 PKCS#11/TPM2 普遍不支持确定性 ECDSA，EdDSA 在实践中反而更稳）；有人结合本周背景解读为「在密码学信任动摇的当口，向参数余量更大的 NIST P-384 靠拢，并为复合后量子签名（ML-DSA-87 + ECDSA P-384）铺路」的保守化信号。无论真实动机如何，可确认的事实是：OpenSSH 在同一周内同时完成「默认密钥类型调整」与「复合后量子签名支持」两项密码栈升级。

### 这跟普通人有什么关系

运维人员和开发者会最先遇到：升级 OpenSSH 后，`ssh-keygen` 不加参数生成的钥匙制式变了——自动化脚本、CA 策略、审计规则里凡是写死 `ed25519` 的地方都要检查。普通用户无感知，但你的服务器登录安全底座正在悄悄换代。

## 为什么值得架构师关注

- **默认值即架构**：基础设施默认参数的变更是「无声的大规模迁移」——数百万台机器的新钥匙制式会在数月内完成切换，密钥库存与审计系统需兼容两种制式并存期。
- **P-384 信号意义**：从 Ed25519 转向 NIST P-384，叠加 Chrome P-256 紧急换钥、复合 ML-DSA 支持落地，指向同一判断：业界正在为「现行曲线信任度下调」预设缓冲（动机推断基于本周事件语境，官方 commit 未说明理由）。
- **迁移形态的样板**：「复合签名（传统 + 后量子）」作为过渡方案的工程可行性已在 SSH 生态验证，企业内部 SSH CA、代码签名、VPN 证书体系可直接参考这条路径。
- **运维影响清单**：known_keys 格式解析、证书 principal 策略、HSM/硬件钥匙的制式支持、合规审计基线——都需要把「默认制式已变」纳入变更管理。

## 核心内容

- 一手 commit（2026-12-03，djm 提交）：`ssh-keygen.c` 中 `DEFAULT_KEY_TYPE_NAME` 由 `ed25519` 改为 `ecdsa`（NISTP384），3 行改动，OpenBSD-Commit-ID 可溯（commit diff）。
- 同周 OpenSSH 上游加入复合 ML-DSA-87 / ECDSA P-384 签名支持（HN 406 分条目标题），后量子迁移在 SSH 生态落地。
- 本周相关背景：Google 在 NSA AI 密码学警告前 11 天紧急更换 Chrome 的 P-256 签名密钥（XDA 报道标题，hnw 源）；OpenBSD 官方动态站 Undeadly 发布了「Cryptography changes in OpenSSH」说明文（hnw 源）。
- HN 讨论（335 条）核心分歧：Ed25519 的确定性与性能优势 vs P-384 参数余量与合规惯性；ECDSA nonce 风险与硬件模块支持限制被反复提及（评论区观点）。
- 市场无关性提示：这是开源基础设施的密码栈演进，不涉及任何具体厂商产品变更。

## 行动建议

基础设施/安全团队：①盘点自动化流程中对 `ssh-keygen` 默认输出的假设（解析脚本、CA 策略、合规基线）；②评估在 SSH CA 层启用复合 ML-DSA 签名的灰度路径；③把「现行椭圆曲线信任余量收窄」纳入年度密码库存评审。普通开发运维：升级前读一遍变更日志即可。
