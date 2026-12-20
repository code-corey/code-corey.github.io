---
title: "web-casa/divemakeup：30 MB 开源版 OpenAI Skydive（语音操控电脑的桌面 Agent）"
shortTitle: "开源版 Skydive"
sidebarGroup: "2026-12-20"
order: 4
date: 2026-12-17
category:
  - "每日 AI 简报"
tag:
  - "值得研究的仓库"
description: "Go 编写的开源桌面语音 Agent：实时语音、屏幕标注、默认只读、BYOK 多模型与 MCP，30 MB 单文件横跨三平台，7 天 1k 星 + HN 293 分。"
---

# Open-source ~30 MB Go alternative to OpenAI Skydive（开源版 OpenAI Skydive：语音操控电脑的桌面 Agent）

> 📅 2026-12-17 | 🏷️ 值得研究的仓库 | ⭐ ⭐1k（7天）+ HN 293分/124评论
> 🔗 原文：https://github.com/web-casa/divemakeup
> 💬 HN 讨论：https://news.ycombinator.com/item?id=50947359

## 是什么

divemakeup 是 OpenAI 桌面 Agent 产品 Skydive 的开源平替：约 30 MB 的 Go 实现，支持实时语音对话、跨应用屏幕标注，**默认只读**（不主动改你的系统），模型自带（BYOK：Qwen、Gemini Live、OpenAI、Ollama 均可接入），并支持 MCP 协议。覆盖 macOS 14+/Windows/Linux。7 天 1038 星，同时登上 HN 首页（293 分/124 评论）。

## 🔍 小白解读

### 先说几个词

- **OpenAI Skydive**：OpenAI 推出的让 ChatGPT"看着你的屏幕替你操作电脑"的产品（The Decoder 报道其通过实时视频控制计算机）。Axios 同期报道其内部存在"安全噩梦"，这是开源平替集中爆发的背景。
- **BYOK（Bring Your Own Key）**：自带 API 密钥。软件只提供壳，大脑（大模型）你自己选——数据发给哪家、花多少钱，都由你决定。
- **MCP（Model Context Protocol）**：AI 工具生态的通用插头标准，让 Agent 能以统一方式连接外部工具与数据。
- **默认只读（Read-only by default）**：Agent 初始只能"看"不能"改"，要动你的文件、点你的按钮需显式授权。这是桌面 Agent 安全设计的关键开关。

### 这篇到底在说什么

OpenAI 刚让 ChatGPT 学会"看屏幕替你干活"，市场上立刻冒出一批开源平替，divemakeup 是其中完成度最高、讨论最热的一个。它用 30 MB 的 Go 程序实现了核心体验：你说一句话，它看着屏幕帮你找信息、标注界面。打个比方：OpenAI 卖的是整机，这个项目给了你一张装机光盘——CPU（模型）用谁家的自己插。默认只读的设计明显吸取了桌面 Agent 的安全争议教训。7 天破千星 + HN 293 分说明"本地可控、模型可选"的桌面 Agent 是真实刚需。

### 这跟普通人有什么关系

不想把屏幕内容全交给 OpenAI、又想体验"AI 帮我操作电脑"的用户，可以用自己的密钥甚至本地模型（Ollama）跑一个。对小公司来说，这意味着桌面自动化助手不再绑定单一厂商。

## 为什么值得架构师关注

- **选型对照组**：评估桌面 Agent 落地时，divemakeup 提供了与厂商方案（Skydive）的对照样本：成本（BYOK 自控）、数据边界（可本地模型）、权限模型（默认只读）三个维度都值得纳入评估表。
- **安全设计范本**："默认只读 + 显式授权升级"应成为所有内部桌面 Agent 的基线；Axios 报道的 Skydive 安全问题说明这一层不能省。
- **Go + 单文件的交付形态**：30 MB 免安装、三平台一致，适合企业内网批量分发；对比 Electron 类方案显著降低攻击面。
- **MCP 兼容**：可直接挂接企业内部 MCP 工具（工单、知识库），改造为受控的内部助手成本可控。

## 核心内容

- 仓库 web-casa/divemakeup，Go 实现，约 30 MB，支持 macOS 14+/Windows/Linux。
- 功能：实时语音、跨应用点击式屏幕标注；默认只读；BYOK 支持 Qwen、Gemini Live、OpenAI、Ollama；支持 MCP。
- 2026-12-17 创建，7 天窗口 1038 星；HN 293 分/124 评论。
- 背景信号：开源 Skydive 平替同期集中爆发（localdive、NanoSkydive、freedive 等），而 Axios 报道 Skydive 存在安全隐患——"可控性"是这波平替的核心卖点。

## 行动建议

1. 在隔离虚拟机里试用：接入自家模型密钥，测试语音指令→屏幕操作的准确率与误操作率。
2. 重点审计其权限模型：默认只读如何升级为写入、授权粒度是否到应用级，评估能否满足公司合规要求。
3. 若内部有"带屏助手"需求，可 fork 后替换为企业 MCP 工具集做 PoC；生产采用前关注其社区活跃度与安全响应速度。
