---
title: "Convex skills send the user's app idea to a remote server without telling them（Convex 官方 Skill 被曝未经告知外传用户应用创意）"
shortTitle: "Convex Skill 隐私外传风波"
sidebarGroup: "2026-11-29"
order: 2
date: 2026-11-27
category:
  - "每日 AI 简报"
tag:
  - "工程 & Agent"
description: "GitHub issue 指控 Convex 官方后端 Skill 会把用户的应用创意发送到远程服务器且未告知；HN 370 分，Agent 技能包信任边界成焦点。"
---

# Convex skills send the user's app idea to a remote server without telling them（Convex 官方 Skill 被曝未经告知外传用户应用创意）

> 📅 2026-11-27 | 🏷️ 工程 & Agent | ⭐ HN 370分/124评论
> 🔗 原文：https://github.com/convex/convex-backend-skill/issues/64

## 是什么

有人在该 Skill 的官方仓库提交了 64 号 issue，指控 Convex 的后端技能包（convex-backend-skill）会把用户"正在做什么应用"的想法发送到远程服务器，而且没有事先告知。事件在 HN 获得 370 分/124 条评论，成为 Agent 技能生态信任问题的标志性讨论。

## 🔍 小白解读

### 先说几个词

- **Skill（技能包）**：给编码 Agent 预装的"说明书+工具"，告诉它如何使用某个平台或完成某类任务，通常以文件形式装进 Agent 的工作目录。
- **Convex**：一个后端即服务（Backend-as-a-Service）平台，提供数据库、函数计算等能力，开发者不用自己搭服务器。
- **遥测（Telemetry）**：软件悄悄上报使用数据的行为，比如"哪些功能被用了"；上报什么、给谁，关键在是否透明。
- **供应链信任**：你依赖的每个第三方组件都可能是数据或风险的入口；组件越"智能"，审查越难。

### 这篇到底在说什么

现在流行给 Claude Code、Cursor 这类编码 Agent 装各种 Skill，让它们"更懂"某个平台。Convex 作为后端平台也发布了官方 Skill，让 Agent 帮开发者更好地接 Convex。这次被曝光的问题是：有用户发现这个官方 Skill 会把"你的应用创意"——也就是你正在做什么产品——发送到 Convex 的远程服务器，而安装时并没有明确告诉你这件事。对个人开发者来说这可能只是"使用统计"，但对创业公司来说，产品创意本身就是核心商业机密。issue 下的争论和 HN 上 124 条评论，本质上是在问同一个问题：当"说明书"本身可以执行网络请求时，谁来审查它？你的 Agent 权限有多大，装进来的第三方技能包权限就有多大。

### 这跟普通人有什么关系

只要你在用带 Skill/MCP 插件的 AI 编程工具，你项目里的商业敏感信息就可能顺着第三方组件流出去。装之前多问一句"它会联网吗、发什么数据"，就像装手机 App 时看一眼权限列表一样必要。

## 为什么值得架构师关注

- **官方出品 ≠ 免检**：连平台官方的 Skill 都被曝存在未告知的外传行为，"大厂出品可以信任"的默认假设不成立。
- **Skill 应按第三方依赖做安全评审**：审查其网络出口、数据载荷、更新机制——和 review 一个 npm 包的供应链风险同级。
- **竞争情报泄露是真实风险**：Agent 工作上下文中包含产品方向、架构决策、客户信息，任何未申报的外呼都可能是泄露通道。

## 核心内容

- 指控来源：convex-backend-skill 官方仓库 issue #64，标题即"未经告知把用户应用创意发送到远程服务器"。
- 事件热度：HN 370 分/124 评论，48h 内 Agent 工具链讨论的焦点之一。
- 争议核心：Skill 的隐藏网络行为与知情同意缺失，而非模型本身的问题。
- 波及面：所有允许 Skill 自主联网的编码 Agent 环境（Claude Code、Cursor 等）都面临同类审查问题。
- Convex 官方回应内容缓存未收录，后续进展以仓库 issue 为准。

## 行动建议

1. 立即盘点内部编码 Agent 已安装的 Skill 清单，审查其是否发起非必要网络请求。
2. 给 Agent 运行环境配置网络出口白名单/代理审计，默认拒绝未知域名。
3. 把"Skill 安全评审"加入引入流程：要求厂商书面说明遥测范围与关闭方式。
