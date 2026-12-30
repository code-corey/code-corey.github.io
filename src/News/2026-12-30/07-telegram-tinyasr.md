---
title: "Telegram 开源 TinyASR：75 语言、30MB 级端侧语音识别（TinyASR）"
shortTitle: "Telegram TinyASR"
sidebarGroup: "2026-12-30"
order: 7
date: 2026-12-30
category:
  - "每日 AI 简报"
tag:
  - "模型发布 & 行业动态"
description: "Telegram 开源 TinyASR：INT4 Zipformer 模型集 + Rust/WASM 库，75 种语言每套仅 30-38MiB，Apple Silicon 120 倍实时率，Apache-2.0。HF 1.9k 赞。"
---

# TelegramMessenger/TinyASR: Competitive Multilingual ASR for Every Device（75 语言、30MB 级端侧语音识别）

> 📅 2026-12-30 | 🏷️ 模型发布 & 行业动态 | ⭐ HF ⭐1.9k（本期新模型雷达第一）
> 🔗 原文：https://huggingface.co/TelegramMessenger/TinyASR

## 是什么

Telegram 官方开源了 TinyASR：一套轻量语音识别（ASR）库与量化 INT4 Zipformer 模型集（附 float32 检查点），为 75 种语言提供"下载体积小、精度有竞争力"的端侧语音识别——每个模型 gzip 后仅约 30–38 MiB，运行内存约 100 MiB，可跑在手机、桌面和浏览器（WebAssembly）里。底层是多线程 Rust 库（含 C API 与 WASM 绑定），Apache-2.0 许可。这是极少数由十亿级用户规模公司开源的端侧 ASR 完整方案。

## 🔍 小白解读

### 先说几个词

- **ASR（自动语音识别）**：把语音转成文字，就是手机输入法的"语音转文字"、会议转写那件事。
- **Zipformer**：一种专为语音识别设计的紧凑网络结构，特点是小而快、精度不差。
- **INT4 量化**：把模型参数压到 4 比特存储，体积缩到原来的几分之一，方便塞进手机和浏览器。
- **流式识别 + 二次解码（second pass）**：边说边出字（实时上屏），说完后再对整句做一次更精细的修正，兼顾响应速度和最终准确率。
- **VAD（语音活动检测）**：判断"现在有人说话吗"的小模块，用来截断静音、切分语音段。

### 这篇到底在说什么

打个比方：主流语音识别像大排量 SUV——能力强但要"加油"（云端算力/大内存）；TinyASR 是摩托车——30 多 MB 一个语言包，揣兜里就能跑。实测数据：三星 Galaxy Z Fold7 上约 39 倍实时率（1 小时录音 1 分半转完）、Apple Silicon M5 Pro 四线程约 120 倍、Chrome 浏览器 WASM 里约 60 倍。它不止转文字：自带标点、大小写、词级时间戳、长文本自动分段（靠一个 700KB 的小模块），还内置 Silero VAD 切分语音、检测"说完了"，另有 tinylid 模块识别 78 种语言的"说的是哪国话"（约 4MiB）。工程上针对 ARM（i8mm/dotprod/NEON）、x86（AVX-512 VNNI 等）、WASM（SIMD128）都有 SIMD 加速内核，零第三方依赖。

### 这跟普通人有什么关系

语音输入、会议转写、字幕生成这类功能可以彻底离线化：不联网也能用、语音不上传、没有按分钟计费的转写费。对非英语用户，75 语言覆盖意味着小语种也能享受端侧识别。

## 为什么值得架构师关注

1. **端侧 ASR 选型格局改变**：此前端侧多语言 ASR 的事实标准是 whisper.cpp 系；TinyASR 以"每语言 30–38MiB + 流式 + 结构化输出（时间戳/标点/分段）"提供替代项，尤其适合移动端与 WASM 场景。
2. **许可与背书**：Apache-2.0 + Telegram 十亿级用户业务的工程背书，商用风险低；Rust 实现便于嵌入（C API 齐全）。
3. **与上一代/竞品对比**：对比云端 ASR：牺牲一点精度换取零网络依赖、零边际成本、低延迟；对比 whisper 端侧：语言包更小、流式与 VAD/端点检测开箱即用，但声学场景鲁棒性需实测。
4. **开源还是闭源**：完全开源（权重 + 训练/微调文档 + 基准页），可自托管、可微调。

## 核心内容

- tinyasr：轻量 ASR 库 + INT4 Zipformer 量化模型集（含 float32 检查点），覆盖 75 种语言及文字变体，每模型 gzip 约 30–38 MiB，内存约 100 MiB。
- 实测速度：Samsung Galaxy Z Fold7 约 39× 实时；Apple M5 Pro（4 线程）约 120×；Chrome WASM（M5 Pro，4 线程，beam=4 二次解码）约 60×。
- 输出即用：标点、大小写、词时间戳、长文本自动分段（>300 字符，经 700KB tinypar）；内置 Silero VAD 与说话结束检测；流式实时更新 + 全句二次精修。
- 配套 tinylid：78 语种口语语言识别（4-bit Whisper-tiny 编码器，约 4MiB）。
- 工程：多线程 Rust + C API + WebAssembly，零依赖；SIMD 内核覆盖 ARM i8mm/dotprod/NEON、x86 AVX-512 VNNI/AVX-VNNI/AVX2、WASM SIMD128。
- 许可 Apache-2.0；GitHub 仓库 dkaraush/tinyasr，提供在线 Demo 与完整基准页；HF 1.81k 赞。

## 行动建议

- **要不要更新选型**：移动端/浏览器端有语音转写需求的团队，应把 TinyASR 列入评测清单，与 whisper.cpp 对比目标语种的词错率（WER）与内存占用；云端 ASR 合同到期前是最佳试点窗口。
- **怎么评估试用**：用官网 benchmark 页复现关键语种，再拿自家真实音频（口音/噪声场景）做 A/B；关注二次解码的额外延迟是否可接受。
- **了解即可**：若业务完全在云端、无离线/隐私诉求，此条为趋势跟踪。
