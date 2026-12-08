---
title: "Dictator for Windows（开源个人 AI Agent 全家桶登陆 Windows）"
shortTitle: "Dictator开源Win Agent"
sidebarGroup: "2026-12-08"
order: 4
date: 2026-12-03
category:
  - "每日 AI 简报"
tag:
  - "值得研究的仓库"
description: "5 天 819 星：Telegram 官方 macOS Dictator 模式的独立 Windows 移植——桌面/Chrome/文件控制、Docker 隔离、手机派活、Deep Memory，SHA-256 供应链校验。"
---

# Dictator for Windows: an open-source Hermes AI agent for your PC（开源个人 AI Agent 全家桶登陆 Windows）

> 📅 2026-12-03 | 🏷️ 值得研究的仓库 | ⭐ 819 星（创建 5 天）· Python · 7 天爆发窗口
> 🔗 原文：https://github.com/sarvarbekabdupattoyev/dictator-win

## 是什么

Dictator for Windows 是一个免费开源的 Windows 个人 AI Agent：基于 Nous Research 的 Hermes Agent，可以用 Windows UI Automation 操作桌面应用、驱动 Chrome 搜索网页、管理文件和 Outlook 日历，既可以直接跑在你的 PC 上，也可以跑在一个隔离的 Docker（Debian 容器）环境里。它支持从桌面聊天或你自己的 Telegram bot 给 Agent 派活（定时任务、后台监控聊天群、活动日志审计），并内置 Deep Memory（Hindsight + PostgreSQL 在本地存储事实与记忆图谱）。项目自称是 Telegram 官方 macOS 版 Dictator 的独立 Windows 移植，创建 5 天获得 819 星。

## 🔍 小白解读

### 先说几个词

- **Hermes Agent**：Nous Research 开源的 Agent 框架，是这个项目的「发动机」。Dictator 在它之上做了 Windows 化的整车改装。
- **Docker 隔离执行**：Agent 的所有操作都关在一个「沙盒集装箱」里跑，碰不到你 Windows 真实账户的权限——它要删文件也只能删沙盒里的。这是个人 Agent 安全性的关键开关。
- **Deep Memory / 记忆图谱**：Agent 把对话里提取的事实存成一张「谁和谁有什么关系」的图（本地 PostgreSQL），下次对话能想起来。README 也诚实地提示：如果你选云端模型，事实抽取会把对话片段发给该模型厂商。
- **UI Automation**：Windows 系统级的「模拟人操作界面」接口——让 Agent 像人一样点按钮、填表单，而不是依赖每个软件专门开放 API。

### 这篇到底在说什么

打个比方：这相当于给你的 Windows 电脑雇了一个住家助理，而且给了你三种「信任档位」：全托（native 模式，助理拿你的钥匙随便进屋）、半托（Docker 隔离，助理住进带监控的客房）、远程遥控（你出门在外，用 Telegram bot 隔空派活：「帮我总结一下刚才那个群的聊天」）。README 里最值得注意的细节是安装器的供应链设计：uv、Python 3.12.15、Hermes Agent、Ollama 等每个组件都从固定来源下载并校验 SHA-256 或签名，装不上就整体中止、绝不留下半残环境——这在个人 Agent 项目里相当少见。模型接入则是「全都要」：ChatGPT/Claude/OpenRouter/Grok/本地 Ollama/LM Studio 任选，本地 Whisper 做语音听写，适合不想把数据交给单一云厂商的用户。

### 这跟普通人有什么关系

Windows 重度用户：这是目前少有的「装完就能用」的开源个人 Agent——能用 Telegram 远程指挥家里电脑干活，隐私敏感的部分（记忆、听写）可以全本地。普通上班族：把它当「个人自动化入门套餐」来理解即可，真正上手需要一点折腾能力（Docker、API key）。

## 为什么值得架构师关注

- **个人 Agent 的安全参考架构**：native/隔离双模式 + Allow/Ask/Never 三级权限 + 活动日志审计 + 本地记忆存储——这四件套是消费级 Agent 产品的安全基线模板，比多数自研方案完整。
- **供应链校验做到安装器层**：每个依赖 pin SHA-256/commit/签名，任何一步失败即中止——直接回应了「Agent 产品供应链投毒」这个本周热点议题（参见同期论文第 06 篇的投毒风险）。
- **「官方项目社区移植」模式**：Telegram 官方只发了 macOS 版，社区把整套模式移植到 Windows 并 5 天拿到 819 星——跨平台缺口是社区项目的机会窗口，产品团队可关注同类「官方版未覆盖平台」的需求信号。
- **本地记忆图谱的成本结构**：Hindsight + PostgreSQL 全本地意味着零云成本但吃本机资源，云端事实抽取则有隐私外泄面——两种模式的取舍值得在内部 Agent 平台设计时对照评估。

## 核心内容

- 能力矩阵（README）：Windows/Chrome 控制（UI Automation + 文件 + Outlook 日历/提醒）、Telegram 账号与 bot 接入（Allow/Ask/Never 规则）、定时任务与后台聊天监控、活动日志。
- 执行隔离（README）：Hermes 可跑在 Docker Desktop 的 Debian 容器中（独立工作区、可配置网络）；native 模式则以当前 Windows 用户权限运行。
- Deep Memory（README）：Hindsight + PostgreSQL 本地存储事实与记忆图谱；README 明确提示选云模型时事实抽取会外发对话片段。
- 模型与扩展（README）：云端（ChatGPT plan/Claude/OpenAI/OpenRouter/Grok）与本地（Ollama/LM Studio）任选，支持 MCP 工具与技能包，本地 Whisper 听写。
- 安装器供应链（README）：uv 0.13.5、Python 3.12.15、VC++ 运行库、Hermes Agent 等全部 pin 来源并校验 SHA-256/Authenticode 签名，失败即中止安装。

## 行动建议

做内部 Agent 平台的团队：把 README 的权限模型（Allow/Ask/Never）、隔离模式、供应链校验清单抄走当 checklist。个人用户：想试先看隐私文档（PRIVACY.md），选 Docker 隔离 + 本地模型组合最稳妥；只想要 Telegram 远程控制电脑的核心功能再逐步放开权限。安全团队：值得读它的安装器实现，作为「Agent 类产品安装可信链」的参考实现，其余了解即可。
