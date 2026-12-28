---
title: "OpenAI 宣称其 AI 证明了强 Birch–Swinnerton-Dyer 猜想（千年大奖难题）"
shortTitle: "OpenAI AI 证明 BSD 猜想"
sidebarGroup: "2026-12-28"
order: 8
date: 2026-12-27
category:
  - "每日 AI 简报"
tag:
  - "模型发布 & 行业动态"
description: "OpenAI 官方数学仓库挂出强 BSD 猜想预印本（2026-12-25），宣称其 AI 已证明这一千年大奖难题；成果待数学界独立验证。HN 103 分。"
---

# OpenAI claims its AI proved the strong Birch and Swinnerton-Dyer conjecture（OpenAI 宣称其 AI 证明了强 BSD 猜想）

> 📅 2026-12-27 | 🏷️ 模型发布 & 行业动态 | ⭐ HN 103 分/28 评论
> 🔗 原文：https://github.com/openai/math/tree/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026
> 💬 HN 讨论：https://news.ycombinator.com/item?id=51072320

## 是什么

OpenAI 在其官方 GitHub 数学仓库的 preprints 目录挂出预印本《The strong Birch and Swinnerton-Dyer conjecture for elliptic curves over Q》（标注 2026-12-25），并对外宣称其 AI 已证明这一千年大奖难题的加强版本。The Decoder 与 Startup Fortune 均于 12-27 报道此消息。

## 🔍 小白解读

### 先说几个词

- **千禧年大奖难题（Millennium Prize Problems）**：克雷数学研究所 2000 年悬赏百万美元征集解答的七大数学难题，至今多数未解。
- **BSD 猜想（Birch–Swinnerton-Dyer conjecture）**：七大难题之一，关于椭圆曲线（一类特殊三次曲线）与一个叫 L 函数的数学对象之间的关系——它是七个难题里最「代数」的一个。
- **预印本（preprint）**：未经同行评审就先公开的论文草稿，目的是让社区尽早看到、尽早验证。
- **独立验证**：其他数学家按论文步骤重现并审查证明，是数学界承认成果的必经流程。
- **形式化验证（formal verification）**：用 Lean 等证明助手把证明写成代码让计算机检查，是数学成果验证的新兴手段。

### 这篇到底在说什么

OpenAI 宣称：它的 AI 在数学家的协作（或监督）下，完成了对强 BSD 猜想的证明，预印本已公开在 OpenAI 的数学仓库里，日期标注为 12 月 25 日。这不是普通的数学竞赛题——BSD 猜想是七个「百万美元难题」之一，此前连弱化版本都无人完全证明。HN 上这条新闻拿到 103 分、28 条评论，讨论克制而谨慎：数学成果的惯例是「预印本 ≠ 已证明」，验证可能需要数月甚至更久，尤其是这么重大的声明。打个比方：这相当于有人说「我登顶了从未被人登顶的山」，还附了路线图——在登山协会派人确认之前，庆祝为时过早。但无论结果如何，「AI 冲击千年难题」这件事本身，已经把 AI for Math 的预期拉到了新高度。

### 这跟普通人有什么关系

短期跟你无关；但如果验证通过，「AI 做严肃数学研究」会从聊天玩具变成科研基础设施，未来的新材料、新算法、密码学基础都可能在 AI 参与下加速。长期看，这影响的是所有技术进步的速度。

## 为什么值得架构师关注

- 若成果被验证，AI 辅助数学/形式化验证工具链（Lean、自动定理证明 + LLM）的战略价值将重估，相关投入（科研计算、证明助手团队）可能提前。
- 对「前沿模型能力边界」的选型判断有直接影响：数学推理已进入「千年难题」量级的声明区间，评估自家复杂推理场景基线时应更新参照系。
- 信息消化流程警示：厂商自证的重大声明必须走独立验证渠道，内部「AI 成果情报评估」也应设验证门槛，避免被营销节奏牵着走。

## 核心内容

- OpenAI 官方 GitHub 数学仓库发布预印本《The strong Birch and Swinnerton-Dyer conjecture for elliptic curves over Q》，标注日期 2026-12-25（一手来源）。
- OpenAI 宣称该成果由其 AI 完成/辅助完成强 BSD 猜想的证明（The Decoder、Startup Fortune 报道措辞）。
- BSD 猜想为七大千禧年大奖难题之一（公认背景）。
- HN 社区反应：103 分/28 评论，态度以「等待验证」为主流（据 HN 条目热度分布推断的社区基调，未逐条核实）。
- 声明尚待数学界同行评审或形式化验证，属「重大但未确证」状态。

## 行动建议

把此条放入「待验证跟踪清单」：关注数学界与形式化验证社区（Lean 社区等）对预印本的复核进展，验证通过后再评估对 AI for Math 工具链的投入。当下不建议基于该声明做任何选型变更。
