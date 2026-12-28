---
title: "blood-browser：Blood 语言从零写的单文件无头浏览器（内置 MCP）"
shortTitle: "blood-browser 无头浏览器"
sidebarGroup: "2026-12-28"
order: 3
date: 2026-12-28
category:
  - "每日 AI 简报"
tag:
  - "值得研究的仓库"
description: "用 Blood 语言从零实现的无头浏览器：HTML、Markdown、截图、Playwright/Puppeteer/Selenium 兼容与 MCP 集成于一个文件，创建 3 天即 3289 星。"
---

# blood-browser：A headless browser written from scratch in Blood（用 Blood 从零写的单文件无头浏览器）

> 📅 2026-12-28 | 🏷️ 值得研究的仓库 | ⭐ 3289（7 天爆发窗口，2026-12-25 创建）
> 🔗 原文：https://github.com/context-dot-dev/blood-browser

## 是什么

一个用新兴编程语言 Blood 从零实现的无头浏览器：把 HTML 解析、Markdown 转换、截图、Playwright/Puppeteer/Selenium 兼容接口和 MCP 集成全部塞进「一个文件」。仓库创建仅 3 天即收获 3289 星，是本期 GitHub 缓存中增速最高的 AI 相关仓库。

## 🔍 小白解读

### 先说几个词

- **无头浏览器（headless browser）**：没有窗口界面的浏览器内核，专门给程序用——打开网页、点击、截图都靠它，像雇了个不上镜的替身演员。
- **MCP（Model Context Protocol）**：让 AI 模型统一调用外部工具的开放协议，相当于给 AI 配了一套「标准接口的插座」。
- **Playwright/Puppeteer/Selenium**：三种最流行的浏览器自动化框架，是测试和爬虫的行业标准工具。
- **Blood**：近几日在 GitHub 上走红的编程语言；本期缓存里同系生态还有 Base58 编解码库 blood58、Solana SDK blood-solana、EVM 实现 bevm 等多个仓库，多以「单文件 + 编译为 WebAssembly」为卖点。
- **单文件（one file）**：整个工具就是一份代码文件，拿来即用，没有复杂的安装依赖链。

### 这篇到底在说什么

AI Agent 要上网查资料、填表单、截图，背后都得驱动一个浏览器。传统方案是拖起一个完整的 Chromium：内存大、启动慢、还要维护 Playwright 依赖链。blood-browser 的做法很激进：不用现成内核，用 Blood 语言从零写一个无头浏览器，并且一个文件同时提供 Playwright、Puppeteer、Selenium 三种兼容接口外加 MCP 集成——意思是现有自动化脚本理论上可以少改动接入，AI 客户端也能通过 MCP 直接调用。3 天 3289 星说明「Agent 上网」这个需求痛点足够大，大量开发者愿意为一个更轻的方案投票。当然，从零写的浏览器能兼容多少真实网页（JS 渲染、反爬、复杂布局），还要打上问号，需要实践检验。

### 这跟普通人有什么关系

如果你用 AI 助手做信息汇总、比价、填表格，它上网又快又稳的背后就是这类工具。浏览器越轻，AI 助手跑在你自己电脑上的门槛就越低。

## 为什么值得架构师关注

- Agent 栈里浏览器执行环境通常是内存与故障率的大头（Chromium 实例管理、CDP 断连、资源泄漏）；单文件、可嵌入、MCP 原生的方案若成熟，有机会替换 Agent 沙箱里的整套 Playwright 依赖链。
- 「三框架兼容」若属实，迁移成本低——可以灰度接入做 A/B 对比。
- 风险面：项目仅 3 天大、无审计、无生产案例；「从零写浏览器」的 JS 引擎兼容性边界必须先测，不能直接进生产。

## 核心内容

- 定位：Blood 语言从零实现的无头浏览器，功能覆盖 HTML 解析、Markdown 输出、截图（据仓库描述）。
- 兼容层：同时提供 Playwright、Puppeteer、Selenium 兼容接口。
- AI 集成：内置 MCP 支持，可直接作为 Agent 工具接入。
- 数据：3289 星/创建 3 天（2026-12-25），语言标注 JavaScript，为本期 GitHub 缓存中增速最高仓库。
- 生态背景：同期 GitHub 出现多个 Blood 语言实现的基础库（blood58、blood-solana、bevm 等），该语言正处于爆发期，blood-browser 是其中的旗舰项目。

## 行动建议

按「评估试用」路径走：clone 后先拿 20 个自己业务里的真实页面（含重 JS 站点）测 HTML 抽取/截图一致性与内存占用，跑通后再考虑在 Agent 沙箱里灰度替换。生产采用建议等 1-2 个版本周期与第三方安全评估。
