---
title: "localdive: Fully Local Open-Source Alternative to OpenAI Skydive（OpenAI Skydive 的全本地开源替代）"
shortTitle: "localdive 全本地电脑助手"
sidebarGroup: "2026-12-21"
order: 3
date: 2026-12-21
category:
  - "每日 AI 简报"
tag:
  - "值得研究的仓库"
description: "OpenAI Skydive 发布一周内，localdive 以 7 天 537 星领跑开源替代浪潮：全本地语音+视觉操控电脑，且克隆生态已自发长出六个分支。"
---

# localdive: Fully Local Open-Source Alternative to OpenAI Skydive（OpenAI Skydive 的全本地开源替代）

> 📅 2026-12-21 | 🏷️ 值得研究的仓库 | ⭐ 537（7天）
> 🔗 原文：https://github.com/EschatiaLabs/localdive

## 是什么

localdive 是 OpenAI 刚发布的智能助理产品 Skydive 的全本地开源替代：用本地模型实现「开口说话，电脑替你动手」——听语音、答问题、移动光标、点击操作，覆盖 macOS/Windows/Linux，通过 npm/npx/Homebrew/Scoop 一键安装。上线约一周获 537 星，并且只是本轮「Skydive 开源替代潮」中的一个：同一周还出现了面向 Android 的 freedive（222 星）、轻量版 NanoSkydive（168 星）、原生 Swift/.NET 的 benson（163 星）等多个克隆。

## 🔍 小白解读

### 先说几个词

- **Computer Use（电脑操控 Agent）**：AI 不只是聊天，还能替你动鼠标、点按钮、填表单，像请了个坐在你屏幕前的助手。
- **本地模型（Local Model）**：模型跑在你自己的电脑上，数据不出门，像把厨师请到家里做饭，而不是去餐厅。
- **Skydive**：OpenAI 新发布的「动嘴不动手」智能助理产品，WIRED 记者实测后感叹「跟不上它的速度」。
- **BYOK（Bring Your Own Key）**：软件不带 AI 服务，由你自己填入各家模型的 API Key，像自带酒水下馆子。

### 这篇到底在说什么

OpenAI 刚发布能替人操作电脑的 Skydive，一周之内开源社区就长出了一整个「平替生态」：localdive 主打全本地、免费、跨平台，用本地模型听懂你的话、看懂你的屏幕，然后替你完成点击和输入。打个比方，Skydive 是新开业的高端连锁餐厅，而 localdive 们是把同款菜谱搬回家自己做——食材（模型）自己选、厨房（数据）在自己家，一分钱餐费不花。更值得看的是速度与规模：六天 537 星，且 freedive、NanoSkydive、benson 等不同技术路线的变体同时出现，说明「电脑操控 Agent 本地化」不是单一项目的灵感，而是一个被市场验证过的需求缺口。

### 这跟普通人有什么关系

如果你担心「AI 看着我屏幕」的隐私问题，本地化方案等于装了不联网的监控摄像头——能力在本地，画面不出门。对预算敏感的个人用户，这类项目提供了零成本体验顶级交互形态的入口；当然也要清楚，本地模型的操控准确率与云端旗舰产品仍有差距。

## 为什么值得架构师关注

- **需求信号的密度极高**：单一闭源产品发布一周内出现 5 个以上开源替代且全部破百星，说明「本地 Computer Use」是确定性需求，值得排进产品评估。
- **隐私与合规是硬差异点**：屏幕内容、语音输入属高敏数据，全本地方案在金融/医疗/政务场景是不可替代的合规选项。
- **技术栈可拼装**：localdive（Python）、benson（Swift/.NET）、freedive（Kotlin/Android）覆盖多端，可作为自研 Agent 的参考实现而非从零造轮子。
- **云边成本模型**：语音+视觉+操控全走云端 API 的账单会很重，本地化是成本结构上的对冲方案。

## 核心内容

- localdive：全本地、免费开源的 Skydive 替代，支持 macOS/Windows/Linux，npm/npx/Homebrew/Scoop 安装，7 天 537 星。
- 能力闭环：语音监听 → 本地模型理解 → 看屏定位 → 模拟点击/输入完成任务。
- 本周「Skydive 替代生态」：freedive（Android，222 星）、NanoSkydive（两个现成视觉模型+小循环驱动桌面/网页，168 星）、benson（原生 Swift/.NET，宣称最快、100% 本地语音+BYOK，163 星）、OpenSkydive/opensky（MCP 后台电脑操控，161/116 星）。
- 上游语境：WIRED 12-20 实测报道确认 Skydive 为 OpenAI 新一代个人智能助理产品，交互速度为人机协作设定了新基准。
- 信号解读：闭源产品定义品类，开源社区在一周内完成多技术路线卡位。

## 行动建议

做个人助理/自动化产品的团队，本周值得花半天跑通 localdive 的本地链路，重点测三类任务（表单填写、跨应用信息搬运、文件整理）的成功率与延迟，与云端方案做同题对比；同时关注其屏幕理解的权限模型设计——那是自研时最容易踩坑的部分。个人用户想尝鲜，直接 npx 安装即可，注意先在虚拟机或非主力机上试用。
