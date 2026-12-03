---
title: "unprompted — Art-directed web design engine & anti-slop filter for AI coding agents（unprompted：给 AI 编程 Agent 的艺术设计引擎与反垃圾过滤器）"
shortTitle: "unprompted反AI味设计引擎"
sidebarGroup: "2026-12-03"
order: 4
date: 2026-11-29
category:
  - "每日 AI 简报"
tag:
  - "值得研究的仓库"
description: "527 星（7 天爆发）：让 AI 生成的前端不再千篇一律——6 种 WCAG 无障碍原型、Tailwind v4/shadcn 导出、25 条规则的 CLI 质量门 + 自动修复，外加 5 工具 MCP Server。"
---

# unprompted — Art-directed web design engine & anti-slop filter for AI coding agents（unprompted：给 AI 编程 Agent 的艺术设计引擎与反垃圾过滤器）

> 📅 2026-11-29 | 🏷️ 值得研究的仓库 | ⭐ ⭐527（7天爆发）
> 🔗 原文：https://github.com/mocasus/unprompted

## 是什么

一个「反 AI 味」的前端工程化工具箱，专为 AI 编程 Agent（Claude Code、Cursor 等）设计。它把「艺术指导」变成确定性规则：内置 6 种符合 WCAG 无障碍标准的设计原型、可导出 Tailwind v4 与 shadcn 组件、提供 25 条规则的 CLI 质量门与自动修复器，并附带 5 个工具的 MCP Server。发布 4 天获 527 星。它解决的问题是：AI 生成的前端代码功能上能跑，视觉上却千篇一律、可访问性差、充满「AI 感」。

## 🔍 小白解读

### 先说几个词

- **AI slop（AI 垃圾感）**：AI 批量生成内容的那种千篇一律审美——渐变紫配色、圆角卡片、emoji 堆砌、空洞文案。就像连锁快餐的标准化味道，能吃但没有记忆点。
- **WCAG**：Web Content Accessibility Guidelines，网页无障碍国际标准（对比度、键盘导航、屏幕阅读器兼容等）。对企业网站在很多司法辖区是合规要求。
- **Design archetype（设计原型）**：预设的视觉风格框架（比如「极简瑞士风」「粗野主义」），给 AI 一个明确的美学边界，防止它自由发挥成大杂烩。
- **质量门（Quality Gate）**：在代码提交前自动检查是否违反规则的关卡，类似代码规范检查（lint），但检查的是设计质量。
- **MCP Server**：让 AI Agent 通过标准协议调用本工具的接口服务。

### 这篇到底在说什么

打个比方：AI 编程助手就像一个手速飞快但毫无审美训练的实习生，写出来的网站都是「紫色渐变 + 圆角卡片」三件套。unprompted 干的事，是给这个实习生发一本《设计规范手册》加一个「验收清单」：手册（6 种设计原型）告诉它这次要走什么风格，验收清单（25 条规则）在它交活前逐项检查——对比度够不够、间距是否一致、是不是又用了那些烂大街的默认样式——不合格就自动修。所有产出都对齐 Tailwind v4 和 shadcn 这两套主流前端体系，并可以通过 MCP 让 Agent 直接调用。本质上，它把「设计品味」从玄学变成了可执行的规则文件，让 AI 生成的前端质量可检查、可修复。

### 这跟普通人有什么关系

小公司用 AI 做官网和内部工具越来越普遍，「一眼 AI 味」的界面会影响客户信任；而人工设计审查费时费钱。这类工具让不懂设计的开发者也能产出合规、专业的前端。如果你的产品面向公众，WCAG 合规还能帮你规避法律风险。

## 为什么值得架构师关注

- **「AI 产出质量确定性」的新模式**：与 vibe coding 相对，用规则文件 + CLI 质量门把设计质量变成 CI 可执行的断言——同样的模式可推广到文案、API 设计规范等领域。
- **与主流栈对齐降低采纳成本**：Tailwind v4 + shadcn 是当前 AI coding 工具生态的事实默认栈，导出物直接进现有组件体系，不引入新依赖。
- **MCP 形态意味着可编排**：5 个工具的 MCP Server 可以嵌进既有 Agent 流水线（生成→审查→修复），作为质量环节而非独立产品。
- **可访问性即合规**：把 WCAG 检查前移到 AI 生成时点，比上线后整改便宜得多；对有 ADA/EAA 合规义务的团队是实际风控项。
- **风险提示**：规则式「审美」只能保证下限；25 条规则的覆盖面与误报率需要在自己代码库上实测。

## 核心内容

- 6 种符合 WCAG 的设计原型（archetypes）作为 AI 生成前端的风格边界。
- 支持 Tailwind v4 与 shadcn 双导出，产物直接兼容主流前端工程。
- 25 规则 CLI 质量门 + auto-fixer：提交前自动检查并修复 AI 生成代码的设计问题。
- 内置 5 工具 MCP Server，供 Claude Code、Cursor 等 Agent 直接调用。
- JavaScript 实现，创建于 2026-11-29，4 天内获 527 星（7 天爆发窗口）。

## 行动建议

- 前端平台团队：选一个内部工具型页面试点——让 Agent + unprompted 生成，人工评审 25 条规则的误报/漏报，评估能否纳入 CI。
- 做多品牌/白标产品的团队：评估用 archetypes 机制沉淀自有品牌设计规范，替代人工 design review 的一轮。
- 无前端 AI 化需求的团队：了解即可，但其「规则文件 + 质量门」的 Agent 治理模式值得借鉴。
