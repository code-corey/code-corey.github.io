---
title: "Google Antigravity ACP using custom-agent consumes 4x quota per token（Antigravity ACP 自定义代理被指每 token 消耗 4 倍配额）"
shortTitle: "Antigravity 代理 4 倍配额"
sidebarGroup: "2026-11-30"
order: 1
date: 2026-11-29
category:
  - "每日 AI 简报"
tag:
  - "工程 & Agent"
description: "GitHub issue 指控 Google Antigravity CLI 的 ACP custom-agent 模式每个 token 消耗 4 倍配额；HN 585 分/293 评论，编码代理的配额核算与计费透明度成焦点。"
---

# Google Antigravity ACP using "custom-agent" consumes 4x quota per token（Antigravity ACP 自定义代理被指每 token 消耗 4 倍配额）

> 📅 2026-11-29 | 🏷️ 工程 & Agent | ⭐ HN 585分/293评论
> 🔗 原文：https://github.com/google-antigravity/antigravity-cli/issues/1890
> 💬 HN 讨论：https://news.ycombinator.com/item?id=50686688

## 是什么

开发者在 Google Antigravity CLI 仓库提交 1890 号 issue，指控通过 ACP 协议以 custom-agent（自定义代理）方式使用时，每个 token 会被消耗 4 倍配额。该议题在 HN 获得 585 分/293 条评论，成为编码代理工具链成本话题的焦点讨论。

## 🔍 小白解读

### 先说几个词

- **Antigravity**：Google 推出的 AI 编码平台/工具链，围绕「代理式开发」组织工作流，CLI 是其命令行入口。
- **ACP（代理通信协议）**：让 AI 编码代理与编辑器、客户端等外部程序互相通信的协议；有了它，不同工具可以像插座一样互相插接。
- **custom-agent（自定义代理）**：不使用内置代理、而是接入你自己定义的代理配置的运行方式。
- **配额（Quota）**：订阅制 AI 工具按 token 用量扣减的「流量包」；用超了就要等重置或加钱。
- **Token**：模型处理文本的最小计量单位，大约相当于半个到一个英文单词。

### 这篇到底在说什么

打个比方：你订阅了一个「按流量计费」的导航 App，结果发现只要用「自定义路线」功能，同样的路程会被按 4 倍里程扣流量。这个 issue 指控的就是类似的事——用 Antigravity CLI 的 ACP custom-agent 模式干活时，同样多的 token 被扣掉 4 倍配额。对于拿它干重活的开发者来说，这不是小事：同样的订阅费，实际能干的活可能只有标称的四分之一。HN 上 293 条评论的争论核心，除了技术原因（代理编排层是否重复计量），更在于计费口径是否透明——用户应该能在扣费前知道「这种模式怎么算钱」。

### 这跟普通人有什么关系

只要你的团队按订阅/配额方式使用 AI 编码工具，这类「隐性倍率」就会直接吃掉预算。选型时不能只看标价，还要实测同一任务在不同模式下的真实消耗。

## 为什么值得架构师关注

- **成本模型必须按「实测倍率」校准**：Agent 编排层（客户端、协议适配、代理配置）可能引入重复计量，容量规划时不能按官方标称值线性外推。
- **计费透明度应纳入选型评估项**：工具是否提供按请求/按模式的用量明细，直接决定成本事故能否被及时发现。
- **混合模式的成本差可达数倍**：同一团队内「内置代理 vs 自定义代理」的均价可能相差 4 倍，任务路由策略（什么活走哪条通道）需要显式设计。

## 核心内容

- 指控来源：google-antigravity/antigravity-cli 仓库 issue #1890，标题即「ACP custom-agent 每个 token 消耗 4 倍配额」。
- 热度信号：HN 585 分/293 评论，为本期 AI 工具链类最高热度议题之一。
- 争议点：custom-agent 模式下的配额计量口径与官方定价页的标称不一致（以 issue 与官方回复为准）。
- 影响面：所有通过 ACP 接入自定义代理的 Antigravity 用户，以及按配额订阅计费的团队。
- Google 官方回应内容缓存未收录，后续进展以仓库 issue 为准。

## 行动建议

1. 使用 Antigravity 的团队：拉取近两周用量明细，对比内置模式与 custom-agent 模式的实际扣费倍率。
2. 在内部 AI 工具成本看板中增加「按模式拆分」的计量维度，出现异常倍率自动告警。
3. 选型评估时把「计费透明度/用量明细 API」列为必查项；在官方修复前，重负载任务可暂缓走 custom-agent 通道。
