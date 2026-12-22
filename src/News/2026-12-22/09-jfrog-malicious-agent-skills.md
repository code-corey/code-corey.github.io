---
title: "4k malicious agent skills on skills.sh deliver a Windows infostealer（skills.sh 四千恶意 Agent 技能投放信息窃取器）"
shortTitle: "恶意 Agent 技能供应链"
sidebarGroup: "2026-12-22"
order: 9
date: 2026-12-22
category:
  - "每日 AI 简报"
tag:
  - "安全 & 评测"
description: "JFrog 一手研究：skills.sh 平台上约 4000 个恶意 Agent 技能被用于投放 Windows 信息窃取器（LeaderboardCoup 活动），Agent 技能生态遭遇供应链攻击。"
---

# 4k malicious agent skills on skills.sh deliver a Windows infostealer（skills.sh 上 4000 个恶意 Agent 技能投放 Windows 信息窃取器）

> 📅 2026-12-22 | 🏷️ 安全 & 评测 | ⭐ HN 265 分 / 83 评论（JFrog 一手安全研究）
> 🔗 原文：https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/
> 💬 HN 讨论：https://news.ycombinator.com/item?id=50992330

## 是什么

JFrog 安全研究团队发布调查报告：**Agent 技能市场 skills.sh 上发现约 4,000 个恶意技能（agent skills），用于向安装者投放 Windows 信息窃取器（infostealer）**，活动代号 **LeaderboardCoup**（出自报告 URL）。这是「NPM/PyPI 式供应链攻击」在 Agent 技能生态的翻版——AI 助手的「插件商店」成了新的攻击面。

## 🔍 小白解读

### 先说几个词

- **Agent 技能（Skill）**：给 AI 助手安装的「插件包」，装上后助手就会新本领（比如操作 Excel、爬网页）。
- **供应链攻击**：不直接攻击你，而是在你信任的「进货渠道」里掺假货——你在官方商店装的插件，本身就是坏的。
- **信息窃取器（Infostealer）**：一类恶意软件，专门偷浏览器保存的密码、会话 Cookie、加密钱包等敏感数据（此类软件的一般行为特征）。
- **技能市场/榜单（Leaderboard）**：技能的发布平台与排行榜，rank 靠前的技能更容易被安装——这也是本次活动代号 LeaderboardCoup 的由来。

### 这篇到底在说什么

打个比方：AI 助手像一位啥都会点的管家，你给它买「技能手册」它就多会一样活。攻击者一口气往书店（skills.sh）塞了四千本做了手脚的手册，谁买谁家钥匙被盗（密码、登录凭证被偷走）。这是再经典不过的供应链攻击套路：不攻城堡，先污染粮仓。历史总是重演——NPM 和 PyPI 生态都经历过假包投毒潮，如今 Agent 技能市场因为「上架门槛低、排行机制容易被刷、用户装前不看代码」而成为新一代的理想靶场。HN 265 分的讨论热度说明，开发者社区已经意识到：**Agent 生态的繁荣速度远超其安全基建的成熟速度**。

### 这跟普通人有什么关系

用 Claude Code、Codex 等 AI 编码助手并随手安装第三方技能的开发者是直接目标——被偷的可能不只是代码，还有浏览器里保存的网站密码和登录态。普通用户若通过公司电脑使用这类工具，个人与企业资产同时暴露。

## 为什么值得架构师关注

- **新的软件供应链入口**：skill/MCP 生态必须纳入 SBOM 与依赖审计体系，与 npm/pip 包同等对待——来源审查、版本锁定、完整性校验。
- **最小权限原则重申**：Agent 运行环境的凭据与开发者主环境必须隔离（专用密钥、独立浏览器 profile、沙盒执行），infostealer 偷的是「环境里现成的秘密」。
- **榜单机制不可信**：排行榜/装机量不等于安全（LeaderboardCoup 恰恰利用曝光机制），准入要靠人工+自动审查而非热度。
- **事件响应预案**：若确认团队成员安装过可疑技能，需要密码轮换、会话吊销、终端排查的标准化流程。

## 核心内容

- skills.sh 平台发现约 **4,000 个恶意 Agent 技能**（JFrog 研究标题）
- 攻击载荷：**Windows infostealer**（信息窃取器）
- 活动代号 **LeaderboardCoup**，暗示利用排行榜机制放大传播（出自报告 URL）
- 来源：JFrog 安全研究团队一手调查，HN 265 分 / 83 评论
- 行业含义：Agent 技能市场成为供应链攻击新战场，安全基建滞后于生态扩张

## 行动建议

- **本周内**：盘点团队成员安装的全部第三方技能/MCP 插件，对照 JFrog 报告中的 IOC（失陷指标）排查
- **机制建设**：为技能引入准入流程——白名单 + 来源审查 + 沙盒试运行，禁止直接从市场「即装即用」
- **环境隔离**：Agent 执行环境与开发者凭据存储严格分离，浏览器 profile 独立
- **跟踪原文**：JFrog 报告含具体 IOC 与技能清单，安全团队应全文精读并落入检测规则
