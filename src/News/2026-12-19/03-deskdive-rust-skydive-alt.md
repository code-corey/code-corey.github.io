---
title: "DeskDive（DeskDive：17MB 的开源桌面 AI 助手）"
shortTitle: "DeskDive 桌面 AI 助手"
sidebarGroup: "2026-12-19"
order: 3
date: 2026-12-15
category:
  - "每日 AI 简报"
tag:
  - "值得研究的仓库"
description: "Rust 编写的 OpenAI Skydive 开源平替：约 17MB 体积、屏幕捕获 <6ms，支持 DeepSeek/Gemini Live/Ollama 任意模型 + stdio MCP，上线 4 天 3.3k 星。"
---

# DeskDive（DeskDive：17MB 的开源桌面 AI 助手）

> 📅 2026-12-15 发布，2026-12-19 报道 | 🏷️ 值得研究的仓库 | ⭐ 3.3k（7天）
> 🔗 原文：https://github.com/lymvista/DeskDive

## 是什么

DeskDive 是 OpenAI 桌面助手 Skydive 的开源替代品：Rust 编写、体积约 17MB、屏幕捕获延迟低于 6ms，支持接入 DeepSeek、Gemini Live、Ollama 等任意模型（BYOK），并内置 stdio MCP 支持。仓库上线 4 天即获 3300 星，是本周开源桌面 Agent 浪潮中星数最高的一个。

## 🔍 小白解读

### 先说几个词

- **开源平替（Open-source Alternative）**：用开源代码复刻某个商业产品的核心功能。本周 GitHub 上「Skydive 平替」至少出现了 6 个，星数从 100+ 到 3300+，说明需求真实存在。
- **BYOK（Bring Your Own Key）**：自己填自己的模型 API Key，助手软件本身不绑定某家厂商——相当于「空白手机自己装 SIM 卡」。
- **MCP（Model Context Protocol）**：让 AI 助手调用外部工具的标准接口，类似「AI 的 USB 口」；stdio 是其中最简单的本机通信方式。
- **计算机使用（Computer Use）**：AI 直接看屏幕、动鼠标键盘替你操作软件的能力，也是这类桌面助手的本质。
- **Rust**：以内存安全和性能著称的系统级编程语言，用它写出的工具通常又小又快。

### 这篇到底在说什么

OpenAI 推出了能听你说话、看你屏幕、替你操作电脑的桌面助手 Skydive，但它可能是闭源、收费且绑定 OpenAI 的。于是开源社区在一周内爆发式地做出了一堆「平替」，DeskDive 是其中最亮眼的：整个程序只有 17MB（很多 Electron 应用一个都有几百 MB），截屏延迟低于 6 毫秒，模型随便你接——想用 DeepSeek 用 DeepSeek，想全本地离线就接 Ollama。打个比方：官方产品像只能去一家餐厅吃饭的会员卡，DeskDive 是一张「任何餐厅都能刷的万能卡」，而且卡片本身小得能塞进钱包。上线 4 天 3300 星，说明开发者用脚投票了。

### 这跟普通人有什么关系

想要「语音 + 看屏幕就能帮你干活」的桌面 AI 助手，很快会有免费、开源、不锁定厂商的选择；对注重隐私的用户，BYOK + 本地模型意味着屏幕内容可以不出自己的电脑。

## 为什么值得架构师关注

- **桌面 Agent 入口战争开启**：一周 6+ 个同类仓库说明「操作系统级 AI 入口」是下一个平台级竞争点，企业桌面工具规划应开始预留这一层。
- **MCP 成为事实标配**：同类仓库（含本期另一篇 fcode）全部内置 MCP，工具生态正在围绕它收敛，内部 Agent 集成优先对齐 MCP 可减少返工。
- **BYOK = 数据主权**：员工桌面助手的屏幕捕获是高敏数据源，BYOK + 本地模型路由（如 Ollama）应作为企业准入的合规底线来评估。
- **评估注意点**：屏幕捕获类工具的权限模型、录屏数据留存策略、进程权限范围，试启用前必须过安全评审。

## 核心内容

- lymvista/DeskDive：Rust 编写，约 17MB，屏幕捕获 <6ms，支持 DeepSeek / Gemini Live / Ollama / 任意模型 + stdio MCP，7 天窗口 3300 星（gh.json 本期最高）。
- 同主题仓库同一周密集出现：web-casa/divemakeup（756★）、EschatiaLabs/localdive（422★）、kendrekaran/glide（155★）、TianyuCodings/NanoSkydive（149★）、kenveroworks/benson（134★）、Mars-CRM-Agent/OpenSkydive（112★）——按「同一主题只选最好一篇」原则，本篇选取星数最高的 DeskDive。
- 形态判断依据：从这批「Skydive 平替」仓库描述可推断 Skydive 是「语音对话 + 屏幕操作」型桌面助手。

## 行动建议

值得研究的仓库 → 怎么评估试用：安全团队先审权限模型与截屏数据流向；再在测试机用「Ollama 本地模型 + 一个 MCP 工具」跑通最小闭环；最后评估是否纳入开发者内测。企业环境暂不建议默认安装，屏幕捕获类软件必须走合规流程。
