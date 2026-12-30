---
title: "Marlin: 参数无关循环 KV 记忆，2.6GB 模型叫板 24B（Marlin）"
shortTitle: "Marlin 循环 KV 记忆"
sidebarGroup: "2026-12-30"
order: 3
date: 2026-12-29
category:
  - "每日 AI 简报"
tag:
  - "值得研究的仓库"
description: "开源库+开放权重：Marlin 给循环语言模型加参数无关的循环 KV 记忆。Marlin-4B 仅 2.6GB，M4 Max 上 114.9 tok/s，六基准平均分超过一票 9B~24B 模型，HN 431 分。"
---

# Marlin: Parameter-free Recurrent KV Memory for Looped Language Models（参数无关循环 KV 记忆，2.6GB 模型叫板 24B）

> 📅 2026-12-29 | 🏷️ 值得研究的仓库 | ⭐ ⭐210（7 天窗口）· HN 431 分 / 143 评论
> 🔗 原文：https://github.com/simeronAI/marlin
> 🔗 讨论：https://news.ycombinator.com/item?id=51105330

## 是什么

Marlin 是 Simeron Technologies（Sarantinos 兄弟）发布的官方 PyTorch 库 + 评测套件 + 开放权重模型家族（对应论文 arXiv:2612.39723，Apache-2.0）。核心思路：给"循环语言模型（looped LM，同一组层反复套用）"加装一套**零新增参数**的循环 KV 记忆，让小体积模型获得跨步复用计算的能力。其 4B 模型以 2.6GB（Q4_K_M 量化）的体积，在 M4 Max 上跑到 114.9 tok/s，六基准平均分超过多个 9B~24B 级模型。

## 🔍 小白解读

### 先说几个词

- **KV Cache（键值缓存）**：模型生成文字时保存的"历史记忆便签"，记着前文算过的关键信息，避免每出一个字都把全文重算一遍。
- **Looped Model（循环语言模型）**：普通模型是一层层数过去；循环模型把同一层"转圈"用多次，用更少的参数换更多计算步数，像用一口锅分多次炒完一桌菜。
- **Q4_K_M 量化**：把模型参数从高精度压缩到约 4 比特存储的常用格式，体积缩小到原来 1/4 左右，2.6GB 就是量化后的硬盘占用。
- **自蒸馏（Self-Distillation）**：模型用自己生成的结果训练自己变强，"自己给自己当老师"。
- **tok/s（tokens per second）**：每秒生成多少个字词片段，衡量推理速度的直接指标。

### 这篇到底在说什么

打个比方：一般小模型像记性一般的短跑选手，跑得快但记不住复杂题目；大模型像记忆超群但步伐沉重的举重选手。Marlin 给小模型装了一个"外挂记事本"（循环 KV 记忆），不增加模型本身体积，却让它在转圈计算时能带着笔记走。结果是：Marlin-4B 只有 2.6GB，在笔记本芯片 M4 Max 上每秒蹦出约 115 个字词，六项基准平均 66.0%，把 Devstral Small 2（24B）、Ministral 3 全系（3B/8B/14B）、Gemma 4 E2B、Phi-4 14B、Qwen3-8B 甩在身后；更大的 Marlin-9B（5.3GB）在 GPQA Diamond 上比同底座基线高 12.6 个百分点，解码还快 2.6 倍。更难得的是工程诚信：README 承诺每个表格都能追溯到仓库里公开的原始 JSON 评测文件，评测统一使用零样本贪心设置并附完整条件说明。

### 这跟普通人有什么关系

如果你在用笔记本、迷你主机或手机跑本地 AI，这类技术意味着"4GB 内存也能跑接近 9B 级能力的模型"，本地助手、离线翻译、私人笔记问答的硬件门槛继续下探。

## 为什么值得架构师关注

1. **低成本推理选型**：在 ≤4GB 量化体积档位，六基准平均分与解码速度的乘积（质量×吞吐）目前领先，适合批量部署在消费级 GPU/Apple Silicon 的推理场景。
2. **架构路线信号**：looped LM + 循环记忆是"用计算换参数"的代表性路线，与 MoE（用参数换计算）方向相反；若其评测可复现，对长上下文 256K 场景的端侧部署是重要参考。
3. **评测可信度样板**：eval_results/ 原始 JSON 全公开、统一评测协议（temperature=0、max_tokens=2048、禁 thinking 模式），是评估第三方 benchmark 声明时的对照模板。
4. **许可与血缘**：Apache-2.0；但注意 Marlin-4B/9B 分别基于 Qwen3.5-4B、Qwen3.5-9B 训练，商用部署需同时核对底座模型许可。

## 核心内容

- Marlin-4B（2.6GB，Q4_K_M，基于 Qwen3.5-4B，256K 上下文）：M4 Max 上 114.9 tok/s，66.0% 六基准平均，为 ≤4GB 体积档第一，超过 Devstral Small 2 24B（65.1%）、Ministral 3 14B（62.7%）、Gemma 4 E2B（61.7%）等。
- Marlin-9B（5.3GB，k=1 标准权重，基于 Qwen3.5-9B）：GPQA Diamond 62.1%（较基线 +12.6pp）、HumanEval 90.8%、GSM8K 93.2%，解码快 2.6 倍。
- Marlin-4B-Dory（基于 NVIDIA Dory 2.0-4B，零外部教师纯自蒸馏）：快速 K=2 模式 MATH-500 从 21.4% 提升到 70.0%（+48.6pp）。
- 匹配 math_verify 评分协议下，Marlin-4B 在 MATH-500 达 82.8%；全部评测原始 JSON 公开在 eval_results/。
- 作者：Konstantinos Sarantinos 与 Gregory Sarantinos（Simeron Technologies）；论文 arXiv:2612.39723；Apache-2.0；仓库一周获 210 star，HN 431 分。

## 行动建议

- **怎么评估试用**：在 Apple Silicon 或 8GB 显存设备上跑 Marlin-4B 的 llama.cpp/GGUF 版本，用自家真实用例（客服问答、代码补全）对比 Qwen3.5-4B base 与 Qwen3.5-9B，验证其"小体积高能力"声明是否在你的分布上成立。
- **部署前必查**：底座模型（Qwen3.5 系列）许可链、K=2 循环模式在不同推理框架中的支持情况、256K 上下文下的显存曲线。
- **研究向**：论文的 two-hop 组合泛化实验（零实体泄漏）对 RAG 替代路线有启发，值得精读。
