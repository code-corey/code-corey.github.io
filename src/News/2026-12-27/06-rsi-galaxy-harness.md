---
title: "RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents（RSI-Galaxy：让智能体 Harness 自动进化的框架）"
shortTitle: "RSI-Galaxy Harness"
sidebarGroup: "2026-12-27"
order: 6
date: 2026-12-27
category:
  - "每日 AI 简报"
tag:
  - "前沿论文"
description: "HF 34 赞：把 Prompt/Plan/Tool/Memory/Compact 五大 Harness 模块的优化自动化，用固定主循环+按需激活的「Generate→Analyze→Evolve」循环实现 agent 自我改进。"
---

# RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents（RSI-Galaxy：让智能体 Harness 自动进化的框架）

> 📅 2026-12-27 | 🏷️ 前沿论文 | ⭐ HF upvotes 34
> 🔗 原文：https://huggingface.co/papers/2612.41368

## 是什么

一篇 agent 工程论文：认为长程 agent 的成败关键不在模型本身，而在外围的 **harness（脚手架）**——即支配提示词、规划、工具、记忆与上下文工程的整套机制。论文提出递归自我改进框架 RSI-Galaxy，自动进化这套脚手架（HF 34 赞）。

## 🔍 小白解读

### 先说几个词

- **Harness（脚手架）**：包裹在模型外面的整套工程机制——提示词怎么写、工具怎么给、记忆怎么存、上下文怎么压缩。同一个模型，脚手架不同，表现天差地别。
- **递归自我改进（RSI，Recursive Self-Improvement）**：让系统用「干任务 → 总结教训 → 修改自己」的循环不断升级，像员工每天写复盘日志并据此改工作流程。
- **上下文压缩（Compaction）**：对话太长时把旧内容摘要化，腾出「脑容量」，类似用会议纪要代替完整会议录音。
- **固定主循环（Fixed Main Loop）**：保持任务执行的骨架不变，只替换可插拔的优化模块，避免改动牵一发动全身。

### 这篇到底在说什么

同样是顶级模型，为什么有的 agent 产品好用、有的频繁翻车？这篇论文给出的答案是：最大差别在「脚手架」——提示词、规划、工具、记忆、压缩这五个模块的设计水平。RSI-Galaxy 的做法是：把不变的执行机制固化成一个「固定主循环」，然后对五个模块分别做有界的「生成→分析→进化」循环——agent 干完任务后自动分析哪里卡壳，再自动改写对应模块的配置，一步步把脚手架磨到最佳。打个比方，模型是发动机，harness 是整车的底盘、变速箱和悬挂；这篇论文讲的是让修车师傅自动试不同配置，找到每条赛道最快的调校。框架还包含把优化成果「内化（Internalize）」与规模化（Scale）的阶段，让改进可以沉淀和推广。

### 这跟普通人有什么关系

你用的 AI 助手体验会因此越来越好：未来 agent 产品的迭代不再只靠换更强的模型，还靠自动打磨「工作流程」。对企业来说，这意味着 agent 的性能优化可以从「人工调提示词的手艺活」逐渐变成「自动化的工程流程」。

## 为什么值得架构师关注

- **把 harness 变成正式工程对象**：五模块分解（Prompt/Plan/Tool/Memory/Compact）可直接作为内部 agent 平台的模块化清单，评估自家脚手架短板时对号入座。
- **「固定主循环 + 可插拔模块」的演进架构**：避免每次优化动核心链路，是 agent 系统可维护性的关键设计模式。
- **成本结构友好**：harness 优化不依赖换更大的模型，是用工程手段榨取现有模型性能的路线，对推理预算紧张的场景有直接价值。
- 与本期 t3os（agent OS 层）形成互补视角：一个优化单体脚手架，一个管理多 agent 共存。

## 核心内容

- 核心论点：长程 agent 在复杂工具环境的可靠执行「决定性地」依赖周边 harness（摘要原文表述）。
- 三阶段框架：Evolve（进化）→ Scale（规模化）→ Internalize（内化），统一为递归自我改进流程。
- 结构设计：即插即用的 Fixed Main Loop 固化不变机制；Prompt、Plan、Tool、Memory、Compact 五模块按需激活、按任务优化。
- 优化方式：有界的 Generate→Analyze→Evolve 循环；HF upvotes 34，agent 方向论文中热度居前。

## 行动建议

对负责 agent 平台的团队，此文可作为 harness 模块化改造的设计蓝本：先盘点自家 Prompt/Plan/Tool/Memory/Compact 五个环节的配置管理现状，再评估哪些环节适合引入「任务后自动分析与配置进化」的半自动优化。试点价值高，不必立即引入。
