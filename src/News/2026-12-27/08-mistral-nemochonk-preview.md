---
title: "Mistral NemoChonk 预览系列上架：Nano-95B-A7B 与 Flash-422B-A24B（Mistral NemoChonk Preview 模型雷达）"
shortTitle: "Mistral NemoChonk 预览"
sidebarGroup: "2026-12-27"
order: 8
date: 2026-12-27
category:
  - "每日 AI 简报"
tag:
  - "模型发布 & 行业动态"
description: "HF 趋势雷达：Mistral 官方上架 NemoChonk 预览双档（Nano-95B-A7B 与 Flash-422B-A24B）多模态 MoE，社区量化版同步爆发，端侧多模态部署新增候选。"
---

# Mistral NemoChonk 预览系列上架：Nano-95B-A7B 与 Flash-422B-A24B（Mistral NemoChonk Preview 模型雷达）

> 📅 2026-12-27 | 🏷️ 模型发布 & 行业动态 | ⭐ HF likes 2852 / 下载 49818（官方 Nano 档）| pipeline：image-text-to-text
> 🔗 原文：https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview

## 是什么

Mistral AI 官方组织在 HuggingFace 上架 NemoChonk 预览系列：**Nano-95B-A7B-Preview**（总参 95B/激活约 7B 的 MoE）与 **Flash-422B-A24B-Preview**（总参约 422B/激活约 24B）两档多模态模型。Nano 档 2852 赞、近 5 万下载，社区量化版（ISTA-DASLab GGUF）同步跟进，是本期模型雷达的头部信号。

## 🔍 小白解读

### 先说几个词

- **MoE（混合专家）**：模型里有很多「专家小网络」，每次只激活少数几个干活。命名里的「A7B」意思是每次只激活约 70 亿参数——总块头大、干活的人少，省算力。
- **总参 95B / 激活 7B**：好比一家 9500 人的公司，每次只派 700 人的小分队出门干活——显存要装下全公司（权重），但每步计算量只与小分队成正比。
- **多模态（image-text-to-text）**：能同时看图和读字、再生成文字回答的模型，不只处理纯文本。
- **GGUF 量化版**：社区把开源模型压缩成小体积格式的版本，让消费级硬件也能跑，相当于把原版电影压成手机能流畅播放的版本。

### 这篇到底在说什么

HuggingFace 趋势榜显示，Mistral 官方于 12 月 16 日上架了 NemoChonk 预览系列两档模型，都是「看图+读字」的多模态 MoE 架构：Nano 档总参 950 亿、每次仅激活 70 亿，面向低算力场景；Flash 档更大，激活约 240 亿，瞄准更高吞吐的生产场景。Nano 档上线 11 天收获 2852 赞、近 5 万下载；知名量化团队 ISTA-DASLab 已跟进发布其 GGUF 压缩版（12 月 24 日上架，同样进入趋势榜且下载量达数十万），说明开源生态已开始围绕它准备端侧部署。作为 Preview 版本，本期数据未附官方 benchmark 细节——社区热度先行，质量待实测验证。

### 这跟普通人有什么关系

「A7B 激活」意味着这类模型有机会跑在笔记本和工作站上：未来你在本地跑一个「能看图的多模态助手」的门槛会继续降低。对普通开发者，等量化版稳定后，本地多模态应用的选型面又多了一档。

## 为什么值得架构师关注

- **端侧/低成本推理候选**：A7B 级激活参数 + 多模态，若质量达标，可承接此前必须调用云端 API 的图文理解场景，直接改变推理成本结构。
- **双档产品线策略**：Nano（边缘/本地）+ Flash（生产/高吞吐）的分层是典型的容量规划档位参照。
- **生态成熟度信号**：官方上架 8 天内即有主流量化团队跟进 GGUF，开源权重 + 量化生态齐备，私有化部署的工具链风险低。
- **必须实测的保留项**：Preview 阶段公开评测信息有限，趋势热度 ≠ 任务质量，替换选型前需在自有任务集上实测。

## 核心内容

- mistralai/NemoChonk-Nano-95B-A7B-Preview：image-text-to-text，2026-12-16 上架，HF 2852 赞 / 49818 下载。
- mistralai/NemoChonk-Flash-422B-A24B-Preview：同日上架，HF 1027 赞 / 11550 下载。
- ISTA-DASLab/NemoChonk-Nano-95B-A7B-Preview-GSQ-RCO-GGUF：社区量化版，2026-12-24 上架，242 赞 / 325572 下载，量化生态跟进迅速。
- 与同期 DeepSeek-V4.1-Flash、Qwen4 等 GGUF 量化版同榜，开源多模态 MoE 供给密集。

## 行动建议

安排双路评估：① Nano 档 GGUF 版在本地/边缘硬件上的图文任务实测（重点看显存占用与吞吐）；② 与现役多模态 API 做同题对比后再决定是否替换。Preview 阶段不建议直接进入生产，先在内部评测集建立基准线。
