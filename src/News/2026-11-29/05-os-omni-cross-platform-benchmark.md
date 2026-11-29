---
title: "OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms（跨平台通用计算机操作 Agent 基准）"
shortTitle: "OS-Omni 跨平台 Agent 基准"
sidebarGroup: "2026-11-29"
order: 5
date: 2026-11-29
category:
  - "每日 AI 简报"
tag:
  - "前沿论文"
description: "HF 当日最高 114 赞：横跨 Windows/Ubuntu/macOS/iOS/Android/Web 的真机基准，用长程工作流检验通用计算机操作 Agent。"
---

# OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms（跨平台通用计算机操作 Agent 基准）

> 📅 2026-11-29 | 🏷️ 前沿论文 | ⭐ HF upvotes 114（当日最高）
> 🔗 原文：https://huggingface.co/papers/2611.34232

## 是什么

Hugging Face 当日点赞最高的论文（114 赞）：OS-Omni，一个跨平台"计算机操作 Agent"（Computer-Using Agent）基准与执行环境，覆盖 Windows、Ubuntu、macOS、iOS、Android 和 Web 六类环境，专门检验 Agent 能否完成跨系统、跨应用的长程真实工作流。

## 🔍 小白解读

### 先说几个词

- **Computer-Using Agent（计算机操作智能体）**：像人一样"用电脑"的 AI——会点鼠标、打字、切窗口、跨 App 完成任务，而不是只调用 API。
- **Benchmark（基准测试）**：一套标准化考卷，让不同 AI 在同样题目上比分数，方便横向选型。
- **长程工作流（Long-Horizon Workflow）**：需要几十步操作、跨多个应用才能完成的任务，比如"从邮件里取发票数据，填进网页表格，再把结果存到桌面"。
- **版本化波次（Versioned Waves）**：考题分批滚动更新，每批 300 题，防止开发者"背题"刷分。

### 这篇到底在说什么

现在每家厂商都说自己的 Agent "能操作电脑"，但各家测试都是自己搭的舞台：有人只考网页、有人只考手机，题还可能是静态截图，Agent 完全可能靠背答案过关。OS-Omni 做了三件事把考场变成"真考场"：第一，六大平台真机环境，Windows、macOS、iOS、Android、Ubuntu、Web 全覆盖；第二，考的是长程工作流而不是单点点击，任务带持久状态，一步做错后面全歪；第三，300 题一批、版本化滚动放题，新成绩必须在新题上产生。对被各种"Agent 完成率 XX%"宣传轰炸的企业买家来说，这提供了一个相对统一的标尺。

### 这跟普通人有什么关系

如果你在考虑买"AI 数字员工"帮你自动填表、处理文件、操作软件，这类基准的分数就是未来挑选产品的核心参考——就像买手机看跑分，虽然不能全信，但没有更省事的比较方式。

## 为什么值得架构师关注

- **采购决策有了统一标尺**：评估各家 GUI Agent/RPA 替代品时，OS-Omni 分数可作为横比基线，替代厂商自报的"定制完成率"。
- **真机环境提高结论可信度**：live 环境意味着分数更接近生产表现，静态基准的"背题失真"被部分消除。
- **长程工作流正是企业场景形态**：真实业务流程几乎都是跨应用长链路，单点演示类 benchmark 的分数参考价值有限。

## 核心内容

- 覆盖范围：Windows、Ubuntu、macOS、iOS、Android、Web 六类环境的 live 基准与执行环境。
- 任务设计：聚焦跨平台的通用型（Generalist）Agent 与长程工作流，而非单平台单点操作。
- 机制：以 300 个任务为一波、版本化波次滚动发布，缓解过拟合与题目污染。
- 热度：HF 当日 114 赞，为当日论文区最高，显示"统一 Agent 标尺"是强需求。
- 各家模型在 OS-Omni 上的具体得分缓存未收录，请以排行榜页为准。

## 行动建议

1. 把 OS-Omni 加入 Agent 平台选型清单：要求候选厂商提供其在该基准（或同等真机基准）上的可验证成绩。
2. 关注波次更新节奏，用新波次成绩判断厂商是真迭代还是刷旧题。
3. 若自研 GUI Agent，直接接入其执行环境做内部回归测试，替代自建真机农场的部分成本。
