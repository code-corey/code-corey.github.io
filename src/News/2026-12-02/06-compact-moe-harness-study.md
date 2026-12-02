---
title: "What Compact MoE Models Reveal About Coding Harnesses（紧凑 MoE 模型揭示编码 Harness 的隐藏变量）"
shortTitle: "小模型×编码Harness实测"
sidebarGroup: "2026-12-02"
order: 6
date: 2026-12-02
category:
  - "每日 AI 简报"
tag:
  - "前沿论文"
description: "同一紧凑 MoE 模型在 5 种编码 harness 下解决 413 个真实 issue：相近总分掩盖完全不同的解题集合，模型与 harness 必须组合评估。"
---

# What Compact MoE Models Reveal About Coding Harnesses

> 📅 2026-12-02 | 🏷️ 前沿论文 | ⭐ HF upvotes 3
> 🔗 原文：https://huggingface.co/papers/2611.38385

## 是什么
为什么同一个紧凑开源模型在一个编码 harness 里能修的 issue，换一个就修不了？论文用 4 个紧凑 MoE 模型（Qwen3-Coder-30B-A3B、Nemotron-Nano-3-30B、gpt-oss-20b、Gemma-4-26B-A4B）× 5 个主流 harness（Codex CLI、OpenCode、mini-SWE-agent、SWE-agent、DeepSeek harness）在 413 个 SWE-bench-Live MultiLang issue 上实测：总分相近的组合，实际解决的 issue 集合差异巨大。

## 🔍 小白解读

### 先说几个词
- **MoE**：混合专家模型——总参数量大，但每个词只激活一小部分「专家」，推理成本低。
- **Harness**：包住模型的工程脚手架：提示词、工具、执行循环、沙箱（见 02 号）。
- **SWE-bench**：用真实 GitHub issue 修函数、跑测试的编码能力基准。
- **解集**：不是总分，而是「具体做对了哪些题」的集合。
- **模型×harness 交互效应**：同一模型在不同 harness 下能力表现系统性变化。

### 这篇到底在说什么
打个比方：四个学生（模型）分别用五套考场规则（harness）参加同一场 413 题的考试。总分接近的两个学生，错题本可能完全不同——一个擅长 A 类题，另一个擅长 B 类。这说明「分数」掩盖了「能力结构」，而且考场规则本身就在改变学生的发挥。论文把 4×5 组合全部跑了一遍，所有配置公开，还做了跨模型的共同队列校验，结论指向：**编码能力是「模型 + harness」的联合属性，不是模型单独的属性**。

### 这跟普通人有什么关系
你看到的「AI 编程工具哪家强」榜单，可能只是某个模型配某个 harness 的成绩单；换一个工具壳，同一个模型的排名可能翻盘。

## 为什么值得架构师关注
- 选型直接影响：评估编码模型必须连同目标 harness 一起测，「模型榜排名」不可迁移。
- 对「模型固定、harness 自研」的内部 agent 平台团队，论文提供了 harness 影响的量化证据，支持把工程投入押在 harness 上。
- 受测模型均为 20–30B 级紧凑 MoE（低推理成本档），结论对成本敏感的私有化部署最有参考价值。
- 注：upvotes 仅 3，但属「对架构决策有直接影响」型论文——价值在实证设计而非热度。

## 核心内容
- 模型：Qwen3-Coder-30B-A3B、Nemotron-Nano-3-30B、gpt-oss-20b、Gemma-4-26B-A4B。
- Harness：Codex CLI、OpenCode、mini-SWE-agent、SWE-agent、DeepSeek harness。
- 任务：413 个 SWE-bench-Live MultiLang issue；全部配置公开 + 三模型×四 harness 共同队列校验。
- 核心发现：相近得分掩盖不同解集——强交互效应。

## 行动建议
立即检查内部编码模型评测是否绑定了实际使用的 harness；采购对比时要求供应商注明 harness 配置；把「跨 harness 解集差异」纳入 PoC 验收指标。
