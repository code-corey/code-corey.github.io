---
title: "Baidu Unlimited-SVG: Projection of Visual Worlds into SVG-Anything（百度 Unlimited-SVG 登顶 HF 趋势：任意图像重绘为可编辑 SVG）"
shortTitle: "百度Unlimited-SVG"
sidebarGroup: "2026-12-08"
order: 8
date: 2026-11-25
category:
  - "每日 AI 简报"
tag:
  - "模型发布 & 行业动态"
description: "百度开源图像转 SVG 模型：基于 DeepSeek-OCR，DeepEncoder 把 2048×2048 图压到 1024 视觉 token，MoE 每token仅激活 0.5B 参数，1 万+ token 长序列实时生成，MIT 协议。"
---

# Baidu Unlimited-SVG: Projection of Visual Worlds into SVG-Anything（百度 Unlimited-SVG 登顶 HF 趋势：任意图像重绘为可编辑 SVG）

> 📅 2026-11-25 | 🏷️ 模型发布 & 行业动态 | ⭐ HF likes 2,720 / downloads 28,491 · HF 趋势榜第一
> 🔗 原文：https://huggingface.co/baidu/Unlimited-SVG
> 📦 代码：https://github.com/baidu/Unlimited-SVG

## 是什么

百度发布的开源多模态模型 Unlimited-SVG（"Unlimited SVG Works: Trace On — Projection of Visual Worlds into SVG-Anything"）：把任意图像重绘为结构化、可编辑的 SVG 矢量图形，每个 token 仅激活约 0.5B 参数（MoE 架构），基于 DeepSeek-OCR 构建。模型以 MIT 协议开源，2026-11-25 上架 Hugging Face 后冲上趋势榜第一（2,720 赞 / 28,491 下载），同步上线 ModelScope 与 HF Spaces 在线 demo。

## 🔍 小白解读

### 先说几个词

- **SVG（可缩放矢量图形）**：用数学描述「线条和形状」的图像格式，而不是像素点。放大不失真、能逐个元素编辑（改个颜色、挪个图标）、文件小——设计稿、图表、图标的标准格式。
- **图像转 SVG 有多难**：一张复杂图转成完整 SVG 往往要生成超过 10,000 个 token（模型要逐笔画地「写」出图形）——对大模型来说是长上下文的极限场景，又慢又贵。
- **DeepSeek-OCR / DeepEncoder**：DeepSeek 的 OCR 模型及其视觉编码器，能把高分辨率图像极度压缩成少量视觉 token 同时保住细节。Unlimited-SVG 直接站在它肩膀上。
- **MoE（混合专家）与激活参数**：模型总参数量很大，但每个 token 只唤醒其中一小部分「专家」干活——0.5B 激活参数意味着推理成本接近小模型，能力上限却是大模型。

### 这篇到底在说什么

打个比方：以前让 AI 把一张设计图「临摹」成矢量稿，就像让人用一支一次只能画一像素的笔临摹油画——画到一半就手酸（token 超限、速度暴跌）。百度的思路是两头瘦身：输入端，DeepEncoder 先把 2048×2048 的整张图压缩成 1,024 个视觉 token（小字、细线、精确坐标都保住），模型「看图」的开销大减；生成端，MoE 架构每个 token 只激活 0.5B 参数，让模型在超过 1 万 token 的长序列上还能实时生成。官方 README 还给了很实用的使用建议：CAD/图表类图把温度调低（0–0.3）保几何精度，自然照片调高（0.5–0.8）避免笔画重复循环。它支持 2048×2048 全图推理（无需切块）， greedily 默认输出保证确定性。冲上趋势榜第一说明「图像→可编辑矢量」是真实刚需——设计师、前端、PPT 民工都在等这个能力。

### 这跟普通人有什么关系

非设计师的普通打工人：把网图/截图变成可编辑素材（改字换色挪位置）的门槛大幅下降，做 PPT、公众号配图更省事。开发者：MIT 协议 + 本地可部署，可以把它集成进自己的产品而不背 API 账单。

## 为什么值得架构师关注

- **「图像→结构化矢量」是文档/设计管线的缺失件**：从截图还原设计稿、图表数据提取、CAD 图纸数字化，都卡在「像素转语义结构」这步——一个 MIT 开源的专用模型值得进 PoC 清单。
- **架构启示：「OCR 系」骨干的迁移价值**：DeepSeek-OCR 的 DeepEncoder 压缩范式被证明可迁移到非 OCR 任务（SVG 生成）——「高分辨率输入 → 极少视觉 token」的模式可复制到你们的视觉管线，直接降本。
- **MoE 小激活参数的工程意义**：0.5B 激活意味着消费级 GPU 可本地跑——对比调用 frontier API（公告原文对比 GPT-6.2 Astra / Claude Fable 5.2 类重型 API），数据敏感场景（内部设计稿）有了离线选项。
- **国产开源模型的组合拳**：百度模型 + DeepSeek 骨干 + ModelScope/HF 双渠道分发，国产开源生态的自增强循环值得持续跟踪（本篇可部分补偿今日国内生态栏目缺位）。

## 核心内容

- 核心能力（模型卡）：任意图像 → 结构化可编辑 SVG，每 token 仅激活约 0.5B 参数（MoE），基于 DeepSeek-OCR 构建。
- 输入压缩（模型卡）：DeepEncoder 将 2048×2048 图像压缩为 1,024 个视觉 token，保留小字、细线与精确空间坐标，大幅缩短视觉前缀。
- 长序列性能（模型卡）：视觉前缀最小化 + 稀疏激活，让模型在 10,000+ token 的长 SVG 上维持实时生成——无需依赖重型 frontier API，本地可部署。
- 开源与分发：MIT 协议；HF / ModelScope 双渠道；HF Spaces 在线 demo（2026-12-01 上线，AK 协作）（模型卡）。
- 热度数据：HF 趋势第一，2,720 赞 / 28,491 下载（HF 缓存数据）。

## 行动建议

设计/内容工具团队：①用 HF Spaces demo 快速验证自家典型素材（图表、图标、UI 截图）的还原度；②按模型卡的温度建议分场景调参（CAD 类 0–0.3，照片类 0.5–0.8）。平台架构师：评估 DeepEncoder 式「图像压缩到 1k token」方案在自家视觉 RAG/多模态管线中的降本空间。其他读者：去 demo 上传一张截图玩玩，感受「像素变矢量」即可。
