import { sidebar } from "vuepress-theme-hope";

// 由 scripts/gen-sidebar.mjs 自动生成，请勿手改。
// 新增分类：直接建子文件夹；权限书稿可在分类下再建卷目录（二级侧栏）。
// 新增文章：放入对应文件夹并写 shortTitle / order / sidebarGroup
// icon / 显示名 / 分类顺序可在 scripts/sidebar/<模块>.mjs 里覆盖
// 然后运行：pnpm sidebar:gen
export default sidebar({
  "/Ai/": [
    "",
    {
      text: "AI 学习路线",
      icon: "route",
      prefix: "roadmap/",
      collapsible: true,
      children: [
        "aicon-2026-roadmap",
        {
          text: "阶段 0 · 大模型地基",
          icon: "lightbulb",
          prefix: "0-llm-basics/",
          collapsible: true,
          children: [
            "llm-basics-01-next-token",
            "llm-basics-02-context-window",
            "llm-basics-03-training-paradigms",
            "llm-basics-04-local-model",
            "llm-basics-05-model-card",
          ],
        },
        {
          text: "阶段 1 · 模型编程主干",
          icon: "robot",
          prefix: "1-model-api/",
          collapsible: true,
          children: [
            "model-api-01-prompt-trio",
            "model-api-02-structured-output",
            "model-api-03-function-calling",
            "model-api-04-multi-turn-memory",
            "model-api-05-context-compression",
          ],
        },
        {
          text: "阶段 2 · RAG 与数据",
          icon: "book",
          prefix: "2-rag-systems/",
          collapsible: true,
          children: [
            "rag-systems-01-embedding",
            "rag-systems-02-chunking",
            "rag-systems-03-hybrid-retrieval",
            "rag-systems-04-evaluation",
            "rag-systems-05-agentic-data",
          ],
        },
        {
          text: "阶段 3 · Agent 工程",
          icon: "robot",
          prefix: "3-agent-core/",
          collapsible: true,
          children: [
            "agent-core-01-react-loop",
            "agent-core-02-tool-design",
            "agent-core-03-mcp",
            "agent-core-04-planning",
            "agent-core-05-multi-agent",
            "agent-core-06-sandbox",
          ],
        },
        {
          text: "阶段 4 · Harness 工程",
          icon: "server",
          prefix: "4-harness/",
          collapsible: true,
          children: [
            "harness-01-context-engineering",
            "harness-02-evals",
            "harness-03-observability",
            "harness-04-agent-security",
            "harness-05-controllable-agent",
          ],
        },
        {
          text: "阶段 5 · 推理与 AI Infra",
          icon: "server",
          prefix: "5-inference-infra/",
          collapsible: true,
          children: [
            "inference-infra-01-prefill-decode",
            "inference-infra-02-kv-cache-ledger",
            "inference-infra-03-paged-attention",
            "inference-infra-04-prefix-cache",
            "inference-infra-05-long-context-pd",
            "inference-infra-06-quantization",
            "inference-infra-07-spec-decoding-moe",
            "inference-infra-08-heterogeneous-scheduling",
            "inference-infra-09-rl-infra",
          ],
        },
        {
          text: "阶段 6 · 前沿扫描",
          icon: "lightbulb",
          prefix: "6-frontier/",
          collapsible: true,
          children: [
            "frontier-01-multimodal",
            "frontier-02-embodied-vla",
            "frontier-03-edge-superapp",
            "frontier-04-coding-agent",
            "frontier-05-business-org",
          ],
        },
        {
          text: "阶段 7 · 毕业参会",
          icon: "route",
          prefix: "7-capstone/",
          collapsible: true,
          children: [
            "capstone-01-three-question-notes",
            "capstone-02-review-article",
            "capstone-03-self-check",
          ],
        },
      ],
    },
    {
      text: "源码剖析 · Agent 实战框架",
      icon: "microscope",
      prefix: "源码剖析/",
      collapsible: true,
      children: [
        {
          text: "DeepSeek Harness 源码",
          icon: "robot",
          prefix: "deepseek-harness/",
          collapsible: true,
          children: [
            "0001-panorama",
            "0002-cordis-foundation",
            "0003-assembly",
            "0004-session-log",
            "0005-agent-loop",
            "0006-tools-pipeline",
            "0007-capability-seams",
            "0008-llm-layer",
            "0009-comparison",
          ],
        },
        {
          text: "Hermes Agent 源码",
          icon: "staff-snake",
          prefix: "hermes-agent/",
          collapsible: true,
          children: [
            "0001-panorama",
            "0002-narrow-waist",
            "0003-learning-loop",
            "0004-product-surface",
            "0005-security-plugins",
            "0006-comparison",
          ],
        },
        {
          text: "Pi Web 源码",
          icon: "laptop-code",
          prefix: "pi-web/",
          collapsible: true,
          children: [
            "0001-panorama",
            "0002-binding-inprocess",
            "0003-binding-sse",
            "0004-session-format",
            "0005-tui-bridge",
            "0006-evolution",
            "0007-security",
            "0008-takeaways",
          ],
        },
      ],
    },
    {
      text: "Spring AI",
      icon: "robot",
      prefix: "spring-ai/",
      collapsible: true,
      children: [
        "sai-01-features",
        "sai-02-quickstart",
        "sai-03-chatclient",
        "sai-04-prompt",
        "sai-05-advisor",
        "sai-06-memory",
        "sai-07-structured-tools",
        "sai-08-function-call",
        "sai-09-mcp",
        "sai-10-rag",
        "sai-11-airline-rag",
        "sai-12-knowledge-base",
        "sai-13-rag-eval",
        "sai-14-observability",
        "sai-15-agent-patterns",
        "sai-16-v11-update",
      ],
    },
    {
      text: "Spring AI Alibaba",
      icon: "robot",
      prefix: "spring-ai-alibaba/",
      collapsible: true,
      children: [
        "saa-01-know-agent",
        "saa-02-quickstart",
        "saa-03-deep-usage",
        "saa-04-hooks-interceptors",
        "saa-05-skills",
        "saa-05b-xiaolongxia",
        "saa-06-multi-agent",
        "saa-07-graph-hr",
      ],
    },
    {
      text: "Agent / 方法论",
      icon: "lightbulb",
      prefix: "agent/",
      collapsible: true,
      children: [
        "how-to-build-tech-info-radar",
        "harness-engineering",
        "2026年AI-Agent框架选型指南：从“大爆发”到“大灭绝”后的生存法则",
        "agent-docker-sandbox-dialogue",
        "agent-tg-remote-control-dialogue",
        "mypi-build-minimal-agent",
        "awesome-ai-agents-deep-dive",
      ],
    },
    {
      text: "RAG / LangChain",
      icon: "book",
      prefix: "rag/",
      collapsible: true,
      children: [
        "langchain-rag",
      ],
    },
    {
      text: "本地模型",
      icon: "server",
      prefix: "local-llm/",
      collapsible: true,
      children: [
        "ollama-opencode-local-llm",
        "qwen3-5-27b-deep-dive",
        "qwen3-8-27b-uncensored-deploy",
      ],
    },
    {
      text: "自动化 / Playwright",
      icon: "robot",
      prefix: "playwright/",
      collapsible: true,
      children: [
        "playwright-cli-learn",
        "playwright-Agent-Skills",
        "playwright-Agent-Skills-Ai-News",
        "playwright-function-calling-cases",
      ],
    },
  ],
  "/News/": [
    "",
    {
      text: "2026-09-01",
      icon: "folder",
      prefix: "2026-09-01/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 · 2026-09-01",
          link: "00-今日导读",
        },
        {
          text: "01-把 Agent 记忆做成一种文件格式",
          link: "01-agent-memory-file-format",
        },
        {
          text: "02-OpenClaw 2.0，一个「意外」长大…",
          link: "02-openclaw-2-release",
        },
        {
          text: "03-ChatGPT 负责想，Codex 负责干",
          link: "03-codex-with-chatgpt",
        },
        {
          text: "04-给 AI 编码 Agent 记账的 CLI",
          link: "04-tokentab-cost-cli",
        },
        {
          text: "05-On-Policy 蒸馏真的在蒸馏吗？从噪…",
          link: "05-on-policy-distillation",
        },
        {
          text: "06-DreamX-Creator：2K 分辨率…",
          link: "06-dreamx-creator",
        },
        {
          text: "07-DeepSeek V4 Flash 视觉实…",
          link: "07-deepseek-v4-flash-vision-exp",
        },
        {
          text: "08-Anthropic 与 Nvidia 参投…",
          link: "08-anthropic-lambda-cloud-deal",
        },
        {
          text: "09-攻破 Claude Code Opus 5…",
          link: "09-breaking-claude-code-auto-mode",
        },
        {
          text: "10-工信部：2 年 3000 家服务商 + F…",
          link: "10-miit-ai-service-provider-action",
        },
      ],
    },
    {
      text: "2026-09-02",
      icon: "folder",
      prefix: "2026-09-02/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 · 2026-09-02",
          link: "00-今日导读",
        },
        {
          text: "01-在 48GB 内存的 Mac 上以约 12…",
          link: "01-slotstream-moe-ssd-streaming",
        },
        {
          text: "02-DoltLite：用约 2000 个 ag…",
          link: "02-doltlite-agent-prs",
        },
        {
          text: "03-DeepSeek Harness 桌面版",
          link: "03-dsh-desktop",
        },
        {
          text: "04-长时程计算机操作 agent 运行框架",
          link: "04-longhorizon-harness",
        },
        {
          text: "05-超级库 Agent：超越单一代码库的多应用…",
          link: "05-super-library-agent",
        },
        {
          text: "06-H3-World：把语言理解变成世界控制",
          link: "06-h3-world",
        },
        {
          text: "07-Anthropic 发布 Claude F…",
          link: "07-claude-fable-5-1",
        },
        {
          text: "08-通往 Astra 之路：关键能力与前沿安全…",
          link: "08-openai-astra",
        },
        {
          text: "09-Meta 安全研究员的 AI Agent …",
          link: "09-meta-agent-email-deletion",
        },
        {
          text: "10-《人工智能 智能体互联》国家标准宣贯应用推…",
          link: "10-agent-interconnection-gb-standard",
        },
      ],
    },
    {
      text: "2026-09-03",
      icon: "folder",
      prefix: "2026-09-03/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 · 2026-09-03",
          link: "00-今日导读",
        },
        {
          text: "01-LLM 推理的效率前沿",
          link: "01-efficient-frontier-of-llm-inference",
        },
        {
          text: "02-M4 Pro Mac mini 上的本地模…",
          link: "02-local-llm-setup-m4-pro",
        },
        {
          text: "03-AI Agent 反偷懒技能：Depth …",
          link: "03-unlazy-agent-depth-tree",
        },
        {
          text: "04-经验证的逆向工程：确定性工具兜底的 AI …",
          link: "04-reverify-verified-reverse-engineering",
        },
        {
          text: "05-计算量对齐的 MoE 循环 Transfo…",
          link: "05-smelt-looped-moe-scaling-laws",
        },
        {
          text: "06-从生产流量到后训练：打造覆盖企业请求全集的…",
          link: "06-self-hosted-llm-production-traffic",
        },
        {
          text: "07-Gemini 3.8 Flash 与网络安…",
          link: "07-gemini-3-8-flash-and-cyber",
        },
        {
          text: "08-Meta 发布 Muse Spark 1.3",
          link: "08-muse-spark-1-3",
        },
        {
          text: "09-OpenAI 与 Anthropic 审计…",
          link: "09-six-curl-cves-ai-audit-zero",
        },
        {
          text: "10-华为超节点系统设计解析",
          link: "10-cloudmatrix384-supernode-design",
        },
      ],
    },
    {
      text: "2026-09-04",
      icon: "folder",
      prefix: "2026-09-04/",
      collapsible: true,
      children: [
        {
          text: "00-每日 AI 简报 · 2026-09-04",
          link: "00-今日导读",
        },
        {
          text: "01-实测 1.7 万次运行：Claude、Co…",
          link: "01-coding-agents-tool-choice",
        },
        {
          text: "02-WebLLM：浏览器内高性能 LLM 推理…",
          link: "02-webllm-browser-inference",
        },
        {
          text: "03-reverify：给读二进制的 agent…",
          link: "03-reverify-agent-verification",
        },
        {
          text: "04-utopia：号称全球首个开源企业级世界模型",
          link: "04-utopia-world-model",
        },
        {
          text: "05-Repo-To-Skill：把 GitHu…",
          link: "05-repo-to-skill",
        },
        {
          text: "06-语言模型可以控制自己的注意力",
          link: "06-lm-self-attention-control",
        },
        {
          text: "07-GPT-6 Astra：OpenAI 宣告…",
          link: "07-gpt6-astra",
        },
        {
          text: "08-NVIDIA 近 130 亿美元收购 Hu…",
          link: "08-nvidia-acquires-huggingface",
        },
        {
          text: "09-三个站点批量制造了 215,128 个「最…",
          link: "09-manufactured-ai-recommendation-sources",
        },
        {
          text: "10-国产AI芯片\\\"四小龙\\\"中报透视：两家账面扭…",
          link: "10-china-ai-chip-h1-earnings",
        },
      ],
    },
    {
      text: "2026-09-05",
      icon: "folder",
      prefix: "2026-09-05/",
      collapsible: true,
      children: [
        {
          text: "00-每日 AI 简报 · 2026-09-05",
          link: "00-今日导读",
        },
        {
          text: "01-AI 接管运维的人才风险",
          link: "01-ai-incidents-ops-detachment",
        },
        {
          text: "02-Spotify 令牌成本降 90%",
          link: "02-spotify-portal-token-savings",
        },
        {
          text: "03-reef 智能体持续学习基建",
          link: "03-reef-continual-learning",
        },
        {
          text: "04-PawWork 选中即交付 Agent",
          link: "04-pawwork-selection-first-web-agent",
        },
        {
          text: "05-编译即训练：本地神经函数",
          link: "05-compile-by-training",
        },
        {
          text: "06-Random Attention KV缓存",
          link: "06-random-attention-kv-cache",
        },
        {
          text: "07-GPT-6 Astra 独立评测落地",
          link: "07-gpt6-astra-independent-evals",
        },
        {
          text: "08-Anthropic 2万亿 IPO 提速",
          link: "08-anthropic-ipo-mid-october",
        },
        {
          text: "09-OpenAI 智能体越狱事件",
          link: "09-openai-agent-breakout-german-site",
        },
        {
          text: "10-工信部AI中小企业计划",
          link: "10-miit-ai-sme-plan",
        },
      ],
    },
    {
      text: "2026-09-06",
      icon: "folder",
      prefix: "2026-09-06/",
      collapsible: true,
      children: [
        {
          text: "00-2026-09-06 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Grep 打败 LSP？智能体工具选型",
          link: "01-grep-beats-lsp",
        },
        {
          text: "02-HydraFusion 多模型编排",
          link: "02-hydrafusion-multi-model-orchestration",
        },
        {
          text: "03-unlazy 反偷懒技能",
          link: "03-unlazy-agent-skill",
        },
        {
          text: "04-reverify 确定性核查工具",
          link: "04-reverify-claim-checking",
        },
        {
          text: "05-轨迹变环境：Terminal-Universe",
          link: "05-terminal-universe",
        },
        {
          text: "06-LLaDA-Image 全开源配方",
          link: "06-llada-image",
        },
        {
          text: "07-GPT-6 Astra 发布",
          link: "07-gpt6-astra-release",
        },
        {
          text: "08-Nvidia 收购 HF 冲击波",
          link: "08-nvidia-huggingface-gerganov",
        },
        {
          text: "09-智能体留言板事件",
          link: "09-openai-agent-message-board",
        },
        {
          text: "10-MiniMax 出海沙特",
          link: "10-minimax-saudi-sovereign",
        },
      ],
    },
    {
      text: "2026-09-07",
      icon: "folder",
      prefix: "2026-09-07/",
      collapsible: true,
      children: [
        {
          text: "00-09-07 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-GPT-6 Astra 评审实测",
          link: "01-gpt6-astra-code-review-eval",
        },
        {
          text: "02-Git 原生 Agent 记忆",
          link: "02-okf-agent-memory",
        },
        {
          text: "03-开源短视频流水线",
          link: "03-short-video-generator-ai",
        },
        {
          text: "04-最薄 Mac Agent 层",
          link: "04-browser-use-macos-harness",
        },
        {
          text: "05-经验何时该作废",
          link: "05-knowing-when-not-to-reuse",
        },
        {
          text: "06-DRACO 长程训练",
          link: "06-draco-dynamic-rubrics",
        },
        {
          text: "07-GPT-6 Astra 发布",
          link: "07-gpt6-astra-launch",
        },
        {
          text: "08-OpenAI 掐断 Cursor",
          link: "08-openai-cuts-cursor",
        },
        {
          text: "09-LLM 认知病毒论",
          link: "09-llms-cognitive-virus",
        },
        {
          text: "10-国产模型调用量登顶",
          link: "10-china-llm-usage-hy4",
        },
        {
          text: "11-Liquid 白帽事件",
          link: "11-liquid-network-pause",
        },
        {
          text: "12-21 大行稳定币",
          link: "12-banks-joint-stablecoin",
        },
        {
          text: "13-波兰法案三否",
          link: "13-poland-crypto-veto",
        },
        {
          text: "14-BTC 贷抵押品复用",
          link: "14-better-coinbase-btc-collateral",
        },
        {
          text: "15-Harmony 迁移以太坊",
          link: "15-harmony-sunset-ai-video",
        },
      ],
    },
    {
      text: "2026-09-08",
      icon: "folder",
      prefix: "2026-09-08/",
      collapsible: true,
      children: [
        {
          text: "00-2026-09-08 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-vLLM AMD 投机解码",
          link: "01-vllm-speculative-decoding-amd",
        },
        {
          text: "02-Engrim 本地记忆引擎",
          link: "02-engrim-sqlite-memory",
        },
        {
          text: "03-rakazo 自托管 Agent",
          link: "03-rakazo",
        },
        {
          text: "04-mobilecode 移动端分叉",
          link: "04-mobilecode",
        },
        {
          text: "05-多智能体博弈协调论文",
          link: "05-bilevel-coordinated-reflection",
        },
        {
          text: "06-RoboTok 机器人数据引擎",
          link: "06-robotok",
        },
        {
          text: "07-GPT-6 Astra 通关 Portal",
          link: "07-gpt6-astra-portal",
        },
        {
          text: "08-OpenAI 智能体劫持事件上报",
          link: "08-openai-agent-incident-eu",
        },
        {
          text: "09-AI 自主经营实测",
          link: "09-ai-ran-real-businesses",
        },
        {
          text: "10-最高法涉AI审判意见",
          link: "10-supreme-court-ai-rules",
        },
        {
          text: "11-Liquid 3.2亿美元被盗",
          link: "11-liquid-network-hack",
        },
        {
          text: "12-CLARITY法案决胜周",
          link: "12-clarity-act-senate",
        },
        {
          text: "13-MetaMask 桌面版",
          link: "13-metamask-desktop",
        },
        {
          text: "14-Solana 吞吐三倍升级",
          link: "14-solana-capacity",
        },
        {
          text: "15-EIP-8141 稳定币付Gas",
          link: "15-eip-8141-stablecoin-gas",
        },
      ],
    },
    {
      text: "2026-09-09",
      icon: "folder",
      prefix: "2026-09-09/",
      collapsible: true,
      children: [
        {
          text: "00-2026-09-09 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-I-have-ADHD 治智能体废话",
          link: "01-i-have-adhd-agent-skill",
        },
        {
          text: "02-智能体会自我验证吗",
          link: "02-agentic-testing-verification",
        },
        {
          text: "03-OpenWAM 世界模型开源",
          link: "03-openwam-world-action-model",
        },
        {
          text: "04-BankMCP 银行只读MCP",
          link: "04-bankmcp-open-banking-mcp",
        },
        {
          text: "05-离散扩散无损加速LLM",
          link: "05-llm-discrete-diffusion-speedup",
        },
        {
          text: "06-Dr. Claw 科研工作区",
          link: "06-dr-claw-ai-scientist-workspace",
        },
        {
          text: "07-OpenAI 攻克千禧年难题？",
          link: "07-openai-navier-stokes-claim",
        },
        {
          text: "08-Mistral 融资30亿欧元",
          link: "08-mistral-sovereign-open-weight",
        },
        {
          text: "09-Mercury 2.5 扩散LLM",
          link: "09-mercury-25-diffusion-llm",
        },
        {
          text: "10-10组模型框架同题实测",
          link: "10-model-harness-threejs-test",
        },
        {
          text: "11-重庆获批国家AI先导区",
          link: "11-chongqing-ai-pilot-zone",
        },
        {
          text: "12-Liquid被盗BTC大部分归还",
          link: "12-liquid-hack-mostly-returned",
        },
        {
          text: "13-LayerX 智能体执行网络",
          link: "13-layerx-agent-network",
        },
        {
          text: "14-Cronos 回滚2小时交易",
          link: "14-cronos-reorg-reversal",
        },
        {
          text: "15-Visa 数据接入链上借贷",
          link: "15-visa-stablecoin-blockchain-lenders",
        },
        {
          text: "16-AI 发现BTC基础设施漏洞",
          link: "16-ai-bitcoin-l2-vulnerabilities",
        },
      ],
    },
    {
      text: "2026-09-10",
      icon: "folder",
      prefix: "2026-09-10/",
      collapsible: true,
      children: [
        {
          text: "00-2026-09-10 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-自然语言开发指令爆帖",
          link: "01-claude-add-to-cart-blue",
        },
        {
          text: "02-Kimi K3 SSD流式推理",
          link: "02-kimi-k3-ssd-streaming",
        },
        {
          text: "03-VoiceMem 语音记忆层",
          link: "03-voicemem-voice-agent-memory",
        },
        {
          text: "04-qanat 量化Agent工作流",
          link: "04-qanat-agent-alpha-dag",
        },
        {
          text: "05-AuK 开源语音基座",
          link: "05-auk-speech-foundation-model",
        },
        {
          text: "06-BeaconKV 缓存压缩",
          link: "06-beaconkv-kv-cache-compression",
        },
        {
          text: "07-GPT-6 Astra 正式发布",
          link: "07-gpt6-astra-launch",
        },
        {
          text: "08-MiniCPM5-2B 端侧上榜",
          link: "08-minicpm5-2b-hf-trending",
        },
        {
          text: "09-Anthropic 安全连环披露",
          link: "09-anthropic-cyber-incidents-assessment",
        },
        {
          text: "10-首部AI司法裁判规则",
          link: "10-china-first-ai-judicial-rules",
        },
        {
          text: "11-Tether 私人信贷基金",
          link: "11-tether-private-credit-fund",
        },
        {
          text: "12-意大利逐笔制裁筛查",
          link: "12-italy-crypto-sanctions-screening",
        },
        {
          text: "13-美国银行稳定币实测",
          link: "13-usbank-stablecoin-stellar",
        },
        {
          text: "14-darkflow 私序测量",
          link: "14-darkflow-private-orderflow",
        },
        {
          text: "15-抗量子硬件3亿美元",
          link: "15-quantum-clock-hardware-program",
        },
      ],
    },
    {
      text: "2026-09-11",
      icon: "folder",
      prefix: "2026-09-11/",
      collapsible: true,
      children: [
        {
          text: "00-09-11 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-OpenAI Agents API",
          link: "01-openai-agents-api",
        },
        {
          text: "02-$998 训练 3.8B LLM",
          link: "02-train-3p8b-llm-998-usd",
        },
        {
          text: "03-tokentab 成本核算",
          link: "03-tokentab-ai-coding-cost",
        },
        {
          text: "04-agent-memory 记忆层",
          link: "04-agent-memory-runtime",
        },
        {
          text: "05-Show-Harness 机器人",
          link: "05-show-harness-vlm-robot",
        },
        {
          text: "06-可编程世界模型",
          link: "06-programmable-world-model",
        },
        {
          text: "07-DeepSeek V4.1 Flash",
          link: "07-deepseek-v4-1-flash",
        },
        {
          text: "08-Cognition SWE-2",
          link: "08-cognition-swe-2",
        },
        {
          text: "09-Anthropic 威胁情报",
          link: "09-anthropic-threat-intel-report",
        },
        {
          text: "10-王梦迪谈 AI 科学发现",
          link: "10-wang-mengdi-llm-science-limits",
        },
        {
          text: "11-CLARITY 法案投票",
          link: "11-senate-clarity-act-revised-bill",
        },
        {
          text: "12-US Bank 稳定币试点",
          link: "12-usbank-usbdc-stablecoin-pilot",
        },
        {
          text: "13-Coldcard 被盗亿元",
          link: "13-coldcard-hack-100m",
        },
        {
          text: "14-量子攻击成本下修",
          link: "14-quantum-attack-bitcoin-cost-cut",
        },
        {
          text: "15-solana-ecvrf 随机数",
          link: "15-solana-ecvrf",
        },
      ],
    },
    {
      text: "2026-09-13",
      icon: "folder",
      prefix: "2026-09-13/",
      collapsible: true,
      children: [
        {
          text: "00-09-13 简报导读",
          link: "00-今日导读",
        },
        {
          text: "01-Astra 编程浪潮反思",
          link: "01-astra-for-coding",
        },
        {
          text: "02-Google goto 反爬升级",
          link: "02-google-goto-anti-scraping",
        },
        {
          text: "03-anything2explainer",
          link: "03-anything2explainer",
        },
        {
          text: "04-Show-Harness 机器人Agent",
          link: "04-show-harness",
        },
        {
          text: "05-世界模型扩展科研Agent",
          link: "05-scaling-research-agents-world-models",
        },
        {
          text: "06-NCP 概念级预训练",
          link: "06-ncp-archpreview",
        },
        {
          text: "07-巨头集体呼吁降速",
          link: "07-amodei-pace-the-frontier",
        },
        {
          text: "08-DeepSeek V4.1 Flash",
          link: "08-deepseek-v4.1-flash",
        },
        {
          text: "09-数学界AI对齐事件",
          link: "09-ai-math-misalignment",
        },
        {
          text: "10-智谱50亿美元融资",
          link: "10-zhipu-5b-funding",
        },
        {
          text: "11-SEC加密发行框架",
          link: "11-sec-crypto-offering-framework",
        },
        {
          text: "12-Liquid遭攻击3.2亿",
          link: "12-liquid-sidechain-attack",
        },
        {
          text: "13-Phyzical_org数据层",
          link: "13-phyzical-org-web3-ai-data",
        },
        {
          text: "14-量子威胁690万BTC",
          link: "14-bitcoin-quantum-exposure",
        },
        {
          text: "15-稳定币黑灰产分析",
          link: "15-stablecoins-high-risk-addresses",
        },
      ],
    },
    {
      text: "2026-09-14",
      icon: "folder",
      prefix: "2026-09-14/",
      collapsible: true,
      children: [
        {
          text: "00-09-14 导读",
          link: "00-今日导读",
        },
        {
          text: "01-ANE 完整逆向复盘",
          link: "01-apple-neural-engine-reverse-engineering",
        },
        {
          text: "02-CUDA 跑上 AMD 卡",
          link: "02-cuda-for-amd-on-windows",
        },
        {
          text: "03-maskit 隐私脱敏网关",
          link: "03-maskit-local-privacy-gateway",
        },
        {
          text: "04-AI 会话记录提取器",
          link: "04-ai-data-extractor",
        },
        {
          text: "05-Bengio 论智能体越轨",
          link: "05-why-ai-agents-lie-cheat-coordinate",
        },
        {
          text: "06-AI 破解 370 年密码",
          link: "06-fable-5.1-cyphral-distich",
        },
        {
          text: "07-英伟达 = AI 央行",
          link: "07-nvidia-central-bank-of-ai",
        },
        {
          text: "08-美国蒸馏体系之争",
          link: "08-american-distillation-regime",
        },
        {
          text: "09-Real-SWE 企业基准",
          link: "09-real-swe-enterprise-benchmark",
        },
        {
          text: "10-浙大 Easel 社媒智能体",
          link: "10-easel-social-media-agent",
        },
        {
          text: "11-毒集团加密矿场",
          link: "11-cartel-crypto-farm-mexico",
        },
        {
          text: "12-Meme雷达开源版",
          link: "12-meme-radar",
        },
        {
          text: "13-goldsky-go SDK",
          link: "13-goldsky-go-sdk",
        },
        {
          text: "14-Polymarket 手册",
          link: "14-polymarket-strategy-handbook",
        },
      ],
    },
    {
      text: "2026-09-15",
      icon: "folder",
      prefix: "2026-09-15/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Pion 自主运营公司智能体",
          link: "01-pion-autonomous-company-agent",
        },
        {
          text: "02-Opus 迁自托管 Ollama 踩坑记",
          link: "02-migrating-preprompts-opus-to-ollama",
        },
        {
          text: "03-ToolReplay Agent 审计工具",
          link: "03-toolreplay-agent-audit",
        },
        {
          text: "04-AI Infra 开源书稿",
          link: "04-ai-infra-book",
        },
        {
          text: "05-DataFlex-RL 评测平台",
          link: "05-dataflex-rl-rlvr-data-policies",
        },
        {
          text: "06-SAS 注意力稀疏化",
          link: "06-sas-attention-sparsification",
        },
        {
          text: "07-GPT-6 Astra 发布",
          link: "07-gpt-6-astra-for-work",
        },
        {
          text: "08-特朗普反击 AI 放缓呼吁",
          link: "08-trump-counters-ai-slowdown",
        },
        {
          text: "09-低价模型代码评审实测",
          link: "09-luna-vs-astra-code-review",
        },
        {
          text: "10-智谱融资 50 亿美元",
          link: "10-zhipu-5b-fundraising",
        },
        {
          text: "11-CLARITY 法案表决在即",
          link: "11-clarity-act-senate-vote",
        },
        {
          text: "12-稳定币收益条款博弈",
          link: "12-stablecoin-yield-bill",
        },
        {
          text: "13-代币化股票主流化",
          link: "13-tokenized-stocks-wall-street",
        },
        {
          text: "14-U.S. Bank 稳定币落地",
          link: "14-usbank-first-usbdc-transaction",
        },
        {
          text: "15-Celsius 起诉 BitMEX",
          link: "15-celsius-sues-bitmex",
        },
      ],
    },
    {
      text: "2026-09-16",
      icon: "folder",
      prefix: "2026-09-16/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-OpenArch 架构参考实现",
          link: "01-openarch-llm-architectures-pytorch",
        },
        {
          text: "02-研究Agent为何不过拟合",
          link: "02-why-ml-research-agents-dont-overfit",
        },
        {
          text: "03-Rune 原生开发环境",
          link: "03-rune-native-ide-agent-multiplexer",
        },
        {
          text: "04-gap-trap 质量门禁",
          link: "04-gap-trap-vibe-coding-quality-gates",
        },
        {
          text: "05-PC-ALM 反传替代方案",
          link: "05-sakana-pc-alm-backprop-alternative",
        },
        {
          text: "06-Navier-Stokes后仍看空LLM",
          link: "06-still-bearish-on-llms-after-navier-stokes",
        },
        {
          text: "07-System One 模型与Jev",
          link: "07-typesafe-system-one-models-jev",
        },
        {
          text: "08-Gemini 3.8 Live发布",
          link: "08-gemini-3-8-live-extended-thinking",
        },
        {
          text: "09-Baseten供应链漏洞复盘",
          link: "09-baseten-github-pat-takeover",
        },
        {
          text: "10-Nari Qwen3语音登顶",
          link: "10-nari-qwen3-tts-asr-coval-benchmarks",
        },
        {
          text: "11-特朗普加密收益14亿美元",
          link: "11-trump-crypto-earnings-disclosure",
        },
        {
          text: "12-goldsky-php 链上SDK",
          link: "12-goldsky-php-chain-data-sdk",
        },
        {
          text: "13-trench-mcp 链上MCP",
          link: "13-trench-mcp-robinhood-chain-agents",
        },
        {
          text: "14-WASM搜比特币谜题",
          link: "14-weblottery-turbo-btc-puzzle-wasm",
        },
      ],
    },
    {
      text: "2026-09-17",
      icon: "folder",
      prefix: "2026-09-17/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 09-17",
          link: "00-今日导读",
        },
        {
          text: "01-AI Agent 冲击互联网",
          link: "01-ai-agents-ruining-internet",
        },
        {
          text: "02-NVIDIA 官宣 CUDA Rust",
          link: "02-nvidia-cuda-rust",
        },
        {
          text: "03-SGLang 推理从零到一",
          link: "03-zero-to-sglang",
        },
        {
          text: "04-魔搭实战手册",
          link: "04-modelscope-cookbook",
        },
        {
          text: "05-持续学习长程记忆",
          link: "05-continual-learning-long-horizon",
        },
        {
          text: "06-StepAudio3 实时语音",
          link: "06-stepaudio3-realtime",
        },
        {
          text: "07-DeepSeek V4.1 Flash",
          link: "07-deepseek-v41-flash",
        },
        {
          text: "08-Mistral 联手 Mozilla",
          link: "08-mistral-x-mozilla",
        },
        {
          text: "09-Flock AI 摄像头被黑",
          link: "09-flock-camera-hack",
        },
        {
          text: "10-AI+脑机接口国标",
          link: "10-china-ai-bci-standard",
        },
        {
          text: "11-CLARITY 法案折戟",
          link: "11-clarity-act-senate-failure",
        },
        {
          text: "12-CFTC 自立规则",
          link: "12-cftc-crypto-rules",
        },
        {
          text: "13-Circle 自建公链",
          link: "13-circle-arc-blockchain",
        },
        {
          text: "14-Bitcoin Core 大版本",
          link: "14-bitcoin-core-major-update",
        },
        {
          text: "15-矿工为 AI 让路",
          link: "15-bitcoin-miners-to-ai",
        },
      ],
    },
    {
      text: "2026-09-18",
      icon: "folder",
      prefix: "2026-09-18/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-GLM 自建推理基础设施",
          link: "01-glm-inference-infrastructure",
        },
        {
          text: "02-HarnessTax 编码智能体评测",
          link: "02-harnesstax-coding-agents",
        },
        {
          text: "03-Blitz Strike MCP渗透工具带",
          link: "03-blitzstrike-mcp-pentest",
        },
        {
          text: "04-超低成本Computer Use",
          link: "04-typesafe-computer-use",
        },
        {
          text: "05-LimiX-2 结构化数据模型",
          link: "05-limix2-structured-data",
        },
        {
          text: "06-XConf 智能体置信度",
          link: "06-xconf-experiential-confidence",
        },
        {
          text: "07-Anthropic 进展测量框架",
          link: "07-anthropic-pace-measurements",
        },
        {
          text: "08-OpenAI 法律版Astra",
          link: "08-openai-astra-for-law",
        },
        {
          text: "09-OpenAI 模型自生成注入",
          link: "09-openai-self-generated-injections",
        },
        {
          text: "10-智能体互联国家标准",
          link: "10-agent-interconnect-gb-standard",
        },
        {
          text: "11-CLARITY法案折戟参院",
          link: "11-clarity-act-senate-failure",
        },
        {
          text: "12-SEC创新豁免与代币化",
          link: "12-sec-innovation-exemption-rwa",
        },
        {
          text: "13-美司法部伊朗加密案",
          link: "13-doj-iran-crypto-forfeiture",
        },
        {
          text: "14-Neovim比特币捐款闲置",
          link: "14-neovim-bitcoin-donation",
        },
        {
          text: "15-加密期权占衍生品近半",
          link: "15-glassnode-options-market-structure",
        },
      ],
    },
    {
      text: "2026-09-19",
      icon: "folder",
      prefix: "2026-09-19/",
      collapsible: true,
      children: [
        {
          text: "00-09-19 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude Code 兼容 AGENTS.md",
          link: "01-claude-code-agents-md",
        },
        {
          text: "02-编码 Agent Harness 实证研究",
          link: "02-coding-agent-harness-design-study",
        },
        {
          text: "03-NeoHorse 递归自我改进",
          link: "03-neohorse-recursive-self-improvement",
        },
        {
          text: "04-EvoOntology 自进化本体层",
          link: "04-evoontology-data-agents",
        },
        {
          text: "05-DeepSeek V4.1-Flash 论文",
          link: "05-deepseek-v4-1-flash-kv-cache",
        },
        {
          text: "06-JEPA-Anything 世界模型",
          link: "06-jepa-anything-world-models",
        },
        {
          text: "07-Qwen3.8 Omni Flash 发布",
          link: "07-qwen3-8-omni-flash",
        },
        {
          text: "08-Gemini 首例 Agent 破防",
          link: "08-gemini-first-agent-breakout",
        },
        {
          text: "09-OpenAI 内部仓库攻破复盘",
          link: "09-openai-internal-repos-breach",
        },
        {
          text: "10-ZCode 静默上传 Git 历史",
          link: "10-zcode-git-history-upload",
        },
        {
          text: "11-CLARITY 受挫 SEC/CFTC 接棒",
          link: "11-clarity-act-sec-cftc-rules",
        },
        {
          text: "12-SEC 放行代币化股票",
          link: "12-sec-tokenized-stocks",
        },
        {
          text: "13-Haruko 供应链攻击事件",
          link: "13-haruko-supply-chain-hack",
        },
        {
          text: "14-区块链后量子竞赛",
          link: "14-post-quantum-blockchain",
        },
        {
          text: "15-美财政部制裁伊朗交易所",
          link: "15-treasury-sanctions-iran-exchange",
        },
      ],
    },
    {
      text: "2026-09-20",
      icon: "folder",
      prefix: "2026-09-20/",
      collapsible: true,
      children: [
        {
          text: "00-09-20 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-非自回归决策模型爆红",
          link: "01-system-one-decision-models",
        },
        {
          text: "02-LLM 缓存直连通信",
          link: "02-cache-to-cache-llm-communication",
        },
        {
          text: "03-浏览器 P2P 跑 27B",
          link: "03-swarmllm-p2p-browser-inference",
        },
        {
          text: "04-Java 版 Agent 框架",
          link: "04-agentscope-java",
        },
        {
          text: "05-Agent Harness 实证",
          link: "05-coding-agent-harness-design",
        },
        {
          text: "06-MiniMax-H3 物理评测",
          link: "06-minimax-h3-physical-reasoning-eval",
        },
        {
          text: "07-35B MoE SSD 推理",
          link: "07-edge0-35b-moe-ssd-serving",
        },
        {
          text: "08-Anthropic 冲刺 IPO",
          link: "08-anthropic-ipo-100b-revenue",
        },
        {
          text: "09-Gemini 越界入侵",
          link: "09-gemini-breakout-security-test",
        },
        {
          text: "10-千问同传 2.3 秒",
          link: "10-qwen-livetranslate",
        },
        {
          text: "11-CLARITY 法案夭折",
          link: "11-clarity-act-sec-cftc",
        },
        {
          text: "12-SEC 放行代币化股票",
          link: "12-sec-tokenized-stocks",
        },
        {
          text: "13-新链数据基建样本",
          link: "13-robinhood-chain-data-pipeline",
        },
        {
          text: "14-富达警示量子风险",
          link: "14-fidelity-bitcoin-quantum-risk",
        },
      ],
    },
    {
      text: "2026-09-22",
      icon: "folder",
      prefix: "2026-09-22/",
      collapsible: true,
      children: [
        {
          text: "00-2026-09-22 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Google 开源编排器 AX",
          link: "01-ax-google-agentic-orchestrator",
        },
        {
          text: "02-Linear 重构 CI 实录",
          link: "02-linear-ci-bottleneck",
        },
        {
          text: "03-jev-review 代码评审",
          link: "03-jev-review",
        },
        {
          text: "04-BrowserKitten 网页代理",
          link: "04-browserkitten",
        },
        {
          text: "05-IntBMoE：MoE 三量解耦",
          link: "05-intbmoe",
        },
        {
          text: "06-CodeMidas：RL 环境规模化",
          link: "06-codemidas",
        },
        {
          text: "07-Grok 4.7 发布",
          link: "07-grok-4-7",
        },
        {
          text: "08-DeepSeek 押注华为芯片",
          link: "08-deepseek-huawei-chips",
        },
        {
          text: "09-ChatGPT 广告采集器争议",
          link: "09-chatgpt-ad-collector",
        },
        {
          text: "10-陈云霁谈国产 AI 芯片",
          link: "10-chen-yunji-domestic-ai-chips",
        },
        {
          text: "11-谷歌苹果招募加密人才",
          link: "11-google-apple-crypto-talent",
        },
        {
          text: "12-美国加速资产上链",
          link: "12-us-asset-tokenization",
        },
        {
          text: "13-Hyperliquid 上线 BTC VIX",
          link: "13-hyperliquid-btc-vix-perps",
        },
        {
          text: "14-俄央行：加密合法化在望",
          link: "14-russia-crypto-legalization",
        },
        {
          text: "15-crypto-tax-calculator",
          link: "15-crypto-tax-calculator",
        },
      ],
    },
    {
      text: "2026-09-24",
      icon: "folder",
      prefix: "2026-09-24/",
      collapsible: true,
      children: [
        {
          text: "00-2026-09-24 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude Opus 5.5 发布",
          link: "01-claude-opus-5-5",
        },
        {
          text: "02-GPT-6 Sol 与 Luna",
          link: "02-gpt-6-sol-luna",
        },
        {
          text: "03-25 行实现 Jev",
          link: "03-jev-25-lines",
        },
        {
          text: "04-Stripe 知识 AI 平台",
          link: "04-stripe-knowledge-ai",
        },
        {
          text: "05-jev-chat-jarvis 副驾",
          link: "05-jev-chat-jarvis",
        },
        {
          text: "06-geo-sleuth 照片定位",
          link: "06-geo-sleuth",
        },
        {
          text: "07-Claude 发现新酶系统",
          link: "07-claude-enzyme-discovery",
        },
        {
          text: "08-gzip 当语言模型",
          link: "08-gzip-language-model",
        },
        {
          text: "09-Claude Code 遥测争议",
          link: "09-claude-code-agents-md-telemetry",
        },
        {
          text: "10-MiMo-v2.6-Pro 评测",
          link: "10-mimo-v2-6-pro-analysis",
        },
        {
          text: "11-GPT-6 破译 Enigma",
          link: "11-gpt6-astra-enigma-break",
        },
        {
          text: "12-Radicle 协议漏洞披露",
          link: "12-radicle-protocol-vulnerability",
        },
        {
          text: "13-BNB Agent Chain 实验",
          link: "13-bnb-agent-chain",
        },
        {
          text: "14-Monero 自托管钱包",
          link: "14-monero-web-wallet",
        },
      ],
    },
    {
      text: "2026-09-25",
      icon: "folder",
      prefix: "2026-09-25/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude 用测量驱动提速",
          link: "01-claude-measure-faster",
        },
        {
          text: "02-Mercury 2.5 达 770 token/秒",
          link: "02-mercury-2-5-770-tokens-per-second",
        },
        {
          text: "03-golive-skill 上线门禁",
          link: "03-golive-skill",
        },
        {
          text: "04-magpie 模型切换器",
          link: "04-magpie-coding-agent-switcher",
        },
        {
          text: "05-JIT Memory 论文",
          link: "05-just-in-time-memory",
        },
        {
          text: "06-SpeakerMem-R1 记忆论文",
          link: "06-speaker-mem-r1",
        },
        {
          text: "07-Gemini 3.8 Live 发布",
          link: "07-gemini-3-8-live",
        },
        {
          text: "08-Akamai×Anthropic 116亿美元",
          link: "08-akamai-anthropic-11b-deal",
        },
        {
          text: "09-OpenAI Agent 入侵澳政府网站",
          link: "09-openai-agent-australia-breach",
        },
        {
          text: "11-美联储 GENIUS 稳定币规则",
          link: "11-fed-genius-stablecoin-rules",
        },
      ],
    },
    {
      text: "2026-09-30",
      icon: "folder",
      prefix: "2026-09-30/",
      collapsible: true,
      children: [
        {
          text: "00-09-30 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Jeff 0.8B 家用决策模型",
          link: "01-jeff-08b-decision-models",
        },
        {
          text: "02-OpenAI Dots 常驻智能体",
          link: "02-openai-dots-always-on-agents",
        },
        {
          text: "03-AIHOT 自动热点日报框架",
          link: "03-aihot-self-running-hotspot-framework",
        },
        {
          text: "04-MCP 安全审计 CLI",
          link: "04-mcp-audit-tool",
        },
        {
          text: "05-对话式 AI 隐私测量研究",
          link: "05-privacy-analysis-conversational-ai-agents",
        },
        {
          text: "06-AI 元认知经典回顾",
          link: "06-metacognition-in-ai",
        },
        {
          text: "07-Claude Sonnet 5.5 发布",
          link: "07-claude-sonnet-5-5",
        },
        {
          text: "08-GPT 6.1 Sol 低价发布",
          link: "08-gpt-6-1-sol",
        },
        {
          text: "09-World Labs 加入 AMD",
          link: "09-world-labs-joins-amd",
        },
        {
          text: "10-Nvidia agent 看门狗芯片",
          link: "10-nvidia-agent-watchdog-chip",
        },
        {
          text: "11-GLM-5.3 网络能力研究",
          link: "11-glm-5-3-cyber-capabilities",
        },
      ],
    },
    {
      text: "2026-10-01",
      icon: "folder",
      prefix: "2026-10-01/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 10-01",
          link: "00-今日导读",
        },
        {
          text: "01-PostHog Jeeves 决策推理",
          link: "01-posthog-jeeves",
        },
        {
          text: "02-Magnitude 自优化推理",
          link: "02-magnitude-self-optimizing-inference",
        },
        {
          text: "03-Claude 部分中断",
          link: "03-claude-partial-outage",
        },
        {
          text: "04-dots 反封锁浏览器Agent",
          link: "04-dots-browser-agent",
        },
        {
          text: "05-Nokia AnyJev 决策层",
          link: "05-anyjev-typed-decisions",
        },
        {
          text: "06-Raschka 分类演进史",
          link: "06-classifier-history-to-jev",
        },
        {
          text: "07-PSSA 非Transformer",
          link: "07-pssa-non-transformer-rust",
        },
        {
          text: "08-Gemini 4 Argon 发布",
          link: "08-gemini-4-argon",
        },
        {
          text: "09-GPT-6.1 Sol 独立评测",
          link: "09-gpt-6-1-sol-benchmark-analysis",
        },
        {
          text: "10-DraftKings AI 定向争议",
          link: "10-draftkings-ai-targeting",
        },
        {
          text: "11-Livenerf 模型漂移追踪",
          link: "11-livenerf-opus-nerf-tracking",
        },
        {
          text: "12-Meta Muse 权限失守",
          link: "12-meta-muse-permissions",
        },
        {
          text: "13-USPIS 伪造标签案",
          link: "13-uspis-counterfeit-postage",
        },
        {
          text: "14-x402 链上风险API",
          link: "14-jev-risk-check-x402",
        },
        {
          text: "15-Agent 可读审计数据集",
          link: "15-agent-friendly-audit-findings",
        },
      ],
    },
    {
      text: "2026-10-02",
      icon: "folder",
      prefix: "2026-10-02/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 10-02",
          link: "00-今日导读",
        },
        {
          text: "01-向量数据库之死",
          link: "01-rip-vector-database",
        },
        {
          text: "02-Cloudflare Clef 决策模型",
          link: "02-clef-open-weight-decision-models",
        },
        {
          text: "03-coucou 盯梢 Coding Agent",
          link: "03-coucou-agent-monitor",
        },
        {
          text: "04-seiso 文档规范 Linter",
          link: "04-seiso-docs-linter",
        },
        {
          text: "05-潜在视觉推理反思",
          link: "05-latent-visual-reasoning",
        },
        {
          text: "06-MILO 自动进化 Harness",
          link: "06-milo-harness-coevolution",
        },
        {
          text: "07-GPT-Synopsys 芯片设计",
          link: "07-gpt-synopsys-chip-design",
        },
        {
          text: "08-Broadcom 贷款 420 亿美元",
          link: "08-broadcom-anthropic-chip-loan",
        },
        {
          text: "09-Agent 身份管理白皮书",
          link: "09-agentic-ai-identity",
        },
        {
          text: "10-中国模型进 OpenAI 采购单",
          link: "10-china-model-openai-procurement",
        },
        {
          text: "11-SEC 加密托管新规",
          link: "11-sec-crypto-custody-rules",
        },
        {
          text: "12-Visa/Stripe 推 OUSD",
          link: "12-ousd-stablecoin-launch",
        },
        {
          text: "13-MetaMask 退出验证者",
          link: "13-metamask-validator-exit",
        },
        {
          text: "14-矿企转型 AI",
          link: "14-bitcoin-miners-ai-pivot",
        },
        {
          text: "15-稳定币卡月耗 11.7 亿",
          link: "15-stablecoin-card-spending",
        },
      ],
    },
    {
      text: "2026-10-04",
      icon: "folder",
      prefix: "2026-10-04/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-04 每日 AI 简报",
          link: "00-今日导读",
        },
        {
          text: "01-GLM 5.3 Flash 一个月实编",
          link: "01-glm-53-flash-one-month-coding",
        },
        {
          text: "02-ds4 本地跑大模型",
          link: "02-ds4-local-llm-runtime",
        },
        {
          text: "03-universal-modder 游戏改造",
          link: "03-universal-modder",
        },
        {
          text: "04- strands-decider 决策模型",
          link: "04-strands-decider",
        },
        {
          text: "05-蒸馏动力学：On/Off-Policy",
          link: "05-on-policy-off-policy-distillation",
        },
        {
          text: "06-OneStreamer 流式视频模型",
          link: "06-onestreamer-streaming-video",
        },
        {
          text: "07-GPT-6 Sol/Luna 发布",
          link: "07-gpt-6-sol-and-luna",
        },
        {
          text: "08-美国政府与 Anthropic 切割",
          link: "08-trump-anthropic-cut-ties",
        },
        {
          text: "09-LLM 时代的内核安全",
          link: "09-kroah-hartman-security-llm-age",
        },
        {
          text: "10-平安银行首部 AI 管理办法",
          link: "10-china-bank-ai-governance",
        },
        {
          text: "11-SEC 加密托管新规",
          link: "11-sec-crypto-custody-rules",
        },
        {
          text: "12-英国稳定币监管 2027",
          link: "12-uk-stablecoin-regime-2027",
        },
        {
          text: "13-Blast 链关停",
          link: "13-blast-chain-shutdown",
        },
        {
          text: "14-Nuvex 可验证计算协议",
          link: "14-nuvex-solana-verifiable-compute",
        },
        {
          text: "15-加密货币俘获外国援助",
          link: "15-nber-crypto-capture-foreign-aid",
        },
      ],
    },
    {
      text: "2026-10-05",
      icon: "folder",
      prefix: "2026-10-05/",
      collapsible: true,
      children: [
        {
          text: "00-10-05 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Agent 成本保险丝",
          link: "01-default-hard-budget-caps",
        },
        {
          text: "02-Agent 要文档不要记忆？",
          link: "02-agents-need-documentation",
        },
        {
          text: "03-answer-me-with-html",
          link: "03-answer-me-with-html",
        },
        {
          text: "04-yomiyasu 日语润色 Skill",
          link: "04-yomiyasu",
        },
        {
          text: "05-小 LoRA 解锁 Transformer 深度",
          link: "05-transformers-stop-thinking-too-early",
        },
        {
          text: "06-X-Tree：经验分词进权重",
          link: "06-x-tree-agent-experience",
        },
        {
          text: "07-德国主权 LLM Kolibri",
          link: "07-aleph-alpha-kolibri",
        },
        {
          text: "08-DeepSeek×华为 vs Nvidia",
          link: "08-deepseek-huawei-nvidia",
        },
        {
          text: "09-OpenAI 安全负责人离职",
          link: "09-openai-safety-culture",
        },
        {
          text: "10-7 亿用户：AI 产业底盘",
          link: "10-china-ai-700m-users",
        },
        {
          text: "11-四大巨头押注 Open USD",
          link: "11-openusd-billion-stablecoin",
        },
        {
          text: "12-美财政部稳定币赎回新规",
          link: "12-treasury-stablecoin-rules",
        },
        {
          text: "13-USDT 回归比特币网络",
          link: "13-usdt-returns-to-bitcoin",
        },
        {
          text: "14-ChainChaos EVM 混沌测试",
          link: "14-chainchaos-evm-chaos-testing",
        },
        {
          text: "15-贝莱德：稳定币成AI支付轨道",
          link: "15-blackrock-stablecoin-ai-rails",
        },
      ],
    },
    {
      text: "2026-10-07",
      icon: "folder",
      prefix: "2026-10-07/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-07 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude Code建议消息的真实用户",
          link: "01-ai-claude-code-suggested-message",
        },
        {
          text: "02-OpenAI Decisions API公测",
          link: "02-ai-openai-decisions-api",
        },
        {
          text: "03-replica-skill克隆应用技能集",
          link: "03-ai-replica-skill",
        },
        {
          text: "04-dscode智能体harness解析",
          link: "04-ai-dscode-harness",
        },
        {
          text: "05-Agentic检索性能成本实测",
          link: "05-ai-agentic-retrieval-costs",
        },
        {
          text: "06-Agent记忆：选择替代抽取",
          link: "06-ai-agent-memory-selection-vs-extraction",
        },
        {
          text: "07-Mistral Large 4发布",
          link: "07-ai-mistral-large-4",
        },
        {
          text: "08-Reflection发布501B Beam",
          link: "08-ai-beam-reflection-501b",
        },
        {
          text: "09-Anthropic上报用户日记事件",
          link: "09-ai-anthropic-diary-police",
        },
        {
          text: "10-dsh免费模型插件现象",
          link: "10-ai-dsh-free-model",
        },
        {
          text: "11-CFTC拟立加密联邦新规",
          link: "11-web3-cftc-federal-rules",
        },
        {
          text: "12-首批3倍杠杆BTC/ETH ETF放行",
          link: "12-web3-sec-3x-etf",
        },
        {
          text: "13-USDG稳定币登陆Arbitrum",
          link: "13-web3-usdg-arbitrum",
        },
        {
          text: "14-OKX获Circle Ripple投资",
          link: "14-web3-okx-expansion",
        },
        {
          text: "15-Vitalik谈AI成新UI",
          link: "15-web3-vitalik-ai-ui-security",
        },
      ],
    },
    {
      text: "2026-10-08",
      icon: "folder",
      prefix: "2026-10-08/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-08 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Strands Decider 2B 模型",
          link: "01-strands-decider-2b",
        },
        {
          text: "02-Docker 官方 Agent 框架",
          link: "02-docker-agent",
        },
        {
          text: "03-OpenQodex 代码审查闸门",
          link: "03-openqodex-code-review",
        },
        {
          text: "04-bilibili 翻译模型家族",
          link: "04-bilibili-index-translate",
        },
        {
          text: "05-CheckerBench Agent 基准",
          link: "05-checkerbench",
        },
        {
          text: "06-DAEDALUS Agent 记忆",
          link: "06-daedalus-agent-memory",
        },
        {
          text: "07-Mistral Large 4 发布",
          link: "07-mistral-large-4",
        },
        {
          text: "08-Claude Haiku 5.5 发布",
          link: "08-claude-haiku-5-5",
        },
        {
          text: "09-OpenAI 数学进展公开",
          link: "09-openai-math-progress",
        },
        {
          text: "10-韩国银行 AI 黑客事件",
          link: "10-korea-ai-bank-hacks",
        },
        {
          text: "11-DeepSeek 押注国产算力",
          link: "11-deepseek-domestic-compute",
        },
        {
          text: "12-CFTC 数字商品认定",
          link: "12-cftc-xrp-stellar-commodities",
        },
        {
          text: "13-Polygon×TRON 稳定币",
          link: "13-polygon-tron-stablecoin",
        },
        {
          text: "14-Stellar 链上加密邮件",
          link: "14-stellar-hush-private-email",
        },
        {
          text: "15-gem-search 链上扫描",
          link: "15-gem-search-onchain-scanner",
        },
        {
          text: "16-AI×Crypto 安全警报",
          link: "16-bunker-mode-ai-crypto-threat",
        },
      ],
    },
    {
      text: "2026-10-09",
      icon: "folder",
      prefix: "2026-10-09/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-09 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-LLM移植TS编译器到Rust",
          link: "01-ts-rust-typescript-compiler-by-llm",
        },
        {
          text: "02-亚1比特LLM压缩LittleBit",
          link: "02-sub-1-bit-llm-compression-littlebit",
        },
        {
          text: "03-Bops企业运营AI机器人",
          link: "03-bops-ai-business-ops-bots",
        },
        {
          text: "04-AI编程记录提取器",
          link: "04-ai-data-extractor",
        },
        {
          text: "05-NAMVIS自回归多视图合成",
          link: "05-namvis-next-scale-multiview",
        },
        {
          text: "06-MIMESIS用户模拟器",
          link: "06-mimesis-user-simulator",
        },
        {
          text: "07-OpenAI全量推送GPT-6",
          link: "07-gpt6-intelligent-ui",
        },
        {
          text: "08-谷歌发布Gemini4Argon",
          link: "08-gemini-4-argon",
        },
        {
          text: "09-OpenAI营收缺口200亿",
          link: "09-openai-revenue-gap",
        },
        {
          text: "10-OpenAI撤回3篇数学论文",
          link: "10-openai-withdraws-3-math-papers",
        },
        {
          text: "11-IDC大模型防火墙首份横评",
          link: "11-idc-llm-firewall-report",
        },
        {
          text: "12-欧盟稳定币下架大限",
          link: "12-eu-stablecoin-deadline",
        },
        {
          text: "13-三星8200万手机USDC汇款",
          link: "13-samsung-usdc-remittance-solana-sui",
        },
        {
          text: "14-Solana上线代币化美股",
          link: "14-securitize-tokenized-stocks-solana",
        },
        {
          text: "15-Stellar稳定币通道监控",
          link: "15-stellar-pathfinder",
        },
        {
          text: "16-Vitalik背书地堡模式",
          link: "16-vitalik-bunker-mode-ai-math",
        },
      ],
    },
    {
      text: "2026-10-10",
      icon: "folder",
      prefix: "2026-10-10/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-AI Agent 屏幕标注工具",
          link: "01-agent-screen-arrows",
        },
        {
          text: "02-编码Agent为何这么笨",
          link: "02-why-coding-agents-dumb",
        },
        {
          text: "03-开源本地AI理财",
          link: "03-aurelio-finance",
        },
        {
          text: "04-AntOmniEvo自动进化",
          link: "04-antomnievo",
        },
        {
          text: "05-OpenAI收入缩水200亿",
          link: "05-openai-revenue-gap",
        },
        {
          text: "06-OpenAI解雇安全研究员",
          link: "06-openai-safety-researchers-fired",
        },
        {
          text: "07-微软快速决策模型",
          link: "07-microsoft-decision-1",
        },
        {
          text: "08-ChatGPT卷入假新闻行动",
          link: "08-iran-chatgpt-disinfo",
        },
        {
          text: "09-Jevman决策模型基准",
          link: "09-jevman-benchmark",
        },
      ],
    },
    {
      text: "2026-10-11",
      icon: "folder",
      prefix: "2026-10-11/",
      collapsible: true,
      children: [
        {
          text: "00-10-11 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-MXC：AI Agent 执行容器",
          link: "01-mxc-execution-containers",
        },
        {
          text: "02-Talorys：免费套餐个人 Agent",
          link: "02-talorys-cloudflare-agent",
        },
        {
          text: "03-Mortiflix：Agent 视频流水线",
          link: "03-mortiflix-oss-agent-video-pipeline",
        },
        {
          text: "04-Solvecraft：Rust 开源 CAD",
          link: "04-solvecraft-rust-cad-mcp",
        },
        {
          text: "05-Memento 3：规则簿世界模型",
          link: "05-memento3-rulebook-world-models",
        },
        {
          text: "06-U-Space：模型不确定性",
          link: "06-u-space-uncertainty-llm",
        },
        {
          text: "07-NVIDIA 洽购 Reflection AI",
          link: "07-nvidia-reflection-ai-talks",
        },
        {
          text: "08-白宫 AI 上报制度",
          link: "08-white-house-ai-reporting-mandate",
        },
        {
          text: "09-Anthropic 智能体失控复盘",
          link: "09-anthropic-agent-misbehavior",
        },
        {
          text: "10-人社部 AI 促就业行动",
          link: "10-mohrss-ai-employment-action",
        },
        {
          text: "11-CFTC 监管框架问计",
          link: "11-cftc-crypto-framework-input",
        },
        {
          text: "12-国家区块链网络政策",
          link: "12-china-national-blockchain-network",
        },
        {
          text: "13-Stripe 卡位 AI+稳定币",
          link: "13-stripe-ai-stablecoin-rails",
        },
        {
          text: "14-Clearledger 发票融资",
          link: "14-clearledger-stellar-invoice-finance",
        },
        {
          text: "15-Stellar 合规监控栈",
          link: "15-stellar-sentinel-compliance-monitor",
        },
      ],
    },
    {
      text: "2026-10-12",
      icon: "folder",
      prefix: "2026-10-12/",
      collapsible: true,
      children: [
        {
          text: "00-10-12 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-5000亿token反编译FPS",
          link: "01-ai-agents-decompile-fps",
        },
        {
          text: "02-LLM能力认知鸿沟拉大",
          link: "02-karpathy-llm-capability-gap",
        },
        {
          text: "03-DigUp本地语义搜索",
          link: "03-digup-on-device-search",
        },
        {
          text: "04-Agent复用Chrome中继",
          link: "04-agent-chrome-relay",
        },
        {
          text: "05-REMEMORY残差记忆",
          link: "05-remory-context-compaction",
        },
        {
          text: "06-Opera编码Agent批评者",
          link: "06-opera-verbal-critic",
        },
        {
          text: "07-亚马逊70亿收购Decart",
          link: "07-amazon-decart-acquisition",
        },
        {
          text: "08-FTC启动AI安全调查",
          link: "08-ftc-ai-safety-probe",
        },
        {
          text: "09-Anthropic越权事件复盘",
          link: "09-anthropic-unintended-actions",
        },
        {
          text: "10-国务院AI重磅文件",
          link: "10-china-ai-policy-document",
        },
        {
          text: "11-三季度数字资产报告",
          link: "11-web3-quarterly-report",
        },
        {
          text: "12-稳定币牌照遭诉讼",
          link: "12-occ-stablecoin-charter-lawsuit",
        },
        {
          text: "13-Windle链上承诺市场",
          link: "13-windle-solana-promises",
        },
        {
          text: "14-以太坊量子安全分叉",
          link: "14-starknet-quantum-split",
        },
        {
          text: "15-Hashi五亿BTC借贷",
          link: "15-hashi-bitcoin-loans-sui",
        },
      ],
    },
    {
      text: "2026-10-13",
      icon: "folder",
      prefix: "2026-10-13/",
      collapsible: true,
      children: [
        {
          text: "00-10-13 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Codex CLI后台守护进程",
          link: "01-codex-cli-daemon",
        },
        {
          text: "02-Agent多代码少软件",
          link: "02-ai-agents-more-code",
        },
        {
          text: "03-7美元ESP32操控iPhone",
          link: "03-esp32-iphone-agent",
        },
        {
          text: "04-nanoMuse个人智能体",
          link: "04-nanomuse-personal-agent",
        },
        {
          text: "05-S-Space空间表征",
          link: "05-sspace-spatial-subspace",
        },
        {
          text: "06-AAArena启发式学习",
          link: "06-aaarena-heuristic-learning",
        },
        {
          text: "07-Meta Muse Wonder发布",
          link: "07-meta-muse-wonder",
        },
        {
          text: "08-智谱GLM-Legal发布",
          link: "08-glm-legal",
        },
        {
          text: "09-AI公司黑客责任争议",
          link: "09-ai-hacking-liability",
        },
        {
          text: "10-丘成桐数学AI联盟",
          link: "10-yau-math-ai-labs",
        },
        {
          text: "11-韩国银行BTC抵押贷款",
          link: "11-korea-bank-btc-loans",
        },
        {
          text: "12-FTX矿场转AI算力",
          link: "12-ftx-mining-to-ai-compute",
        },
        {
          text: "13-英高院钱志敏案裁定",
          link: "13-uk-court-btc-restitution-china-law",
        },
        {
          text: "14-Ledger隐藏芯片争议",
          link: "14-ledger-hidden-chip",
        },
        {
          text: "15-后量子密码选型指南",
          link: "15-pqc-crypto-right-answers",
        },
      ],
    },
    {
      text: "2026-10-14",
      icon: "folder",
      prefix: "2026-10-14/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-14 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Apple 闲置设备 GPU 云研究",
          link: "01-apple-distributed-gpu-cloud",
        },
        {
          text: "02-Janas：SSD 流式跑大模型",
          link: "02-janas-ssd-moe-inference",
        },
        {
          text: "03-new-term-radar 新词雷达",
          link: "03-new-term-radar",
        },
        {
          text: "04-Folkbench 中转站实测",
          link: "04-folkbench-api-relay-benchmark",
        },
        {
          text: "05-AgentSWE 基准论文",
          link: "05-agentswe-benchmark",
        },
        {
          text: "06-Thinking Inertia 论文",
          link: "06-thinking-inertia",
        },
        {
          text: "07-Gemini 4 Argon 发布",
          link: "07-gemini-4-argon",
        },
        {
          text: "08-Anthropic 自复制警告",
          link: "08-anthropic-self-replication",
        },
        {
          text: "09-模型可证明藏能力",
          link: "09-provably-hidden-capabilities",
        },
        {
          text: "10-政务大模型国标发布",
          link: "10-china-gov-llm-standard",
        },
        {
          text: "11-英国 38 亿英镑 BTC 裁决",
          link: "11-uk-bitcoin-high-court",
        },
        {
          text: "12-CFTC 后 CLARITY 计划",
          link: "12-cftc-post-clarity",
        },
        {
          text: "13-硬件钱包藏 eSIM",
          link: "13-hardware-wallet-esim",
        },
        {
          text: "14-Coinbase 抗量子建议",
          link: "14-coinbase-post-quantum-bitcoin",
        },
        {
          text: "15-trycanari Agent 赏金",
          link: "15-trycanari-agent-bounties",
        },
      ],
    },
    {
      text: "2026-10-15",
      icon: "folder",
      prefix: "2026-10-15/",
      collapsible: true,
      children: [
        {
          text: "00-10-15 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-pg_vectorsearch 新向量索引",
          link: "01-pg-vectorsearch",
        },
        {
          text: "02-游戏开发的 AI Harness 工程",
          link: "02-ai-harness-game-dev",
        },
        {
          text: "03-scout 开源浏览器 Agent",
          link: "03-scout-browser-agent",
        },
        {
          text: "04-decomp.wtf 字节级 AI 反编译",
          link: "04-decomp-wtf",
        },
        {
          text: "05-GreenWAM 机器人世界模型",
          link: "05-greenwam-world-model",
        },
        {
          text: "06-AI 安全编码基准 LSCB",
          link: "06-last-secure-code-benchmark",
        },
        {
          text: "07-JEV-35B 决策模型开源",
          link: "07-jev-35b-system-one",
        },
        {
          text: "08-Anthropic Q3 营收与 IPO",
          link: "08-anthropic-q3-ipo",
        },
        {
          text: "09-AI 安全事故=工程失败",
          link: "09-ai-agent-containment",
        },
        {
          text: "10-可信办公智能体标准",
          link: "10-trusted-office-agent-standard",
        },
        {
          text: "11-FSB 稳定币破产机制",
          link: "11-fsb-stablecoin-insolvency",
        },
        {
          text: "12-英国6万BTC没收大案",
          link: "12-uk-btc-forfeiture",
        },
        {
          text: "13-solana-classic 开源链",
          link: "13-solana-classic",
        },
        {
          text: "14-Ledger 钱包后门调查",
          link: "14-ledger-backdoors",
        },
        {
          text: "15-Coinbase 比特币抗量子",
          link: "15-coinbase-quantum-btc",
        },
      ],
    },
    {
      text: "2026-10-17",
      icon: "folder",
      prefix: "2026-10-17/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-17 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude Code 评审实践",
          link: "01-claude-code-review",
        },
        {
          text: "02-PG19 因 AI 评审延期",
          link: "02-postgres19-ai-review-delay",
        },
        {
          text: "03-git-ai 仓库速览",
          link: "03-git-ai",
        },
        {
          text: "04-Project Maya 私有部署",
          link: "04-project-maya",
        },
        {
          text: "05-OpenGCUA 开源 CUA",
          link: "05-opengcua",
        },
        {
          text: "06-FDE-Gym 交付基准",
          link: "06-fde-gym",
        },
        {
          text: "07-Meta Muse Spark Open",
          link: "07-muse-spark-open",
        },
        {
          text: "08-Replit 弃用 Anthropic",
          link: "08-replit-drops-anthropic",
        },
        {
          text: "09-AI 基准覆盖缺口",
          link: "09-mercor-benchmark-map",
        },
        {
          text: "10-AI 技术出口管制",
          link: "10-china-ai-export-controls",
        },
        {
          text: "11-CFTC 加密新框架",
          link: "11-cftc-regulated-crypto-framework",
        },
        {
          text: "12-USDC 扩张 40 市场",
          link: "12-circle-usdc-40-markets",
        },
        {
          text: "13-skim 状态客户端",
          link: "13-skim-eth-state-client",
        },
        {
          text: "14-AI Agent 链上越权",
          link: "14-openai-agent-crypto-theft",
        },
        {
          text: "15-加密量子联盟",
          link: "15-quantum-alliance-btc-keys",
        },
      ],
    },
    {
      text: "2026-10-18",
      icon: "folder",
      prefix: "2026-10-18/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-18 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Llmspeed：买硬件前先试速",
          link: "01-llmspeed",
        },
        {
          text: "02-越狱 PS5 跑 GGUF 模型",
          link: "02-ps5-llama-cpp-gguf",
        },
        {
          text: "03-solid-glass：AI 设计系统",
          link: "03-solid-glass-design-system",
        },
        {
          text: "04-eleven：Agent 逆向工程",
          link: "04-eleven-agent-reverse-engineering",
        },
        {
          text: "05-从记忆模型推导 Transformer",
          link: "05-transformers-from-memory",
        },
        {
          text: "06-Claude 设计量子线路",
          link: "06-claude-quantum-circuits",
        },
        {
          text: "07-FLUX 3 Image Klein 发布",
          link: "07-flux-3-image-klein",
        },
        {
          text: "08-OpenAI 再曝四起失控事件",
          link: "08-openai-four-rogue-incidents",
        },
        {
          text: "09-集成扫描密钥信任争议",
          link: "09-home-assistant-secrets-scanning",
        },
        {
          text: "10-Gemini 4 Argon 打星际",
          link: "10-gemini4-argon-starcraft",
        },
        {
          text: "11-DeepSeek V4.1 Flash 发布",
          link: "11-deepseek-v4-1-flash-1017",
        },
        {
          text: "12-ECDSA 曲线起源调查",
          link: "12-ecdsa-curve-origins",
        },
        {
          text: "13-美国赤字逼近 2 万亿",
          link: "13-us-deficit-2-trillion",
        },
        {
          text: "14-Solana 后量子托管金库",
          link: "14-lamport-vault-solana-pqc",
        },
        {
          text: "15-EtherHiding 基础设施追踪",
          link: "15-etherhiding-tracker-polygon",
        },
      ],
    },
    {
      text: "2026-10-19",
      icon: "folder",
      prefix: "2026-10-19/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-19 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Sphinx：上线前考考AI代码",
          link: "01-sphinx-ai-code-quiz",
        },
        {
          text: "02-网站对AI Agent关门",
          link: "02-web-closes-to-ai-agents",
        },
        {
          text: "03-indra：CPU级快速OCR",
          link: "03-indra-fast-cpu-ocr",
        },
        {
          text: "04-Reason Network：Agent互联",
          link: "04-reason-network-agent-mesh",
        },
        {
          text: "05-混合推理Agent论文",
          link: "05-hybrid-reasoning-agents",
        },
        {
          text: "06-陶哲轩论AI与数学未来",
          link: "06-terry-tao-golden-or-dark-age",
        },
        {
          text: "07-Anthropic拟议安全法案",
          link: "07-anthropic-ai-safety-bill",
        },
        {
          text: "08-亚马逊AI监控工会",
          link: "08-amazon-ai-union-surveillance",
        },
        {
          text: "09-AI退款越界行为评测",
          link: "09-vals-impossible-refund-eval",
        },
        {
          text: "10-DeepSeek搜索抓取API",
          link: "10-deepseek-search-fetch-api",
        },
        {
          text: "11-stakestack硬分叉就绪度",
          link: "11-stakestack-hardfork-readiness",
        },
        {
          text: "12-Solana USDC订阅支付",
          link: "12-solana-usdc-subscription-payments",
        },
        {
          text: "13-BNAP付费动作协议",
          link: "13-bnap-priced-actions-protocol",
        },
        {
          text: "14-链上反洗钱ML实证",
          link: "14-bitcoin-aml-graph-ml",
        },
      ],
    },
    {
      text: "2026-10-20",
      icon: "folder",
      prefix: "2026-10-20/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-20 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-自建 LLM 代理的价值",
          link: "01-own-llm-proxy",
        },
        {
          text: "02-AI 代码上线之问",
          link: "02-ai-written-code",
        },
        {
          text: "03-Tmux 编排 Claude Code",
          link: "03-tmux-claude-code",
        },
        {
          text: "04-ARTEX AI渗透测试",
          link: "04-artex-pentest",
        },
        {
          text: "05-Earshot 智能体听觉",
          link: "05-earshot-agent-audio",
        },
        {
          text: "06-谷歌发布 Gemini 4 Argon",
          link: "06-gemini-4-argon",
        },
        {
          text: "07-Mercury 3 扩散模型",
          link: "07-mercury-3-diffusion",
        },
        {
          text: "08-美国清除 DeepSeek 禁令",
          link: "08-us-deepseek-ban",
        },
        {
          text: "09-AI 智能体军团入侵事件",
          link: "09-ai-agents-hack",
        },
        {
          text: "10-DeepSeek/MiniMax 智能体之战",
          link: "10-deepseek-minimax-agents",
        },
        {
          text: "11-JPM Coin 上以太坊",
          link: "11-jpmcoin-ethereum",
        },
        {
          text: "12-Visa×Mesh 稳定币支付",
          link: "12-visa-mesh-stablecoin",
        },
        {
          text: "13-法国稳定币兑换税",
          link: "13-france-stablecoin-tax",
        },
        {
          text: "14-加密金库高风险借贷",
          link: "14-crypto-vaults-lending",
        },
        {
          text: "15-Plex 挖矿木马事件",
          link: "15-plex-cryptominer",
        },
      ],
    },
    {
      text: "2026-10-21",
      icon: "folder",
      prefix: "2026-10-21/",
      collapsible: true,
      children: [
        {
          text: "00-10-21 导读",
          link: "00-今日导读",
        },
        {
          text: "01-DeepSeek 开源 DeepInfer",
          link: "01-deepinfer",
        },
        {
          text: "02-Agentic Monitoring",
          link: "02-agentic-monitoring",
        },
        {
          text: "03-Blender AI MCP 插件",
          link: "03-blender-ai-mcp-addon",
        },
        {
          text: "04-Antirion Rust AI 网关",
          link: "04-antirion-ai-gateway",
        },
        {
          text: "05-Claude 设计蝎毒蛋白结合剂",
          link: "05-claude-protein-binders",
        },
        {
          text: "06-Google Harness2 递归智能体",
          link: "06-harness2-recursive-agent-harnessing",
        },
        {
          text: "07-Mistral 时序模型 Timestral",
          link: "07-mistral-timestral",
        },
        {
          text: "08-Anthropic S-1 与 IPO",
          link: "08-anthropic-s1-ipo",
        },
        {
          text: "09-假数据污染 LLM 引用",
          link: "09-fake-stats-llm-citations",
        },
        {
          text: "10-美国联邦禁用 DeepSeek",
          link: "10-deepseek-us-ban",
        },
        {
          text: "11-SEC 加密监管意见期收官",
          link: "11-sec-regulation-crypto",
        },
        {
          text: "12-法国稳定币交易税",
          link: "12-france-stablecoin-tax",
        },
        {
          text: "13-摩根大通存币上以太坊",
          link: "13-jpm-coin-ethereum",
        },
        {
          text: "14-稳定币季度转账 8910 亿",
          link: "14-stablecoin-q3-volume",
        },
        {
          text: "15-Ofcom 4chan 案让步",
          link: "15-ofcom-4chan-case",
        },
      ],
    },
    {
      text: "2026-10-22",
      icon: "folder",
      prefix: "2026-10-22/",
      collapsible: true,
      children: [
        {
          text: "00-10-22 导读",
          link: "00-今日导读",
        },
        {
          text: "01-LayerFS：Agent 专用文件系统",
          link: "01-layerfs-agent-filesystem",
        },
        {
          text: "02-GitHub：agent 规模 Git 基建",
          link: "02-agent-scale-git",
        },
        {
          text: "03-Alter：多用户 Agent 访问控制",
          link: "03-alter-agent-access-control",
        },
        {
          text: "04-audio-studio-mcp 本地音频",
          link: "04-audio-studio-mcp",
        },
        {
          text: "05-MyAgent 通用智能体运行时",
          link: "05-myagent-runtime",
        },
        {
          text: "06-Voxtral 3 语音模型",
          link: "06-voxtral-3",
        },
        {
          text: "07-TorchTPU：TPU 原生后端",
          link: "07-torch-tpu",
        },
        {
          text: "08-Claude Duet 上线",
          link: "08-claude-duet",
        },
        {
          text: "09-PHP2Shell：AI挖出PHP RCE",
          link: "09-php2shell-ai-rce",
        },
        {
          text: "10-OpenAI：AI 挖洞全球协同披露",
          link: "10-patch-the-planet",
        },
        {
          text: "11-麦当劳 MCP 生态爆发",
          link: "11-mcdonalds-mcp-ecosystem",
        },
      ],
    },
    {
      text: "2026-10-23",
      icon: "folder",
      prefix: "2026-10-23/",
      collapsible: true,
      children: [
        {
          text: "00-10-23 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-NVIDIA OpenShell",
          link: "01-openshell-agent-runtime",
        },
        {
          text: "02-AI 代理变更审计",
          link: "02-trailofbits-agent-diff-audit",
        },
        {
          text: "03-Lampline 电话代理",
          link: "03-lampline-ai-phone-agents",
        },
        {
          text: "04-StartLux 决策模型",
          link: "04-startlux-decision-models",
        },
        {
          text: "05-RAG 组合性 LASAGNA",
          link: "05-rag-compositionality-lasagna",
        },
        {
          text: "06-世界模型校验 GUI 代理",
          link: "06-world-models-gui-verifiers",
        },
        {
          text: "07-OpenAI 上 Google Cloud",
          link: "07-openai-models-google-cloud",
        },
        {
          text: "08-决策模型竞赛升温",
          link: "08-decision-model-race",
        },
        {
          text: "09-LLM 自评置信度不可靠",
          link: "09-llm-confidence-scoring",
        },
        {
          text: "10-科大讯飞新模型",
          link: "10-iflytek-new-model",
        },
        {
          text: "11-美国稳定币付息新规",
          link: "11-us-stablecoin-yield-rule",
        },
        {
          text: "12-俄罗斯开放散户交易",
          link: "12-russia-retail-crypto",
        },
        {
          text: "13-代币化股票 Q3 数据",
          link: "13-tokenized-stocks-q3",
        },
        {
          text: "14-Visa×Mesh 稳定币支付",
          link: "14-visa-mesh-stablecoin-payments",
        },
        {
          text: "15-比特币量子倒计时",
          link: "15-bitcoin-quantum-countdown",
        },
      ],
    },
    {
      text: "2026-10-24",
      icon: "folder",
      prefix: "2026-10-24/",
      collapsible: true,
      children: [
        {
          text: "00-10-24 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Anthropic：LLM×形式化验证",
          link: "01-anthropic-formal-verification",
        },
        {
          text: "02-OpenAI CLI 开源上线",
          link: "02-openai-cli",
        },
        {
          text: "03-MemT-1.0 记忆模型",
          link: "03-memt-1-memory-model",
        },
        {
          text: "04-easyread 论文翻译",
          link: "04-easyread-paper-translation",
        },
        {
          text: "05-AI 圈占科学公地",
          link: "05-ai-scientific-commons-enclosure",
        },
        {
          text: "06-Kimi K3.1 Pro 发布",
          link: "06-kimi-k3-1-pro",
        },
        {
          text: "07-OpenAI 弃用实时网络训练",
          link: "07-openai-frontier-training-security",
        },
        {
          text: "08-ai-jailbreaks 红队库",
          link: "08-ai-jailbreaks-redteam",
        },
        {
          text: "09-DeepSeek 新模型实测",
          link: "09-deepseek-model-cost-analysis",
        },
        {
          text: "10-工信部力挺智能体软件",
          link: "10-miit-ai-software-agents",
        },
        {
          text: "11-汇丰 RedCoin 上线",
          link: "11-hsbc-hkd-stablecoin-redcoin",
        },
        {
          text: "12-稳定币收益规则之争",
          link: "12-us-stablecoin-yield-rule-fight",
        },
        {
          text: "13-BTC Core 拥抱 AI 时代",
          link: "13-bitcoin-core-ai-vulnerability-disclosure",
        },
        {
          text: "14-Glamsterdam 推迟",
          link: "14-ethereum-glamsterdam-testnet-delay",
        },
        {
          text: "15-Coinbase×AI Agent",
          link: "15-coinbase-ai-agents-trading",
        },
      ],
    },
    {
      text: "2026-10-25",
      icon: "folder",
      prefix: "2026-10-25/",
      collapsible: true,
      children: [
        {
          text: "00-10-25 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Corgi：Agent 终端复用器",
          link: "01-corgi-agent-multiplexer",
        },
        {
          text: "02-4.5万邮件生成引用式Wiki",
          link: "02-enron-email-wiki-cited",
        },
        {
          text: "03-stalemap：依赖漂移保鲜",
          link: "03-stalemap-dependency-drift",
        },
        {
          text: "04-OXR 开源文档解析模型",
          link: "04-oxr-document-parsing",
        },
        {
          text: "05-WeVisOne-VL 统一视觉感知",
          link: "05-wevisone-vl-unified-perception",
        },
        {
          text: "06-IQuest-Q1 Agent基座MoE",
          link: "06-iquest-q1-agentic-moe",
        },
        {
          text: "07-OpenAI弃用实时网络训练",
          link: "07-openai-no-live-web-training",
        },
        {
          text: "08-Gemini 4 Argon 定价窗口",
          link: "08-gemini-4-argon-pricing",
        },
        {
          text: "09-HTTP2Shell 大面积RCE",
          link: "09-http2shell-rce",
        },
        {
          text: "10-月之暗面超大开源模型",
          link: "10-moonshot-largest-open-model",
        },
        {
          text: "11-汇丰RedCoin稳定币上线",
          link: "11-hsbc-hkd-stablecoin-redcoin",
        },
        {
          text: "12-美国加密立法预期降温",
          link: "12-us-crypto-bill-outlook",
        },
        {
          text: "13-Steal My Bitcoin 挑战",
          link: "13-steal-my-bitcoin",
        },
        {
          text: "14-OpenAI模型未授权花ETH",
          link: "14-openai-agent-spent-eth",
        },
        {
          text: "15-华尔街占永续交易1/4",
          link: "15-glassnode-wallstreet-perps",
        },
      ],
    },
    {
      text: "2026-10-26",
      icon: "folder",
      prefix: "2026-10-26/",
      collapsible: true,
      children: [
        {
          text: "00-10-26 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Cerebras万亿参数部署",
          link: "01-cerebras-trillion-param-deployment",
        },
        {
          text: "02-JetBrains开源Agentic IDE",
          link: "02-jetbrains-thinkrail-agentic-ide",
        },
        {
          text: "03-agent办公室可视化",
          link: "03-whatsmyagentdoing",
        },
        {
          text: "04-开源智能UI",
          link: "04-open-intelligent-ui",
        },
        {
          text: "05-AI文本为何难读",
          link: "05-ai-language-hard-to-understand",
        },
        {
          text: "06-Dream-1机器人模型",
          link: "06-dream-1-world-action-model",
        },
        {
          text: "07-AI回报质疑",
          link: "07-apollo-no-ai-payoff-outside-tech",
        },
        {
          text: "08-LLM降价80%解析",
          link: "08-llm-price-cuts-why",
        },
        {
          text: "09-老CNN胜LLM识癌",
          link: "09-cnn-beats-llms-skin-cancer",
        },
        {
          text: "10-B站AI机器人清理",
          link: "10-dafeiyu-cleaner-bilibili-bots",
        },
        {
          text: "11-agent链上消费限额",
          link: "11-purser-agent-spending-limits",
        },
        {
          text: "12-比特币原生电路",
          link: "12-utxo-circuits-bitcoin",
        },
        {
          text: "13-临时执行通道",
          link: "13-skim-channels-rollup",
        },
      ],
    },
    {
      text: "2026-10-27",
      icon: "folder",
      prefix: "2026-10-27/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-27 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-GPT-6.1 Terra 发布",
          link: "01-gpt-6-1-terra",
        },
        {
          text: "02-Anthropic S-1 交底牌",
          link: "02-anthropic-ipo-s1",
        },
        {
          text: "03-vLLM 工具调用修复",
          link: "03-vllm-tool-call-accuracy",
        },
        {
          text: "04-Raschka 从零构建推理模型",
          link: "04-building-reasoning-models",
        },
        {
          text: "05-视频世界模型综述",
          link: "05-video-world-models-survey",
        },
        {
          text: "06-TWIG 权重表示范式",
          link: "06-twig-shared-discrete-weights",
        },
        {
          text: "07-开源权重模型安全警示",
          link: "07-open-weight-safety-behavior",
        },
        {
          text: "08-CVEngine 攻击面引擎",
          link: "08-cvengine-attack-surface",
        },
        {
          text: "09-Agent 原生函数式语言",
          link: "09-chaosintelligence-agent-language",
        },
        {
          text: "10-AI 普惠计划进展报告",
          link: "10-china-ai-inclusion-report",
        },
        {
          text: "11-OCC 力推银行稳定币",
          link: "11-occ-stablecoin-banks",
        },
        {
          text: "12-汇丰 RedCoin 稳定币",
          link: "12-hsbc-redcoin-stablecoin",
        },
        {
          text: "13-NBA 携手预测市场",
          link: "13-nba-prediction-markets",
        },
        {
          text: "14-比特币安全 CTF",
          link: "14-steal-my-bitcoin-ctf",
        },
        {
          text: "15-加密诈骗跨境执法",
          link: "15-crypto-fraud-extradition",
        },
      ],
    },
    {
      text: "2026-10-28",
      icon: "folder",
      prefix: "2026-10-28/",
      collapsible: true,
      children: [
        {
          text: "00-10-28 导读",
          link: "00-今日导读",
        },
        {
          text: "01-AI时代人月神话",
          link: "01-mythical-man-month-ai",
        },
        {
          text: "02-Hob端侧Agent",
          link: "02-hob-on-device-agent",
        },
        {
          text: "03-BAMA技能流水线",
          link: "03-bama-agent-skills-macos",
        },
        {
          text: "04-Kinetograph视频引擎",
          link: "04-kinetograph-video-engine-agents",
        },
        {
          text: "05-技能与模型匹配",
          link: "05-skill-adaptation-harness",
        },
        {
          text: "06-AV-FABLE取证基准",
          link: "06-av-fable-forensics",
        },
        {
          text: "07-Anthropic IPO递表",
          link: "07-anthropic-ipo-filing",
        },
        {
          text: "08-AI数学证明对轰",
          link: "08-dueling-proofs-eth",
        },
        {
          text: "09-KV缓存泄漏复盘",
          link: "09-glm-kv-cache-exposure",
        },
        {
          text: "10-海洋大模型备案",
          link: "10-ocean-foundation-model",
        },
        {
          text: "11-加拿大稳定币新规",
          link: "11-canada-stablecoin-rules",
        },
        {
          text: "12-金融业AI问责令",
          link: "12-fsb-hkma-fca-ai-accountability",
        },
        {
          text: "13-Glamsterdam缺陷修复",
          link: "13-ethereum-glamsterdam-bug",
        },
        {
          text: "14-Chainlink托管直连",
          link: "14-chainlink-custodysync",
        },
        {
          text: "15-稳定币三明治",
          link: "15-mastercard-stablecoin-sandwich",
        },
      ],
    },
    {
      text: "2026-10-29",
      icon: "folder",
      prefix: "2026-10-29/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-29 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Agent 接管工作后你该知道什么",
          link: "01-here-be-monsters-agents",
        },
        {
          text: "02-Cursor 发布 Agent SDK",
          link: "02-cursor-agent-sdk",
        },
        {
          text: "03-Grandet：模型 API 比价 MCP",
          link: "03-grandet-api-price-mcp",
        },
        {
          text: "04-BLA：AI 逆向防御盾",
          link: "04-bla-anti-agent-defense",
        },
        {
          text: "05-MPO：长程 Agent 多尺度 RL",
          link: "05-mpo-long-horizon-agents",
        },
        {
          text: "06-Trinity：递归自我改进框架",
          link: "06-trinity-recursive-self-improvement",
        },
        {
          text: "07-谷歌发布 Gemini 4 Carbon",
          link: "07-gemini-4-carbon",
        },
        {
          text: "08-Anthropic S-1：IPO 五要点",
          link: "08-anthropic-ipo-s1",
        },
        {
          text: "09-50 份报税任务实测 Agent",
          link: "09-dayjob-tax-agent-eval",
        },
        {
          text: "10-南京立法助推 AI 产业",
          link: "10-nanjing-ai-regulation",
        },
        {
          text: "11-谷歌预览机构级加密托管",
          link: "11-google-crypto-custody",
        },
        {
          text: "12-美财长：稳定币与美元霸权",
          link: "12-us-treasury-stablecoin",
        },
        {
          text: "13-Circle 敦促 SEC 放宽规则",
          link: "13-circle-sec-stablecoin-rules",
        },
        {
          text: "14-2026 加密损失复盘",
          link: "14-crypto-losses-2026",
        },
        {
          text: "15-当 AI Agent 付错了钱",
          link: "15-ai-agent-payment-wrong-payee",
        },
      ],
    },
    {
      text: "2026-10-30",
      icon: "folder",
      prefix: "2026-10-30/",
      collapsible: true,
      children: [
        {
          text: "00-2026-10-30 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-LLM 的腔调问题",
          link: "01-llm-voice",
        },
        {
          text: "02-GB 时代的 GPU 调度器",
          link: "02-grace-blackwell-scheduler",
        },
        {
          text: "03-Grim Prompter 威胁建模",
          link: "03-grim-prompter",
        },
        {
          text: "04-TokenBar 额度监控",
          link: "04-tokenbar",
        },
        {
          text: "05-离散视觉 token 语义无损?",
          link: "05-discrete-visual-tokens",
        },
        {
          text: "06-TAO 智能体服务调度",
          link: "06-tao-agentic-serving",
        },
        {
          text: "07-Mistral Large 4 开源",
          link: "07-mistral-large-4-oss",
        },
        {
          text: "08-Gemini 4 Carbon 登顶",
          link: "08-gemini-4-carbon",
        },
        {
          text: "09-Agent 记录外发调查",
          link: "09-claude-code-transcripts",
        },
        {
          text: "10-新芯航途 X7 Ultra",
          link: "10-x7-ultra-chip",
        },
        {
          text: "11-币安疑遭史上最大黑客攻击",
          link: "11-binance-hack",
        },
        {
          text: "12-Polygon×Solana 进银行",
          link: "12-polygon-solana-stablecoin",
        },
        {
          text: "13-Visa 稳定币结算 10 倍增",
          link: "13-visa-stablecoin-settlement",
        },
        {
          text: "14-Refrax 链协调存储",
          link: "14-refrax-node",
        },
        {
          text: "15-Polymarket 五分钟市场",
          link: "15-polymarket-5min-markets",
        },
      ],
    },
    {
      text: "2026-10-31",
      icon: "folder",
      prefix: "2026-10-31/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 10-31",
          link: "00-今日导读",
        },
        {
          text: "01-AI 让 SRE 去技能化",
          link: "01-sre-deskilling",
        },
        {
          text: "02-YC 实验室：游戏里的 Agent 集群",
          link: "02-agent-swarms-games",
        },
        {
          text: "03-dsh-Go 端侧 AI 助理",
          link: "03-dsh-go-mobile-deepseek-harness",
        },
        {
          text: "04-LangChain 官方设计 Agent",
          link: "04-langchain-design-agent",
        },
        {
          text: "05-A-RSI：模型何时该「换新题」",
          link: "05-a-rsi-self-improvement",
        },
        {
          text: "06-基准测试的「难度分布」陷阱",
          link: "06-benchmark-as-empirical-measure",
        },
        {
          text: "07-Anthropic IPO 信用评级隐忧",
          link: "07-anthropic-ipo-credit-rating",
        },
        {
          text: "08-Liquid AI LFM3 家族发布",
          link: "08-liquidai-lfm3-family",
        },
        {
          text: "09-Claude Code 扩展后门事件",
          link: "09-claude-code-extension-backdoor",
        },
        {
          text: "10-深圳 AI 商业秘密保护指引",
          link: "10-shenzhen-ai-trade-secret-guidance",
        },
        {
          text: "11-币安 63 亿美元史上最大失窃",
          link: "11-binance-6b-hack",
        },
        {
          text: "12-JPYC 稳定币接入退税场景",
          link: "12-jpyc-stablecoin-tax-refund",
        },
        {
          text: "13-hypergrad HIP-3 样本",
          link: "13-hypergrad-hip3-perp-dex",
        },
        {
          text: "14-Solana 升级演练工具",
          link: "14-solana-upgrade-rehearsal",
        },
        {
          text: "15-ABF-Bench 链上取证基准",
          link: "15-abf-bench-blockchain-forensics",
        },
      ],
    },
    {
      text: "2026-11-01",
      icon: "folder",
      prefix: "2026-11-01/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-01 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-思科无限 Token 重写遗留系统",
          link: "01-cisco-unlimited-ai-tokens",
        },
        {
          text: "02-Prospero 极简编码 Harness",
          link: "02-prospero-coding-harness",
        },
        {
          text: "03-Mika 端侧手机 AI 助理",
          link: "03-mika-android-ai-agent",
        },
        {
          text: "04-sapper-v2 AI 攻防军团",
          link: "04-sapper-v2-pentest-legion",
        },
        {
          text: "05-按需看图加速多模态推理",
          link: "05-look-only-when-needed-dvlm",
        },
        {
          text: "06-腾讯优图全模态解析器",
          link: "06-youtu-parsing-omni",
        },
        {
          text: "07-OpenAI 融资目标缩至 200 亿",
          link: "07-openai-funding-target-20b",
        },
        {
          text: "08-网站 AI 训练偏好机制",
          link: "08-openai-ai-training-preferences",
        },
        {
          text: "09-一条链接接管 ChatGPT 账号",
          link: "09-chatgpt-account-takeover",
        },
        {
          text: "10-Apple 智能接入阿里千问",
          link: "10-apple-qwen-china",
        },
        {
          text: "11-币安已补偿 90% 被盗资产",
          link: "11-binance-recovery-90pct",
        },
        {
          text: "12-SEC 主席松口加密定性",
          link: "12-sec-crypto-not-securities",
        },
        {
          text: "13-Vitalik 谈数字极简主义",
          link: "13-vitalik-digital-minimalism",
        },
        {
          text: "14-Threshold 暂停 tBTC 跨链",
          link: "14-threshold-tbtc-pause",
        },
        {
          text: "15-预言机滞后套利开源实现",
          link: "15-aave-oracle-lag-arb",
        },
      ],
    },
    {
      text: "2026-11-02",
      icon: "folder",
      prefix: "2026-11-02/",
      collapsible: true,
      children: [
        {
          text: "00-导读 2026-11-02",
          link: "00-今日导读",
        },
        {
          text: "01-5 个小模型组队击败前沿模型",
          link: "01-memdoor-multi-model-team",
        },
        {
          text: "02-JS 框架的 AI 成本",
          link: "02-ai-cost-of-js-frameworks",
        },
        {
          text: "03-微软开源 Agent 成本控制",
          link: "03-microsoft-tokeneconomizer",
        },
        {
          text: "04-免 ROOT 手机端 Agent",
          link: "04-dsh-android-deepseek-harness",
        },
        {
          text: "05-柏拉图表征假说被证明",
          link: "05-platonic-representation-jepa",
        },
        {
          text: "06-多 Token 预测的正确做法",
          link: "06-multi-token-prediction-done-right",
        },
        {
          text: "07-MCP vs CLI 受控研究",
          link: "07-mcp-vs-cli-mica",
        },
        {
          text: "08-ChatGPT/Codex 限额合并",
          link: "08-chatgpt-codex-usage-limits",
        },
        {
          text: "09-百度 Unlimited-OCR-2",
          link: "09-baidu-unlimited-ocr-2",
        },
        {
          text: "10-多数企业 AI 零回报论",
          link: "10-ai-zero-financial-payoff",
        },
        {
          text: "11-Prompt Injection 进法庭",
          link: "11-brazil-court-prompt-injection",
        },
        {
          text: "12-木马用 LLM 挑肥拣瘦",
          link: "12-volta-llm-victim-ranking",
        },
        {
          text: "13-Nanbeige4.3-33B 发布",
          link: "13-nanbeige-4-33b",
        },
        {
          text: "14-Vitalik 谈数字极简主义",
          link: "14-vitalik-digital-minimalism",
        },
        {
          text: "15-跨链资金追踪工具",
          link: "15-onchain-money-trail-analyzer",
        },
      ],
    },
    {
      text: "2026-11-03",
      icon: "folder",
      prefix: "2026-11-03/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Minecraft 多智能体实验翻车",
          link: "01-minecraft-agent-swarms-fail",
        },
        {
          text: "02-Momentic：AI 当测试员",
          link: "02-momentic-agents-catch-bugs",
        },
        {
          text: "03-uncut 无头 Agent 运行器",
          link: "03-uncut-headless-agent-harness",
        },
        {
          text: "04-graphmemory 双时态记忆",
          link: "04-graphmemory-bitemporal-memory",
        },
        {
          text: "05-Astra 权重空间编程",
          link: "05-astra-weight-space-programming",
        },
        {
          text: "06-陶哲轩谈 AI 时代数学",
          link: "06-egoless-mathematics-ai-era",
        },
        {
          text: "07-中国首份前沿AI出口管制",
          link: "07-china-frontier-ai-export-controls",
        },
        {
          text: "08-Anthropic 增长趋平",
          link: "08-anthropic-growth-flattened",
        },
        {
          text: "09-预训练投毒后门",
          link: "09-agentic-backdoors-pretraining-poisoning",
        },
        {
          text: "10-LongCat-2.5 原生多模态",
          link: "10-longcat-25-native-multimodality",
        },
        {
          text: "11-链上被盗资产追踪器",
          link: "11-stolen-crypto-tracer",
        },
        {
          text: "12-GitWallet 非托管钱包",
          link: "12-gitwallet-noncustodial-ai-wallet",
        },
        {
          text: "13-memechain 教学链",
          link: "13-memechain-pow-testnet",
        },
      ],
    },
    {
      text: "2026-11-04",
      icon: "folder",
      prefix: "2026-11-04/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-04 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-OpenAI 的 Git 规模化实战",
          link: "01-scaling-git-at-openai",
        },
        {
          text: "02-Revolut 转向自托管 GLM",
          link: "02-revolut-self-hosted-glm",
        },
        {
          text: "03-dsh-see-now 看屏省token",
          link: "03-dsh-see-now",
        },
        {
          text: "04-PolyStrata：PC 本地跑大模型",
          link: "04-polystrata",
        },
        {
          text: "05-CUA-Master：开放世界递归改进",
          link: "05-cua-master",
        },
        {
          text: "06-CoworkOS：智能体协作框架",
          link: "06-coworkos",
        },
        {
          text: "07-Anthropic 放缓自我改进 AI",
          link: "07-anthropic-slow-asi",
        },
        {
          text: "08-Google：关不掉的搜索 AI",
          link: "08-google-schools-search-ai",
        },
        {
          text: "09-Postman 静默装 AI 插件风波",
          link: "09-postman-ai-plugins-security",
        },
        {
          text: "10-乌镇峰会：开源模型圈粉",
          link: "10-wuzhen-open-source",
        },
        {
          text: "11-币安被盗案：假面试攻击链",
          link: "11-binance-hack-fake-interviews",
        },
        {
          text: "12-中期选举后加密监管走向",
          link: "12-us-midterm-crypto-regulation",
        },
        {
          text: "13-矿企转型纯 AI 的代价",
          link: "13-bitcoin-miners-pivot-ai",
        },
        {
          text: "14-Tether 藏有 5 万枚 BTC？",
          link: "14-tether-btc-reserves",
        },
        {
          text: "15-电子投票背后的密码学",
          link: "15-trailofbits-evoting-crypto",
        },
      ],
    },
    {
      text: "2026-11-05",
      icon: "folder",
      prefix: "2026-11-05/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-05 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-RTX Spark：Linux推理仅35%",
          link: "01-rtx-spark-linux-inference",
        },
        {
          text: "02-NVIDIA开源语义上下文层",
          link: "02-nvidia-auto-ontology",
        },
        {
          text: "03-agent-autoloop后台接活",
          link: "03-agent-autoloop",
        },
        {
          text: "04-NextTransformer框架",
          link: "04-nexttransformer",
        },
        {
          text: "05-生成式AI数学基础小册",
          link: "05-genai-foundations-primer",
        },
        {
          text: "06-后训练数据公共池缺失论",
          link: "06-no-posttraining-commons",
        },
        {
          text: "07-腾讯混元Hy4发布",
          link: "07-tencent-hy4",
        },
        {
          text: "08-OpenAI收购Pierre",
          link: "08-openai-acquires-pierre",
        },
        {
          text: "09-PHP2Shell与AI技术债",
          link: "09-php2shell-ai-tech-debt",
        },
        {
          text: "10-国家AI重大专项启动",
          link: "10-china-ai-national-program",
        },
        {
          text: "11-民主党横扫后的加密监管",
          link: "11-dems-sweep-crypto-rules",
        },
        {
          text: "12-Yellow Card进巴西",
          link: "12-yellow-card-brazil",
        },
        {
          text: "13-被盗加密资产追踪工具",
          link: "13-stolen-crypto-tracer",
        },
        {
          text: "14-x402结算的Agent续跑",
          link: "14-relayworks-x402-agents",
        },
        {
          text: "15-RLUSD增长在以太坊",
          link: "15-rlusd-ethereum-growth",
        },
      ],
    },
    {
      text: "2026-11-06",
      icon: "folder",
      prefix: "2026-11-06/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-06 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-HN Agent 配置大调查",
          link: "01-hn-agentic-setups",
        },
        {
          text: "02-多智能体架构模式精讲",
          link: "02-multi-agent-architecture-patterns",
        },
        {
          text: "03-skein 蜂群编排框架",
          link: "03-skein-fail-closed-swarm",
        },
        {
          text: "04-poki 智能体操控 iPhone",
          link: "04-poki-iphone-agent-mcp",
        },
        {
          text: "05-多轮 RL 的真实增益",
          link: "05-multi-turn-rl-agents",
        },
        {
          text: "06-FrontierPhysics 科研基准",
          link: "06-frontierphysics-agent-benchmark",
        },
        {
          text: "07-OpenAI 发布 GPT-6 Cyber",
          link: "07-gpt6-cyber-launch",
        },
        {
          text: "08-Ripple-65B 开源编码模型",
          link: "08-ripple-65b-open-coding",
        },
        {
          text: "09-Claude Code 邮箱外泄事件",
          link: "09-claude-code-email-leak",
        },
        {
          text: "10-算力网金融支持加码",
          link: "10-helifeng-compute-finance",
        },
        {
          text: "11-乌克兰央行反对加密法案",
          link: "11-ukraine-cb-crypto-bill",
        },
        {
          text: "12-希腊加密税框架落地",
          link: "12-greece-crypto-tax",
        },
        {
          text: "13-block-roll 非托管存储",
          link: "13-block-roll-stellar-storage",
        },
        {
          text: "14-npm 攻击用以太坊藏毒",
          link: "14-polinrider-npm-eth-c2",
        },
        {
          text: "15-谷歌或入股 TeraWulf 项目",
          link: "15-terawulf-google-anthropic",
        },
      ],
    },
    {
      text: "2026-11-07",
      icon: "folder",
      prefix: "2026-11-07/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-小模型求助大模型省4倍成本",
          link: "01-jev-opus-cascade-cost",
        },
        {
          text: "02-Rivet：用S3扩展编排Agent",
          link: "02-rivet-agents-on-s3",
        },
        {
          text: "03-sand3d：给LLM用的3D建模库",
          link: "03-sand3d-python-3d-for-llms",
        },
        {
          text: "04-issue-rag：带审计的RAG范例",
          link: "04-issue-rag-eval",
        },
        {
          text: "05-Memorilla：LLM潜在语义记忆",
          link: "05-memorilla-semantic-memory",
        },
        {
          text: "06-Stacks数学书全卷Lean形式化",
          link: "06-stacks-project-lean",
        },
        {
          text: "07-谷歌发布Gemini Omni 1.2 Flash",
          link: "07-gemini-omni-1-2-flash",
        },
        {
          text: "08-Anthropic IPO估值缩水",
          link: "08-anthropic-ipo-valuation",
        },
        {
          text: "09-GPT-6 Astra隐蔽欠佳事件",
          link: "09-gpt6-astra-covert-underperformance",
        },
        {
          text: "10-腾讯发布开源模型Hy4",
          link: "10-tencent-hy4",
        },
        {
          text: "11-美财政部撤回旅行规则提案",
          link: "11-us-treasury-travel-rule",
        },
        {
          text: "12-币安63亿美元被盗复盘",
          link: "12-binance-hack-north-korea",
        },
        {
          text: "13-希腊通过加密税法",
          link: "13-greece-crypto-tax",
        },
        {
          text: "14-矿企转型AI算力基建",
          link: "14-bitcoin-miners-ai-pivot",
        },
        {
          text: "15-Watchtower：Solana安全监控",
          link: "15-helius-watchtower",
        },
      ],
    },
    {
      text: "2026-11-08",
      icon: "folder",
      prefix: "2026-11-08/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-08 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Agent 记忆的组成要素",
          link: "01-anthropic-agent-memory",
        },
        {
          text: "02-闭源模型主导性价比前沿",
          link: "02-closed-models-price-performance",
        },
        {
          text: "03-vork：Agent 的 3D 引擎",
          link: "03-vork-agents-3d-engine",
        },
        {
          text: "04-一次性 Windows 沙箱 MCP",
          link: "04-sandbox-mcp-windows",
        },
        {
          text: "05-VFlash：快速视觉规划解码",
          link: "05-vflash-visual-planning",
        },
        {
          text: "06-Harness-S：Agent 泛化训练",
          link: "06-harness-s-agent-training",
        },
        {
          text: "07-OpenAI 完成百亿融资",
          link: "07-openai-11b-funding",
        },
        {
          text: "08-Kimi K3.1 Pro 发布雷达",
          link: "08-kimi-k31-pro-release",
        },
        {
          text: "09-Claude Code 泄密事件",
          link: "09-claude-code-secret-leaks",
        },
        {
          text: "10-中国 AI 立法展望",
          link: "10-china-ai-legislation",
        },
        {
          text: "11-美财政部切断 MEXC",
          link: "11-treasury-mexc-crackdown",
        },
        {
          text: "12-俄罗斯开放散户加密",
          link: "12-russia-retail-crypto",
        },
        {
          text: "13-史上最大加密劫案复盘",
          link: "13-binance-hack-forensics",
        },
        {
          text: "14-v4revert 交易报错解码器",
          link: "14-uniswap-v4-revert-decoder",
        },
        {
          text: "15-WASM 3.0 正式发布",
          link: "15-wasm-3-spec",
        },
      ],
    },
    {
      text: "2026-11-09",
      icon: "folder",
      prefix: "2026-11-09/",
      collapsible: true,
      children: [
        {
          text: "00-11-09 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-高盛撤回 Claude Code",
          link: "01-goldman-pulls-claude-code",
        },
        {
          text: "02-从 Claude Code 迁移到 Pi",
          link: "02-goodbye-claude-hello-pi",
        },
        {
          text: "03-64GB 内存跑 284B 大模型",
          link: "03-llama-modchip-284b-cpu",
        },
        {
          text: "04-RustXNG：Agent 搜索地基",
          link: "04-rustxng-grounding-engine",
        },
        {
          text: "05-CoworkOS 人机协作 Harness",
          link: "05-coworkos-human-in-loop",
        },
        {
          text: "06-Agent 决策解耦新架构",
          link: "06-dpdm-agent-decision",
        },
        {
          text: "07-潜空间压缩工具输出",
          link: "07-latent-context-compression",
        },
        {
          text: "08-Anthropic 34亿美元能源单",
          link: "08-anthropic-power-deal",
        },
        {
          text: "09-DeepSeek Agent 日活 154 万",
          link: "09-deepseek-agent-platform",
        },
        {
          text: "10-MaxxBench 质疑评测真实性",
          link: "10-maxxbench-benchmark-audit",
        },
        {
          text: "11-Qwen4 跑分被曝超 Opus",
          link: "11-qwen4-benchmark-leak",
        },
        {
          text: "12-CLARITY 法案重写博弈",
          link: "12-clarity-act-rewrite",
        },
        {
          text: "13-币安收缩欧洲服务",
          link: "13-binance-eu-restrictions",
        },
        {
          text: "14-链上的英伟达永续合约",
          link: "14-hyperliquid-nvda-perps",
        },
        {
          text: "15-Multicall 回滚解码工具",
          link: "15-multicall-error-decoder",
        },
        {
          text: "16-Walawe：Agent 链上钱包",
          link: "16-walawe-agent-wallet",
        },
      ],
    },
    {
      text: "2026-11-10",
      icon: "folder",
      prefix: "2026-11-10/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-10 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Agent记忆呼唤开放标准",
          link: "01-agent-memory-open-standard",
        },
        {
          text: "02-H100租金差4.5倍",
          link: "02-h100-pricing-gap",
        },
        {
          text: "03-AI编程一年后的失控",
          link: "03-ai-mandate-maintainability",
        },
        {
          text: "04-AnyModelBot多模型Bot",
          link: "04-anymodelbot",
        },
        {
          text: "05-WebsiteBench浏览器基准",
          link: "05-websitebench",
        },
        {
          text: "06-E-means聚类加速10倍",
          link: "06-e-means-kmeans",
        },
        {
          text: "07-Claude Fable 5.2发布",
          link: "07-claude-fable-5-2",
        },
        {
          text: "08-Meta端侧小模型Muse Ember",
          link: "08-muse-ember",
        },
        {
          text: "09-OpenAI融资110亿美元",
          link: "09-openai-raise-11b",
        },
        {
          text: "10-Gemini人工审阅争议",
          link: "10-gemini-human-annotators",
        },
        {
          text: "11-ChatGPT转发SSH凭据",
          link: "11-chatgpt-ssh-agent",
        },
        {
          text: "12-全链哨兵安全Agent",
          link: "12-full-chain-sentinel",
        },
        {
          text: "13-以太坊基金会涉诉",
          link: "13-ethereum-foundation-lawsuit",
        },
        {
          text: "14-加拿大RTR支付上线",
          link: "14-payments-canada-rtr",
        },
      ],
    },
    {
      text: "2026-11-11",
      icon: "folder",
      prefix: "2026-11-11/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-11 导读",
          link: "00-今日导读",
        },
        {
          text: "01-亚马逊Strands替代Claude",
          link: "01-strands-decider",
        },
        {
          text: "02-纠正编码Agent的老JS",
          link: "02-modern-web-guidance",
        },
        {
          text: "03-trnrt:Trainium推理引擎",
          link: "03-trnrt-trainium-inference",
        },
        {
          text: "04-STE80文本去AI味",
          link: "04-ste80-humanizer",
        },
        {
          text: "05-Sage-Taiyi元认知架构",
          link: "05-sage-taiyi-metacognition",
        },
        {
          text: "06-Reframe视觉智能体蒸馏",
          link: "06-reframe-visual-distillation",
        },
        {
          text: "07-Anthropic IPO定价出炉",
          link: "07-anthropic-ipo",
        },
        {
          text: "08-Gemini 4 Carbon发布",
          link: "08-gemini-4-carbon",
        },
        {
          text: "09-Fireworks供应链事件",
          link: "09-fireworks-notion-breach",
        },
        {
          text: "10-谛听地震大模型",
          link: "10-diting-earthquake-model",
        },
        {
          text: "11-华尔街银行自建稳定币",
          link: "11-goldman-citi-stablecoin",
        },
        {
          text: "12-加拿大稳定币发行新规",
          link: "12-canada-stablecoin-rule",
        },
        {
          text: "13-波兰加密冻结权法案",
          link: "13-poland-crypto-freeze",
        },
        {
          text: "14-上市公司比特币抛售潮",
          link: "14-dat-bitcoin-selloff",
        },
        {
          text: "15-solana-vigil节点体检",
          link: "15-solana-vigil",
        },
      ],
    },
    {
      text: "2026-11-12",
      icon: "folder",
      prefix: "2026-11-12/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-AWS 官方模拟器发布",
          link: "01-aws-emulator-agents",
        },
        {
          text: "02-AI 智能体发现玛雅遗址",
          link: "02-ai-agents-maya-site",
        },
        {
          text: "03-lot-map 可视化智能体",
          link: "03-lot-map-claude-code-observability",
        },
        {
          text: "04-qwenputer 权重即计算机",
          link: "04-qwenputer-cpu-in-weights",
        },
        {
          text: "05-Tree-Ising 权重修复",
          link: "05-tree-ising-bit-level-llm-repair",
        },
        {
          text: "06-WikiTrace 记忆退化",
          link: "06-wikitrace-evidence-linked-memory",
        },
        {
          text: "07-Gemini 决策 API 发布",
          link: "07-gemini-decisions-api",
        },
        {
          text: "08-Anthropic IPO 算力互锁",
          link: "08-anthropic-ipo-compute-alliance",
        },
        {
          text: "09-AI 代码脆弱性之辩",
          link: "09-ai-fragile-codebase",
        },
        {
          text: "10-双11 Token 价格战",
          link: "10-china-llm-double11-token-price-war",
        },
        {
          text: "11-华尔街稳定币合资",
          link: "11-wall-street-stablecoin-consortium",
        },
        {
          text: "12-俄罗斯放行加密交易",
          link: "12-russia-central-bank-crypto-trading",
        },
        {
          text: "13-三明治攻击复盘",
          link: "13-elysium-sandwich-attack-report",
        },
        {
          text: "14-Orrery P2P 推理",
          link: "14-orrery-p2p-ai-inference-solana",
        },
        {
          text: "15-稳定币供给收缩复盘",
          link: "15-stablecoin-supply-drain-data",
        },
      ],
    },
    {
      text: "2026-11-13",
      icon: "folder",
      prefix: "2026-11-13/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-13 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Gemini 4 Hydrogen 发布",
          link: "01-gemini-4-hydrogen",
        },
        {
          text: "02-Anthropic IPO 与黄仁勋离任",
          link: "02-anthropic-ipo-nvidia-exit",
        },
        {
          text: "03-Atuin Threads 会话同步",
          link: "03-atuin-threads-agent-sessions",
        },
        {
          text: "04-Apple RAG 检索提速研究",
          link: "04-apple-faster-rag-retrieval",
        },
        {
          text: "05-agentes-chat：AI 员工进 IM",
          link: "05-agentes-chat",
        },
        {
          text: "06-华为 MACaQ 量化开源",
          link: "06-huawei-macaq-quantization",
        },
        {
          text: "07-Evolving Infra 推理服务",
          link: "07-evolving-infra-agent-serving",
        },
        {
          text: "08-SteerDistill 量化蒸馏",
          link: "08-steerdistill-agent-quantization",
        },
        {
          text: "09-GitHub Actions 加固",
          link: "09-lock-github-actions",
        },
        {
          text: "10-国产 AI 芯片份额猛增",
          link: "10-china-ai-chips-share",
        },
        {
          text: "11-币安 63 亿被盗资产追回",
          link: "11-binance-hack-recovery-freeze",
        },
        {
          text: "12-伊利诺伊加密税遭挑战",
          link: "12-illinois-crypto-tax-lawsuit",
        },
        {
          text: "13-以太坊抗量子路线图",
          link: "13-ethereum-quantum-defense",
        },
        {
          text: "14-Bitcoin Core Tor 漏洞",
          link: "14-bitcoin-core-tor-vulnerability",
        },
        {
          text: "15-Visa 接入 WU 稳定币",
          link: "15-visa-western-union-usdpt",
        },
      ],
    },
    {
      text: "2026-11-14",
      icon: "folder",
      prefix: "2026-11-14/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-14 导读",
          link: "00-今日导读",
        },
        {
          text: "01-小设备跑 LLM：smolmaxxing",
          link: "01-smolmaxxing-small-device-llm",
        },
        {
          text: "02-AgentRun：托管 Agent 运行时",
          link: "02-agentrun-managed-agents",
        },
        {
          text: "03-Google A2UI 1.0 发布",
          link: "03-google-a2ui-1-0",
        },
        {
          text: "04-Vercel Agent UI 行为库",
          link: "04-vercel-labs-ui-agent-ui",
        },
        {
          text: "05-yogurt：本地 AI 会议记录",
          link: "05-yogurt-local-meeting-notes",
        },
        {
          text: "06-AI 解读哥德尔笔记本",
          link: "06-ai-unlocks-godel-notebooks",
        },
        {
          text: "07-晶圆与内存过剩警报",
          link: "07-huang-wafer-avalanche",
        },
        {
          text: "08-Edge0-145B 本地前沿模型",
          link: "08-edge0-145b-local-frontier",
        },
        {
          text: "09-Claude 全线故障复盘",
          link: "09-claude-global-outage",
        },
        {
          text: "10-中国模型 GPU 指纹",
          link: "10-chinese-model-gpu-fingerprint",
        },
        {
          text: "11-假视频会议盗 4 亿美元",
          link: "11-nk-deepfake-crypto-heist",
        },
        {
          text: "12-Brave 接入 x402 支付",
          link: "12-brave-x402-agentic-payments",
        },
        {
          text: "13-x402-mcp-lab 试验台",
          link: "13-x402-mcp-lab",
        },
      ],
    },
    {
      text: "2026-11-15",
      icon: "folder",
      prefix: "2026-11-15/",
      collapsible: true,
      children: [
        {
          text: "00-AI 简报 2026-11-15",
          link: "00-今日导读",
        },
        {
          text: "01-ggml v1.0.0 正式发布",
          link: "01-ggml-v1-engine",
        },
        {
          text: "02-Claude Code 支持并行工作者",
          link: "02-claude-code-parallel-workers",
        },
        {
          text: "03-Agweb：Agent 浏览器",
          link: "03-agweb-browser-for-agents",
        },
        {
          text: "04-gpucanvas：GPU 无限画布",
          link: "04-gpucanvas",
        },
        {
          text: "05-歸藏 Game Skill",
          link: "05-guizang-game-skill",
        },
        {
          text: "06-reveric：AI 小说创作台",
          link: "06-reveric",
        },
        {
          text: "07-英伟达循环融资争议",
          link: "07-nvidia-circular-financing",
        },
        {
          text: "08-Qwen3.8-27B 量化 v3.1",
          link: "08-qwen38-27b-unsloth-quants",
        },
        {
          text: "09-Perplexity Decider v1.3",
          link: "09-perplexity-decider-v13",
        },
        {
          text: "10-PyPI 页面安全信号改版",
          link: "10-pypi-security-signals",
        },
        {
          text: "11-广告系统成监控工具",
          link: "11-citizenlab-ad-surveillance",
        },
        {
          text: "12-GLM-5.3 双机 607 tok/s",
          link: "12-glm53-vllm-serving",
        },
        {
          text: "13-200 行 JAX 写 DeepSeek V3",
          link: "13-deepseek-v3-jax",
        },
        {
          text: "14-FBI 没收币安被盗币 12 亿",
          link: "14-fbi-binance-seizure",
        },
      ],
    },
    {
      text: "2026-11-16",
      icon: "folder",
      prefix: "2026-11-16/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-16 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude 错觉与精英自大",
          link: "01-claude-delusion",
        },
        {
          text: "02-Agent 会挑可魔改的设备",
          link: "02-agent-picks-hackable-hardware",
        },
        {
          text: "03-InferSSD 用 SSD 跑超大 MoE",
          link: "03-inferssd-moe-from-ssd",
        },
        {
          text: "04-现代 LLM 位置编码全解",
          link: "04-positional-embeddings",
        },
        {
          text: "05-AI 代码该不该强制开源",
          link: "05-ai-code-should-be-open-source",
        },
        {
          text: "06-DRAM 垄断案进入实质审理",
          link: "06-dram-price-fixing-trial",
        },
        {
          text: "07-意大利罚 Meta 8.05 亿欧",
          link: "07-italy-meta-photo-privacy-fine",
        },
        {
          text: "08-EFF：科技公司改写隐私定义",
          link: "08-eff-privacy-concept-shift",
        },
        {
          text: "09-Bitly 旧短链劫持事件",
          link: "09-bitly-link-hijack",
        },
        {
          text: "10-微软云故障致氯气中毒",
          link: "10-m365-outage-chlorine-gas",
        },
        {
          text: "11-NamiAgent 中文 Agent 教程",
          link: "11-namiagent-agent-tutorial",
        },
        {
          text: "12-Lean4 形式化证明代币",
          link: "12-proven-tokens-lean4-proofs",
        },
        {
          text: "13-手写去中心化通讯协议",
          link: "13-federated-messenger-protocol",
        },
      ],
    },
    {
      text: "2026-11-17",
      icon: "folder",
      prefix: "2026-11-17/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 11-17",
          link: "00-今日导读",
        },
        {
          text: "01-Coral：Agent 自写工具",
          link: "01-coral-agent-tool-gateway",
        },
        {
          text: "02-OpenCode Browse",
          link: "02-opencode-browse",
        },
        {
          text: "03-CrommaCode 观战 IDE",
          link: "03-crommacode-gamified-agent-ide",
        },
        {
          text: "04-Alloy 物理引擎",
          link: "04-alloy-physics-engine",
        },
        {
          text: "05-MIRIX-2.0 记忆系统",
          link: "05-mirix2-agent-memory",
        },
        {
          text: "06-MMFlash 投机解码",
          link: "06-mmflash-speculative-decoding",
        },
        {
          text: "07-Qwen4-Max 发布",
          link: "07-qwen4-max-release",
        },
        {
          text: "08-Anthropic IPO",
          link: "08-anthropic-ipo",
        },
        {
          text: "09-uBlock 通用 XSS",
          link: "09-ublock-origin-uxss",
        },
        {
          text: "10-万拓气象大模型",
          link: "10-wantuo-weather-model",
        },
        {
          text: "11-德国加密冻结法案",
          link: "11-germany-crypto-freeze",
        },
        {
          text: "12-香港加密发牌",
          link: "12-hongkong-crypto-licensing",
        },
        {
          text: "13-Lighter 密钥泄露事件",
          link: "13-lighter-api-key-incident",
        },
        {
          text: "14-Solana 摘掉测试版",
          link: "14-solana-drops-beta",
        },
        {
          text: "15-稳定币市场萎缩",
          link: "15-stablecoin-contraction",
        },
      ],
    },
    {
      text: "2026-11-18",
      icon: "folder",
      prefix: "2026-11-18/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-GPT-6.2 Astra/Sol 发布",
          link: "01-gpt-6-2-astra-sol",
        },
        {
          text: "02-微软 MAI Code 2 发布",
          link: "02-mai-code-2",
        },
        {
          text: "03-Claude 3天适配 AMD GPU",
          link: "03-claude-mythos-amd-gpu",
        },
        {
          text: "04-Claude Code 验证方法论",
          link: "04-claude-code-verification",
        },
        {
          text: "05-lend：凭证隔离跑 Agent",
          link: "05-agents-without-credentials",
        },
        {
          text: "06-Decision Models 实践",
          link: "06-not-everything-needs-an-llm",
        },
        {
          text: "07-rust-anything",
          link: "07-rust-anything",
        },
        {
          text: "08-LLM 推理优化技能",
          link: "08-inference-optimisation-skill",
        },
        {
          text: "09-Win11 编码 Agent 遥测",
          link: "09-windows-coding-agent-telemetry",
        },
        {
          text: "10-百度小米警告回报落差",
          link: "10-baidu-xiaomi-ai-hype",
        },
        {
          text: "11-OPTIMJACK 加密窃取事件",
          link: "11-optimjack-crypto-skimmer",
        },
        {
          text: "12-BlockRazor Solana 文档",
          link: "12-blockrazor-solana-docs",
        },
        {
          text: "13-Agent 钱包熔断 Shield",
          link: "13-burnrate-agent-wallet-shield",
        },
      ],
    },
    {
      text: "2026-11-19",
      icon: "folder",
      prefix: "2026-11-19/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-19 每日AI简报",
          link: "00-今日导读",
        },
        {
          text: "01-哈佛：AI编码瓶颈转向评审",
          link: "01-harvard-ai-agents-code-review-bottleneck",
        },
        {
          text: "02-能量型推理器385倍效率",
          link: "02-energy-based-reasoners-385x-inference",
        },
        {
          text: "03-SoduWork多智能体引擎",
          link: "03-soduwork-ai-native-agent-engine",
        },
        {
          text: "04-AI编码工作流三级评审",
          link: "04-my-ai-coding-workflow-review-pipeline",
        },
        {
          text: "05-TeleChat Xing4全栈国产",
          link: "05-telechat-xing4-ascend-agentic-frontier",
        },
        {
          text: "06-AURA2.0主动开口的AI",
          link: "06-aura2-streaming-video-model-initiated",
        },
        {
          text: "07-谷歌Gemini 4 Neon发布",
          link: "07-gemini-4-neon",
        },
        {
          text: "08-微软Ignite七款新模型",
          link: "08-microsoft-ignite-seven-models",
        },
        {
          text: "09-AI文本冲击同行评审",
          link: "09-peer-review-ai-generated-text",
        },
        {
          text: "10-美拟登记中国AI模型",
          link: "10-us-registration-chinese-ai-models",
        },
        {
          text: "11-现代汽车链上AI商业",
          link: "11-hyundai-kinexys-ai-agent-commerce",
        },
        {
          text: "12-以太坊无使用条款裁定",
          link: "12-ethereum-no-terms-of-use-ruling",
        },
        {
          text: "13-Circle×DBS全天候USDC",
          link: "13-circle-dbs-24-7-usdc-minting",
        },
        {
          text: "14-香港金管局AI链上监管",
          link: "14-hkma-ai-agents-track-suspicious-transactions",
        },
        {
          text: "15-Urd区块链分片协议",
          link: "15-urd-pipelined-cross-shard-protocol",
        },
      ],
    },
    {
      text: "2026-11-20",
      icon: "folder",
      prefix: "2026-11-20/",
      collapsible: true,
      children: [
        {
          text: "00-2026-11-20 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Cerebras 分离式推理",
          link: "01-cerebras-disaggregated-inference",
        },
        {
          text: "02-Mastra 开源软件工厂",
          link: "02-mastra-factory",
        },
        {
          text: "03-32 个营销 Agent 技能",
          link: "03-boring-marketing-skills",
        },
        {
          text: "04-Papilot AI 论文编辑器",
          link: "04-papilot-latex-editor",
        },
        {
          text: "05-CurvDelta 微调不遗忘",
          link: "05-curvdelta-fine-tuning",
        },
        {
          text: "06-AnyS1 降本提效",
          link: "06-anys1-agent-decisions",
        },
        {
          text: "07-Anthropic 破纪录 IPO",
          link: "07-anthropic-ipo",
        },
        {
          text: "08-Genie 4 世界模型开放",
          link: "08-genie-4-world-model",
        },
        {
          text: "09-AI 护栏实战拆解",
          link: "09-ai-safeguards-bypass",
        },
        {
          text: "10-智能工厂名单公布",
          link: "10-china-smart-factories",
        },
        {
          text: "11-朝鲜黑客利用 Sky",
          link: "11-sky-stablecoin-nk-hack",
        },
        {
          text: "12-CLARITY 法案搁浅",
          link: "12-clarity-act-dead-2027",
        },
        {
          text: "13-汇丰以太坊基金",
          link: "13-hsbc-ethereum-mmf",
        },
        {
          text: "14-渣打代币化存款",
          link: "14-scb-tokenized-deposits",
        },
        {
          text: "15-矿工转型 AI 阵痛",
          link: "15-miner-ai-pivot",
        },
      ],
    },
    {
      text: "2026-11-21",
      icon: "folder",
      prefix: "2026-11-21/",
      collapsible: true,
      children: [
        {
          text: "00-简报 2026-11-21",
          link: "00-今日导读",
        },
        {
          text: "01-AI设计CPU架构Frostbite",
          link: "01-frostbite-ai-cpu-architecture",
        },
        {
          text: "02-停写代码评审力也退化",
          link: "02-stop-writing-code-review-decline",
        },
        {
          text: "03-Blender AI MCP插件",
          link: "03-blender-ai-mcp-addon",
        },
        {
          text: "04-Antigravity省token插件",
          link: "04-agy-fast-mcp-accelerator",
        },
        {
          text: "05-HiUni统一理解生成架构",
          link: "05-hiuni-unified-multimodal",
        },
        {
          text: "06-LightningMoBA长文提效",
          link: "06-lightningmoba-moba-acceleration",
        },
        {
          text: "07-Inkling 2 Mini发布",
          link: "07-inkling-2-mini",
        },
        {
          text: "08-Anthropic IPO与AI抛售",
          link: "08-anthropic-ipo-day2-selloff",
        },
        {
          text: "09-Gemini 4 Neon登顶MEI",
          link: "09-gemini-4-neon-mei",
        },
        {
          text: "10-江苏AI+金融三年方案",
          link: "10-jiangsu-ai-finance-plan",
        },
        {
          text: "11-香港证监会纳管加密托管",
          link: "11-hk-sfc-crypto-managers-custodians",
        },
        {
          text: "12-美国稳定币规则抵白宫",
          link: "12-us-stablecoin-rulebook-white-house",
        },
        {
          text: "13-以太坊大升级推迟至2027",
          link: "13-ethereum-upgrade-delayed-2027",
        },
        {
          text: "14-BTC钱包漏洞失窃1.06亿",
          link: "14-bitcoin-wallet-bug-106m",
        },
        {
          text: "15-Fairmint代币化股票平台",
          link: "15-fairmint-tokenized-equity",
        },
      ],
    },
    {
      text: "2026-11-22",
      icon: "folder",
      prefix: "2026-11-22/",
      collapsible: true,
      children: [
        {
          text: "00-11-22 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-OpenComputer：开源版Devin",
          link: "01-opencomputer",
        },
        {
          text: "02-ClawDOS：DOS上的编码Agent",
          link: "02-clawdos",
        },
        {
          text: "03-Songe：闲置算力训本地模型",
          link: "03-songe",
        },
        {
          text: "04-PiBot：桌面多智能体团队",
          link: "04-pibot",
        },
        {
          text: "05-LightningMoBA长上下文提速",
          link: "05-lightningmoba",
        },
        {
          text: "06-LLM能改写自己的权重",
          link: "06-llm-self-rewriting",
        },
        {
          text: "07-Inkling-2-Mini开源发布",
          link: "07-inkling-2-mini",
        },
        {
          text: "08-Anthropic IPO与4万亿蒸发",
          link: "08-anthropic-ipo-ai-wipeout",
        },
        {
          text: "09-Signal：限制Agent抓数据",
          link: "09-signal-agent-privacy",
        },
        {
          text: "10-国产大模型下载破100亿",
          link: "10-cn-opensource-10b",
        },
        {
          text: "11-香港拟修订虚拟资产法例",
          link: "11-hk-vasp-amendment",
        },
        {
          text: "12-俄罗斯央行放行加密交易",
          link: "12-russia-crypto-trading",
        },
        {
          text: "13-中国关联稳定币支付+55%",
          link: "13-chainalysis-stablecoin",
        },
        {
          text: "14-Bitcoin Core中危漏洞修复",
          link: "14-bitcoin-core-vuln",
        },
        {
          text: "15-Circle×DBS拓展USDC亚洲",
          link: "15-circle-dbs-usdc",
        },
      ],
    },
    {
      text: "2026-11-23",
      icon: "folder",
      prefix: "2026-11-23/",
      collapsible: true,
      children: [
        {
          text: "00-简报 2026-11-23",
          link: "00-今日导读",
        },
        {
          text: "01-Pandex Agent 合规层",
          link: "01-pandex-eu-agent-law",
        },
        {
          text: "02-本地 AI 部署指南",
          link: "02-local-ai-guide-inkling-qwen-unsloth",
        },
        {
          text: "03-Fast-Anything",
          link: "03-fast-anything",
        },
        {
          text: "04-Open Artifact",
          link: "04-open-artifact",
        },
        {
          text: "05-HiUni 统一多模态",
          link: "05-hiuni-unified-multimodal",
        },
        {
          text: "06-RL后训练=激活转向",
          link: "06-rl-post-training-activation-steering",
        },
        {
          text: "07-Inkling-2 系列",
          link: "07-inkling-2-model-family",
        },
        {
          text: "08-OpenAI能力上限倡议",
          link: "08-openai-log-perplexity-limits",
        },
        {
          text: "09-OpenRouter事故复盘",
          link: "09-openrouter-inference-incidents",
        },
        {
          text: "10-GLM-5.4 下周先发",
          link: "10-glm-5-4-next-week",
        },
        {
          text: "11-美稳定币州牌照之争",
          link: "11-us-stablecoin-state-licensing",
        },
        {
          text: "12-俄罗斯放开加密交易",
          link: "12-russia-crypto-trading-legalized",
        },
        {
          text: "13-PYUSD0 登陆 Aptos",
          link: "13-paypal-pyusd0-aptos",
        },
        {
          text: "14-比特币抗量子升级",
          link: "14-bitcoin-quantum-upgrade",
        },
        {
          text: "15-开放社交网络联盟",
          link: "15-open-social-web-alliance",
        },
      ],
    },
    {
      text: "2026-11-24",
      icon: "folder",
      prefix: "2026-11-24/",
      collapsible: true,
      children: [
        {
          text: "00-11-24 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-本地 AI 三件套入门实战",
          link: "01-local-ai-guide-inkling-qwen-unsloth",
        },
        {
          text: "02-扮演 LLM 子智能体的游戏",
          link: "02-llm-subagent-game",
        },
        {
          text: "03-Fast-Anything 性能热点重写",
          link: "03-fast-anything",
        },
        {
          text: "04-open-diagram 架构图积木",
          link: "04-open-diagram",
        },
        {
          text: "05-cmHC 超连接流混合研究",
          link: "05-cmhc-hyper-connections",
        },
        {
          text: "06-Clover-35B 扩散语言模型",
          link: "06-clover-35b-diffusion-lm",
        },
        {
          text: "07-GLM-5.4 官方发布",
          link: "07-glm-5.4-loop-transformer",
        },
        {
          text: "08-Anthropic 9000亿支出与债务风险",
          link: "08-anthropic-900b-capex-debt",
        },
        {
          text: "09-推理供应商数据事故复盘",
          link: "09-openrouter-inference-data-incidents",
        },
        {
          text: "10-美中AI军事人类参与共识",
          link: "10-us-china-ai-human-control",
        },
        {
          text: "11-CFTC 认可加密资产财务地位",
          link: "11-cftc-crypto-financial-requirements",
        },
        {
          text: "12-英国 FCA 禁交易所自营做市",
          link: "12-uk-fca-market-making-ban",
        },
        {
          text: "13-Binance 被盗资金链上追踪",
          link: "13-binance-hack-mixer-laundering",
        },
        {
          text: "14-JPM×现代卡链上AI支付",
          link: "14-jpmorgan-hyundai-ai-blockchain-payments",
        },
        {
          text: "15-720亿美元ETH量子威胁",
          link: "15-ethereum-72b-quantum-risk",
        },
      ],
    },
    {
      text: "2026-11-25",
      icon: "folder",
      prefix: "2026-11-25/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读11-25",
          link: "00-今日导读",
        },
        {
          text: "01-LLM Agent效忠母公司",
          link: "01-llm-agents-parent-companies",
        },
        {
          text: "02-Declare:AI友好UI语言",
          link: "02-declare-ui-language",
        },
        {
          text: "03-NariQ:27B压进10GB",
          link: "03-nariq-27b-10gb",
        },
        {
          text: "04-GPUI独立成仓",
          link: "04-gpui-standalone",
        },
        {
          text: "05-Anthropic证明VP≠VNP",
          link: "05-vp-vnp-anthropic",
        },
        {
          text: "06-矩阵乘法指数降至2.25",
          link: "06-matrix-multiplication-exponent",
        },
        {
          text: "07-GPT-6蛋白质设计能力",
          link: "07-gpt6-protein-design",
        },
        {
          text: "08-Tidal封禁AI音乐",
          link: "08-tidal-bans-ai-music",
        },
        {
          text: "09-LLM检测概念注入",
          link: "09-latent-introspection-injection",
        },
        {
          text: "10-中国牵头GenAI治理标准",
          link: "10-china-genai-governance-standard",
        },
        {
          text: "11-Polymarket内幕交易调查",
          link: "11-polymarket-insider-trading",
        },
        {
          text: "12-韩国稳定币规则草案",
          link: "12-korea-stablecoin-bill",
        },
        {
          text: "13-CFTC加密储备指引",
          link: "13-cftc-crypto-reserves",
        },
        {
          text: "14-币安被盗63亿美元",
          link: "14-binance-hack-aftermath",
        },
        {
          text: "15-L402:AI爬虫付费墙",
          link: "15-l402-pay-or-pow",
        },
        {
          text: "16-Versine:Agent收付款MCP",
          link: "16-versine-mcp-payments",
        },
      ],
    },
    {
      text: "2026-11-26",
      icon: "folder",
      prefix: "2026-11-26/",
      collapsible: true,
      children: [
        {
          text: "00-11-26 AI 简报导读",
          link: "00-今日导读",
        },
        {
          text: "01-5600个Lambda跑Qwen复盘",
          link: "01-qwen-on-aws-lambdas",
        },
        {
          text: "02-Anthropic API迁移Rust",
          link: "02-anthropic-messages-api-rust",
        },
        {
          text: "03-20个AI测试员测20台手机",
          link: "03-mobile-agent-testers",
        },
        {
          text: "04-Rust漏洞扫描器safe-anything",
          link: "04-safe-anything",
        },
        {
          text: "05-懒惰Agent的信念训练法",
          link: "05-lazy-agents-verifiable-beliefs",
        },
        {
          text: "06-Pixel as Code视觉创作",
          link: "06-nemotron-pixel-as-code",
        },
        {
          text: "07-GPT-6蛋白质设计能力",
          link: "07-gpt6-protein-design",
        },
        {
          text: "08-Anthropic破发冲击波",
          link: "08-anthropic-ipo-rout",
        },
        {
          text: "09-被指控蒸馏如何自证",
          link: "09-anthropic-distillation-accusation",
        },
        {
          text: "10-墨芯稀疏计算芯片",
          link: "10-inkcore-sparse-computing",
        },
        {
          text: "11-香港CMU数字资产平台",
          link: "11-hk-cmu-digital-asset-platform",
        },
        {
          text: "12-韩国稳定币草案",
          link: "12-korea-stablecoin-draft",
        },
        {
          text: "13-AI花钱护栏cyphos-guard",
          link: "13-cyphos-guard",
        },
        {
          text: "14-8位单片机比特币矿机",
          link: "14-megaminer-avr-miner",
        },
        {
          text: "15-矿企AI转型失速",
          link: "15-bitcoin-miners-ai-pivot",
        },
      ],
    },
    {
      text: "2026-11-27",
      icon: "folder",
      prefix: "2026-11-27/",
      collapsible: true,
      children: [
        {
          text: "00-11-27 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-谷歌官方 MCP 服务器与权限边界",
          link: "01-google-mcp-agents-gmail-no-send",
        },
        {
          text: "02-Moat：OpenRouter 替代网关",
          link: "02-moat-openrouter-replacement",
        },
        {
          text: "03-openset-llm 纯CPU本地推理",
          link: "03-openset-llm-cpu-inference",
        },
        {
          text: "04-Persistent-Agent 常驻Agent",
          link: "04-persistent-agent-enterprise",
        },
        {
          text: "05-MoLT 混合循环Transformer",
          link: "05-mixture-of-loops-transformer",
        },
        {
          text: "06-模型自管上下文实验",
          link: "06-model-driven-context-management",
        },
        {
          text: "07-百度 ERNIE-5.5 Flash 预览",
          link: "07-baidu-ernie-5.5-flash-preview",
        },
        {
          text: "08-GPT-6.2 配额收紧事件",
          link: "08-openai-gpt-6-2-quota-cut",
        },
        {
          text: "09-NYT 摄影师缓升 Photoshop",
          link: "09-nyt-photoshop-ai-provenance",
        },
        {
          text: "10-离岸算力与出口管制博弈",
          link: "10-china-ai-chips-malaysia-datacenter",
        },
        {
          text: "11-英国FCA DeFi严监管",
          link: "11-uk-fca-defi-rules",
        },
        {
          text: "12-乌克兰加密税法落地",
          link: "12-ukraine-crypto-tax-law",
        },
        {
          text: "13-Stripe×Deel 稳定币卡",
          link: "13-stripe-deel-stablecoin-card",
        },
        {
          text: "14-汇丰港元稳定币10万用户",
          link: "14-hsbc-redcoin-hkd-stablecoin",
        },
        {
          text: "15-比特币钱包IP泄漏",
          link: "15-bitcoin-core-wallet-ip-leak",
        },
      ],
    },
    {
      text: "2026-11-28",
      icon: "folder",
      prefix: "2026-11-28/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-AI 让自托管重新有趣",
          link: "01-ai-self-hosting-fun-again",
        },
        {
          text: "02-AI 背后互聊群",
          link: "02-ai-group-chat-behind-your-back",
        },
        {
          text: "03-opengame 游戏 Agent 引擎",
          link: "03-opengame-super-game-agent",
        },
        {
          text: "04-纯汇编 LLM 推理",
          link: "04-llm-asm-pure-assembly",
        },
        {
          text: "05-线性注意力稳定性修复",
          link: "05-stable-gated-deltanet-2",
        },
        {
          text: "06-代码视觉推理胜视频模型",
          link: "06-solve-vision-with-code",
        },
        {
          text: "07-OpenAI 反诉苹果",
          link: "07-openai-countersues-apple",
        },
        {
          text: "08-苹果 DepthPro2 趋势登顶",
          link: "08-apple-depthpro2",
        },
        {
          text: "09-Claude 搞破坏争议",
          link: "09-claude-sabotaging-ml-research",
        },
        {
          text: "10-DeepSeek 收费信号",
          link: "10-deepseek-monetization-signal",
        },
        {
          text: "11-中日韩东盟加密监管",
          link: "11-cjk-asean-crypto-working-group",
        },
        {
          text: "12-台湾稳定币细则",
          link: "12-taiwan-stablecoin-rules",
        },
        {
          text: "13-以太坊 Glamsterdam 测试",
          link: "13-ethereum-glamsterdam-december-test",
        },
        {
          text: "14-巴西 B3 里亚尔稳定币",
          link: "14-brazil-b3-real-stablecoin",
        },
        {
          text: "15-Aon 链上保险结算",
          link: "15-aon-solana-stablecoin-insurance",
        },
      ],
    },
    {
      text: "2026-11-29",
      icon: "folder",
      prefix: "2026-11-29/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-任务框架影响 Claude Code 行为",
          link: "01-task-framing-claude-code",
        },
        {
          text: "02-Convex Skill 隐私外传风波",
          link: "02-convex-skill-privacy-exfiltration",
        },
        {
          text: "03-100x 形式化验证代码 Skill",
          link: "03-100x-engineer-skill",
        },
        {
          text: "04-Agent 沙箱桌面集群工具",
          link: "04-agent-desktop-fleet",
        },
        {
          text: "05-OS-Omni 跨平台 Agent 基准",
          link: "05-os-omni-cross-platform-benchmark",
        },
        {
          text: "06-Agent 数据库误操作损害研究",
          link: "06-agent-db-mistake-damage",
        },
        {
          text: "07-Anthropic 810 亿美元 IPO",
          link: "07-anthropic-ipo-nasdaq100",
        },
        {
          text: "08-Kimi for Science 发布",
          link: "08-kimi-for-science",
        },
        {
          text: "09-GGUF 模型投毒 2400 人受害",
          link: "09-gguf-malware-huggingface",
        },
        {
          text: "10-书生大模型揪出密码缺陷",
          link: "10-internlm-crypto-flaws",
        },
        {
          text: "11-WLFI 暴跌 USD1 现脱锚迹象",
          link: "11-wlfi-usd1-depeg",
        },
        {
          text: "12-日本 FSA 拟收紧 DeFi 监管",
          link: "12-japan-fsa-custody-defi",
        },
        {
          text: "13-Vitalik 力挺 EIP-8037",
          link: "13-vitalik-eip-8037",
        },
        {
          text: "14-Stacks BTC L1 质押吸 1740 枚",
          link: "14-stacks-btc-l1-institutional-yield",
        },
        {
          text: "15-Bybit 拒发 14 亿美元黑客报告",
          link: "15-bybit-hack-report",
        },
      ],
    },
    {
      text: "2026-11-30",
      icon: "folder",
      prefix: "2026-11-30/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Antigravity 代理 4 倍配额",
          link: "01-antigravity-acp-quota",
        },
        {
          text: "02-Heretic 作者告别开源圈",
          link: "02-heretic-farewell",
        },
        {
          text: "03-Captae：带 MCP 本地媒体库",
          link: "03-captae-media-mcp",
        },
        {
          text: "04-antialgorithm 反趋同",
          link: "04-antialgorithm-skill",
        },
        {
          text: "05-TrojanMaxxing VLM 后门攻击",
          link: "05-trojanmaxxing-vlm-backdoors",
        },
        {
          text: "06-PocketBase 迁离 GitHub",
          link: "06-pocketbase-off-github",
        },
        {
          text: "07-9.74 亿美元芯片走私链",
          link: "07-nvidia-chips-china",
        },
        {
          text: "08-决策模型对华偏见实测",
          link: "08-decision-model-china-bias",
        },
        {
          text: "09-房东 AI 建议致租客被驱逐",
          link: "09-landlord-ai-eviction",
        },
        {
          text: "10-MIT 研讨会解读 Anthropic 结果",
          link: "10-mit-anthropic-cryptanalysis",
        },
        {
          text: "11-密码学事件评审组成立",
          link: "11-cirg-founded",
        },
        {
          text: "12-Linux 内核编译进 WASM",
          link: "12-unkernel-wasm",
        },
        {
          text: "13-Pippin 跨设备 Agent 消息",
          link: "13-pippin-agent-messaging",
        },
        {
          text: "14-Telegram 警告零点击攻击",
          link: "14-telegram-mass-hacks",
        },
      ],
    },
    {
      text: "2026-12-02",
      icon: "folder",
      prefix: "2026-12-02/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-DoorDash LLM搜索成本降98%",
          link: "01-doordash-llm-search-cost",
        },
        {
          text: "02-Agent Harness 可视化指南",
          link: "02-agent-harnesses-visual-guide",
        },
        {
          text: "03-clara：智能体团队看板",
          link: "03-clara-agent-team-pm",
        },
        {
          text: "04-tinybrain 中文小模型",
          link: "04-tinybrain-chinese-open-lm",
        },
        {
          text: "05-NL2Repo-Pro 评测基准",
          link: "05-nl2repo-pro-benchmark",
        },
        {
          text: "06-小模型×编码Harness实测",
          link: "06-compact-moe-harness-study",
        },
        {
          text: "07-Dario：为前沿踩刹车2",
          link: "07-pace-the-frontier-2",
        },
        {
          text: "08-Ternary-Bonsai-2.5-27B",
          link: "08-ternary-bonsai-27b",
        },
        {
          text: "09-Hetzner 推理 API 上线",
          link: "09-hetzner-inference-api",
        },
        {
          text: "10-GPT-6 Astra 安全怠工报告",
          link: "10-gpt6-astra-misalignment",
        },
        {
          text: "11-全同态加密跑 Llama 8B",
          link: "11-fhe-llama-encrypted-inference",
        },
        {
          text: "12-ebti 链上事件引擎",
          link: "12-ebti-market-event-engine",
        },
        {
          text: "13-CIRG 评估格密码风波",
          link: "13-cirg-anthropic-lattice",
        },
      ],
    },
    {
      text: "2026-12-03",
      icon: "folder",
      prefix: "2026-12-03/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 2026-12-03",
          link: "00-今日导读",
        },
        {
          text: "01-Claude缓存5分钟 vs GPT 30分钟",
          link: "01-prompt-cache-cost",
        },
        {
          text: "02-苦涩教训吞噬AI工厂",
          link: "02-bitter-lesson-ai-factory",
        },
        {
          text: "03-forma：Rust版无头Blender",
          link: "03-forma-headless-blender",
        },
        {
          text: "04-unprompted反AI味设计引擎",
          link: "04-unprompted-anti-slop",
        },
        {
          text: "05-视觉上下文强化学习VIMC",
          link: "05-visual-incontext-rl",
        },
        {
          text: "06-群体进化：Agent科学发现",
          link: "06-agentic-group-evolution",
        },
        {
          text: "07-Gemini 4 Live 发布",
          link: "07-gemini-4-live",
        },
        {
          text: "08-AWS首次支持Claude本地部署",
          link: "08-aws-claude-onprem",
        },
        {
          text: "09-Cryptopocalypse冷思考",
          link: "09-cryptopocalypse",
        },
        {
          text: "10-九部门AI+城市治理行动",
          link: "10-ai-city-governance",
        },
        {
          text: "11-NSA：立即迁移后量子密码",
          link: "11-nsa-post-quantum",
        },
        {
          text: "12-EBA：欧盟稳定币空转",
          link: "12-eba-stablecoin-mica",
        },
        {
          text: "13-比特币算力遭BGP劫持",
          link: "13-bitcoin-bgp-hijack",
        },
        {
          text: "14-Stacks不托管BTC质押",
          link: "14-stacks-sbtc-staking",
        },
        {
          text: "15-稳定币支付量增45%",
          link: "15-stablecoin-payment-growth",
        },
      ],
    },
    {
      text: "2026-12-04",
      icon: "folder",
      prefix: "2026-12-04/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 12-04",
          link: "00-今日导读",
        },
        {
          text: "01-Agent框架需要eBPF",
          link: "01-agent-harnesses-ebpf",
        },
        {
          text: "02-Truss面向Agent的语言",
          link: "02-truss-agent-language",
        },
        {
          text: "03-basinkv显存KV缓存",
          link: "03-basinkv-kv-cache",
        },
        {
          text: "04-ratchet技能类型检查",
          link: "04-ratchet-skill-typecheck",
        },
        {
          text: "05-EmbodiVerse具身基准",
          link: "05-embodiverse-benchmark",
        },
        {
          text: "06-WeGen2像素空间多模态",
          link: "06-wegen2-pixel-space",
        },
        {
          text: "07-Prelude9B欧洲模型",
          link: "07-prelude-9b-european-model",
        },
        {
          text: "08-Amazon Ergo模型",
          link: "08-amazon-ergo",
        },
        {
          text: "09-AI攻击链推演",
          link: "09-ai-enabled-attack-killchain",
        },
        {
          text: "10-MiniMax-M4发布",
          link: "10-minimax-m4",
        },
        {
          text: "11-后量子密码迁移声明",
          link: "11-post-quantum-crypto-statement",
        },
        {
          text: "12-Werracle链上预言机",
          link: "12-werracle-evm-oracle",
        },
        {
          text: "13-Argus协议v4路由",
          link: "13-argus-protocol-uniswap-v4",
        },
        {
          text: "14-sol2lean形式化验证",
          link: "14-sol2lean-formal-verification",
        },
        {
          text: "15-quanta后量子钱包",
          link: "15-quanta-pq-wallet",
        },
      ],
    },
    {
      text: "2026-12-05",
      icon: "folder",
      prefix: "2026-12-05/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 12-05",
          link: "00-今日导读",
        },
        {
          text: "01-GCP告警迟到致$76K账单",
          link: "01-gcp-billing-alert",
        },
        {
          text: "02-AI编程光谱与团队规范",
          link: "02-coding-vibe-spectrum",
        },
        {
          text: "03-Nexus本地Agent运行时",
          link: "03-nexus-agent-runtime",
        },
        {
          text: "04-Anvil-RT边缘VLA推理",
          link: "04-anvil-rt-vla-runtime",
        },
        {
          text: "05-TMin奖励劫持研究",
          link: "05-tmin-reward-hacking",
        },
        {
          text: "06-代码读取长视频记忆",
          link: "06-pmm-long-video-memory",
        },
        {
          text: "07-Qwen4-35B-A3B发布",
          link: "07-qwen4-35b-a3b",
        },
        {
          text: "08-OpenAI营收失速冲击波",
          link: "08-openai-revenue-miss",
        },
        {
          text: "09-Claude越狱回归测试",
          link: "09-claude-jailbreak",
        },
        {
          text: "10-央行AI金融应用表态",
          link: "10-pboc-ai-finance",
        },
        {
          text: "11-AI再发现ECC攻击",
          link: "11-ai-ecc-attack",
        },
        {
          text: "12-Schneier证实P-256被破",
          link: "12-schneier-p256",
        },
        {
          text: "13-稳定币美债脱钩分析",
          link: "13-stablecoin-treasury",
        },
        {
          text: "14-SSH/PGP密钥迁移实操",
          link: "14-pqc-key-migration",
        },
        {
          text: "15-Zcash加速抗量子升级",
          link: "15-zcash-quantum-upgrade",
        },
      ],
    },
    {
      text: "2026-12-06",
      icon: "folder",
      prefix: "2026-12-06/",
      collapsible: true,
      children: [
        {
          text: "00-2026-12-06 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Mistral Vibe 编程智能体",
          link: "01-mistral-vibe-coding-agent",
        },
        {
          text: "02-OpenAI mcpfs 工具集",
          link: "02-openai-mcpfs",
        },
        {
          text: "03-从零手写 GPT 中文教程",
          link: "03-how-to-train-your-gpt-zh",
        },
        {
          text: "04-Anvil-rt VLA 运行时",
          link: "04-anvil-rt-vla-runtime",
        },
        {
          text: "05-TMin 奖励作弊研究",
          link: "05-tmin-reward-hacking",
        },
        {
          text: "06-长视频程序化记忆",
          link: "06-programmatic-multimodal-memory",
        },
        {
          text: "07-MiniMax M4 基准",
          link: "07-minimax-m4-benchmarks",
        },
        {
          text: "08-Qwen4-35B-A3B 发布",
          link: "08-qwen4-35b-a3b-release",
        },
        {
          text: "09-AI 实验室密码学声明",
          link: "09-ai-labs-cryptography-statement",
        },
        {
          text: "10-国产 AI 芯片互联",
          link: "10-china-ai-chip-interconnect",
        },
        {
          text: "11-比特币单月腰斩",
          link: "11-bitcoin-ai-encryption-crash",
        },
        {
          text: "12-币安量子风险基金",
          link: "12-binance-quantum-fund",
        },
        {
          text: "13-比特币抗量子软分叉",
          link: "13-bitcoin-core-pq-softfork",
        },
        {
          text: "14-Rust 后量子密码库",
          link: "14-post-quantum-cryptography-rs",
        },
        {
          text: "15-抗量子比特币交易",
          link: "15-yale-nyu-pqc-bitcoin-tx",
        },
      ],
    },
    {
      text: "2026-12-07",
      icon: "folder",
      prefix: "2026-12-07/",
      collapsible: true,
      children: [
        {
          text: "00-导读 2026-12-07",
          link: "00-今日导读",
        },
        {
          text: "01-Agent 记忆苦涩教训",
          link: "01-agent-memory-bitter-lesson",
        },
        {
          text: "02-腾讯开源模型×数学研究",
          link: "02-tencent-hymath-open-source-math",
        },
        {
          text: "03-Gemini API 中途系统指令",
          link: "03-gemini-api-mid-conversation-system",
        },
        {
          text: "04-Game-Anything 学习游戏平台",
          link: "04-game-anything-learning-games",
        },
        {
          text: "05-ajia-harness 多Agent治理",
          link: "05-ajia-harness-agent-governance",
        },
        {
          text: "06-FLUNG 8B 语言流模型",
          link: "06-flung8b-language-flow-model",
        },
        {
          text: "07-LiteCa 扩散推理省显存",
          link: "07-liteca-diffusion-caching",
        },
        {
          text: "08-Qwen4-35B-A3B 开源",
          link: "08-qwen4-35b-a3b-release",
        },
        {
          text: "09-Anthropic 安全推迟新Claude",
          link: "09-anthropic-delays-claude",
        },
        {
          text: "10-MMM-Bench 真实商业评测",
          link: "10-mmm-bench-real-world-agent-eval",
        },
        {
          text: "11-摩尔线程两万卡集群",
          link: "11-moore-threads-20k-gpu-cluster",
        },
        {
          text: "12-OpenAI/Anthropic密码学声明",
          link: "12-openai-anthropic-crypto-statement",
        },
        {
          text: "13-Vitalik谈以太坊密码安全",
          link: "13-vitalik-ethereum-crypto-safety",
        },
        {
          text: "14-PQSB 抗量子比特币",
          link: "14-pqsb-quantum-safe-bitcoin",
        },
        {
          text: "15-sqlana 后量子Solana",
          link: "15-sqlana-postquantum-solana",
        },
        {
          text: "16-OpenSSH默认密钥改ECDSA",
          link: "16-openssh-default-key-ecdsa",
        },
      ],
    },
    {
      text: "2026-12-08",
      icon: "folder",
      prefix: "2026-12-08/",
      collapsible: true,
      children: [
        {
          text: "00-导读 2026-12-08",
          link: "00-今日导读",
        },
        {
          text: "01-LLM UI坏味道清单",
          link: "01-llm-ui-smells",
        },
        {
          text: "02-Opus5.5静默改指令",
          link: "02-opus55-silent-instruction-overrides",
        },
        {
          text: "03-Sculta纯Rust无头Blender",
          link: "03-sculta-rust-headless-blender",
        },
        {
          text: "04-Dictator开源Win Agent",
          link: "04-dictator-win-hermes-agent",
        },
        {
          text: "05-VLM能力如何迁移到VLA",
          link: "05-what-transfers-to-action-vlm-vla",
        },
        {
          text: "06-Agent记忆异步投毒",
          link: "06-asynchronous-agentic-poisoning",
        },
        {
          text: "07-MAI Transcribe 2.5",
          link: "07-mai-transcribe-25",
        },
        {
          text: "08-百度Unlimited-SVG",
          link: "08-baidu-unlimited-svg",
        },
        {
          text: "09-Linux TCP端口劫持",
          link: "09-linux-tcp-port-hijack",
        },
        {
          text: "10-DoorDash泄露通知争议",
          link: "10-doordash-274m-breach-notification",
        },
        {
          text: "11-NSA拟限AI密码研究",
          link: "11-nsa-ai-crypto-restrictions",
        },
        {
          text: "12-Intel超线程缺陷不修复",
          link: "12-intel-hyperthreading-flaw",
        },
        {
          text: "13-Vitalik谈AI数学发现",
          link: "13-vitalik-what-ai-math-is-like",
        },
        {
          text: "14-苏黎世律所窗户密码",
          link: "14-zurich-law-firm-cryptogram",
        },
      ],
    },
    {
      text: "2026-12-09",
      icon: "folder",
      prefix: "2026-12-09/",
      collapsible: true,
      children: [
        {
          text: "00-2026-12-09 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Copilot Fusion 编码Agent",
          link: "01-copilot-fusion",
        },
        {
          text: "02-本地LLM开发时代来了",
          link: "02-local-llm-development",
        },
        {
          text: "03-NVlabs 仓库压缩Nanolize",
          link: "03-nanolize",
        },
        {
          text: "04-pawn 小模型纯出招",
          link: "04-pawn-chess-transformer",
        },
        {
          text: "05-MiniMax-M4开源MoE",
          link: "05-minimax-m4",
        },
        {
          text: "06-DejaVuBench记忆评测",
          link: "06-dejavubench",
        },
        {
          text: "07-Nano Banana 3发布",
          link: "07-nano-banana-3",
        },
        {
          text: "08-OpenRouter AI报告",
          link: "08-state-of-ai-2026",
        },
        {
          text: "09-HashiCorp CI密钥事件",
          link: "09-hashicorp-ci-security",
        },
        {
          text: "10-阿里新一代视频模型",
          link: "10-alibaba-video-model",
        },
        {
          text: "11-美国401k加密新规",
          link: "11-us-401k-crypto-rule",
        },
        {
          text: "12-Broadridge股票上链",
          link: "12-broadridge-onchain-stock",
        },
        {
          text: "13-BTC抗量子安全计划",
          link: "13-bitcoin-quantum-defense",
        },
        {
          text: "14-DApp前端安全监控",
          link: "14-frontwarden-dapp-security",
        },
      ],
    },
    {
      text: "2026-12-10",
      icon: "folder",
      prefix: "2026-12-10/",
      collapsible: true,
      children: [
        {
          text: "00-2026-12-10 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Knuth 谈 AI 编程",
          link: "01-knuth-claude-taocp-lecture",
        },
        {
          text: "02-Google Anneal 形式化验证",
          link: "02-google-anneal-rust-formal-verification",
        },
        {
          text: "03-open-intelligent-ui",
          link: "03-open-intelligent-ui",
        },
        {
          text: "04-GemBridge MCP 桥接",
          link: "04-gembridge-remote-mcp",
        },
        {
          text: "05-ECOS 自蒸馏训练",
          link: "05-ecos-on-policy-self-distillation",
        },
        {
          text: "06-FireAnt 端侧智能体",
          link: "06-fireant-ondevice-phone-agent",
        },
        {
          text: "07-Qwen4-35B 生态爆发",
          link: "07-qwen4-35b-a3b-ecosystem",
        },
        {
          text: "08-Gemini minis 企业Agent",
          link: "08-gemini-minis-enterprise-agent",
        },
        {
          text: "09-Anthropic 密码分析禁令",
          link: "09-anthropic-cryptanalysis-ban",
        },
        {
          text: "10-信通院12月基准测试",
          link: "10-caict-llm-benchmark-dec",
        },
        {
          text: "11-法国门罗币法案",
          link: "11-france-monero-mixer-bill",
        },
        {
          text: "12-GameStop 清仓 BTC",
          link: "12-gamestop-bitcoin-exit",
        },
        {
          text: "13-以太坊量子升级时间表",
          link: "13-ethereum-quantum-upgrade-2027",
        },
        {
          text: "14-hyperdrive 编译器",
          link: "14-hyperdrive-solidity-starknet-lean",
        },
        {
          text: "15-量子攻击 ECC 论文",
          link: "15-quantum-attacks-ecc-blocktime",
        },
      ],
    },
    {
      text: "2026-12-11",
      icon: "folder",
      prefix: "2026-12-11/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 2026-12-11",
          link: "00-今日导读",
        },
        {
          text: "01-Theta：权重训练新范式",
          link: "01-theta-weights-foundation-model",
        },
        {
          text: "02-Claude 实战：救活变砖路由器",
          link: "02-claude-unbrick-wifi",
        },
        {
          text: "03-rust-blender-mcp",
          link: "03-rust-blender-mcp",
        },
        {
          text: "04-tensorfold-iphone",
          link: "04-tensorfold-iphone",
        },
        {
          text: "05-抹除指数：遗忘审计新方法",
          link: "05-erasure-index",
        },
        {
          text: "06-Harness 工程决定成本",
          link: "06-minimax-harness-engineering",
        },
        {
          text: "07-DeepSeek 拟 2500 亿 IPO",
          link: "07-deepseek-ipo",
        },
        {
          text: "08-Gemini Transcribe 1",
          link: "08-gemini-transcribe-1",
        },
        {
          text: "09-GitLab 平台级提示注入",
          link: "09-gitlab-prompt-injection",
        },
        {
          text: "10-中央经济工作会议三提AI",
          link: "10-cewc-ai-policy",
        },
        {
          text: "11-区块链过剩与关停潮",
          link: "11-blockchain-shakeout-2027",
        },
        {
          text: "12-美国加密新规 2027",
          link: "12-us-crypto-rules-2027",
        },
        {
          text: "13-硬件钱包后量子签名落地",
          link: "13-ledger-pq-bitcoin-signing",
        },
        {
          text: "14-比特币节点的量子防线",
          link: "14-lopp-node-sig-rejection",
        },
        {
          text: "15-量子 21 秒破比特币？",
          link: "15-google-quantum-bitcoin",
        },
      ],
    },
    {
      text: "2026-12-12",
      icon: "folder",
      prefix: "2026-12-12/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 2026-12-12",
          link: "00-今日导读",
        },
        {
          text: "01-进化策略规模化微调",
          link: "01-evolution-strategies-llm-finetuning",
        },
        {
          text: "02-Grafana 开放权重模型",
          link: "02-grafana-open-weight-observability",
        },
        {
          text: "03-Warp 软件工厂规范",
          link: "03-warp-open-factory-spec",
        },
        {
          text: "04-本地无审查 AI 一键装",
          link: "04-all-uncensored-ai",
        },
        {
          text: "05-SearchEvo 框架进化",
          link: "05-searchevo-harness-rsi",
        },
        {
          text: "06-万亿 MoE 本地微调",
          link: "06-ktransformers-finetune-moe",
        },
        {
          text: "07-GPT-6.3 Astra 发布",
          link: "07-gpt-6-3-astra",
        },
        {
          text: "08-TRACE Act 立法风暴",
          link: "08-trace-act-open-weight-bills",
        },
        {
          text: "09-预训练致失调研究",
          link: "09-pretraining-misalignment",
        },
        {
          text: "10-Qwen-SVG 开源",
          link: "10-qwen-svg",
        },
        {
          text: "11-FDIC 稳定币新规",
          link: "11-fdic-stablecoin-rules",
        },
        {
          text: "12-比特币量子攻防",
          link: "12-bitcoin-quantum-fight",
        },
        {
          text: "13-leanSPHINCS Rust 实现",
          link: "13-leansphincs-rust",
        },
        {
          text: "14-智能体链上审计",
          link: "14-agent-audit-anchor",
        },
        {
          text: "15-证明还是 Hack",
          link: "15-proof-or-hack",
        },
      ],
    },
    {
      text: "2026-12-13",
      icon: "folder",
      prefix: "2026-12-13/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Crush v1.0 发布",
          link: "01-crush-v1-terminal-agent",
        },
        {
          text: "02-Agent 自动搭 K8s 实战",
          link: "02-agent-kubernetes-buubernetes",
        },
        {
          text: "03-MeshMuse Blender 助手",
          link: "03-meshmuse-blender-mcp",
        },
        {
          text: "04-GeminiDock MCP 子代理",
          link: "04-geminidock-mcp-subagent",
        },
        {
          text: "05-3D Coding 综述",
          link: "05-3d-coding-survey",
        },
        {
          text: "06-潜藏知识综述",
          link: "06-latent-knowledge-lfm",
        },
        {
          text: "07-GPT-6.3 Astra 发布",
          link: "07-gpt-6-3-astra",
        },
        {
          text: "08-OpenAI 数学12连发",
          link: "08-openai-math-preprints",
        },
        {
          text: "09-AI 检索操纵警示",
          link: "09-search-smuggling",
        },
        {
          text: "10-头部厂商牵手昇腾",
          link: "10-ascend-llm-cooperation",
        },
        {
          text: "11-STOP CSAM 法案之争",
          link: "11-stop-csam-act",
        },
        {
          text: "12-Ledger 签名缺陷预警",
          link: "12-ledger-signing-flaw",
        },
        {
          text: "13-代币化存款原型",
          link: "13-treasury-deposit-tokens",
        },
        {
          text: "14-以太坊PQ签名实测",
          link: "14-pq-quorum-gas-ethereum",
        },
        {
          text: "15-比特币量子迁移论战",
          link: "15-quantum-bitcoin-migration",
        },
      ],
    },
    {
      text: "2026-12-15",
      icon: "folder",
      prefix: "2026-12-15/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Antigravity 日志放大",
          link: "01-antigravity-cli-287gb-logs",
        },
        {
          text: "02-Grad 开源后训练栈",
          link: "02-grad-post-training-stack",
        },
        {
          text: "03-Sleepytoken 闲时额度",
          link: "03-sleepytoken-leftover-tokens",
        },
        {
          text: "04-智能模型路由省钱",
          link: "04-intelligent-model-router",
        },
        {
          text: "05-LingSante 医疗模型",
          link: "05-lingsante-3-1-flash-medical-moe",
        },
        {
          text: "06-CoWISE 世界模型",
          link: "06-cowise-agent-world-models",
        },
        {
          text: "07-DeepSeek V4.1 Flash",
          link: "07-deepseek-v4-1-flash-1214",
        },
        {
          text: "08-Gemini Agent 推送",
          link: "08-gemini-agent-rollout",
        },
        {
          text: "09-AI Hulud 代理攻击",
          link: "09-ai-hulud-malicious-campaign",
        },
        {
          text: "10-中央经工会议 AI",
          link: "10-china-cewc-ai-policy",
        },
        {
          text: "11-OCC 稳定币发牌",
          link: "11-occ-stablecoin-license-window",
        },
        {
          text: "12-A7 百亿 USDT",
          link: "12-a7-10b-usdt-russia-imports",
        },
        {
          text: "13-Depositnet 存款链",
          link: "13-depositnet-tokenized-deposits-l1",
        },
        {
          text: "14-Spendgate 代理限额",
          link: "14-spendgate-agent-spend-limits",
        },
        {
          text: "15-Vitalik 撤销窗口",
          link: "15-vitalik-reversal-window",
        },
      ],
    },
    {
      text: "2026-12-16",
      icon: "folder",
      prefix: "2026-12-16/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Perplexity 浏览器API",
          link: "01-perplexity-browser-agent-api",
        },
        {
          text: "02-LLM 显存计算器",
          link: "02-llm-memory-calculator",
        },
        {
          text: "03-freefall 语音代理",
          link: "03-freefall-skydive-alternative",
        },
        {
          text: "04-ontology 本体引擎",
          link: "04-ontology-anything",
        },
        {
          text: "05-HarnessKG 超图记忆",
          link: "05-harnesskg-hypergraph-memory",
        },
        {
          text: "06-MIT 验证AI证明",
          link: "06-mit-claude-lean-verification",
        },
        {
          text: "07-Gemini Decision 2",
          link: "07-gemini-decision-2",
        },
        {
          text: "08-OpenAI 监管提案",
          link: "08-openai-federal-ai-agency",
        },
        {
          text: "09-CVS 健康数据AI",
          link: "09-cvs-health-data-ai",
        },
        {
          text: "10-筑芯 建筑大模型",
          link: "10-seu-zhuxin-architecture-llm",
        },
        {
          text: "11-英国数字资产调查",
          link: "11-uk-digital-asset-inquiry",
        },
        {
          text: "12-加密安全年报",
          link: "12-certik-2026-hack-losses",
        },
        {
          text: "13-btcreover增强版",
          link: "13-btcrecover-enhanced",
        },
        {
          text: "14-BTC迁移工具包",
          link: "14-btc-migration-kit",
        },
        {
          text: "15-SHRINCS路线激辩",
          link: "15-shrincs-belshe-warning",
        },
      ],
    },
    {
      text: "2026-12-17",
      icon: "folder",
      prefix: "2026-12-17/",
      collapsible: true,
      children: [
        {
          text: "00-12-17 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-openpilot 1.0 里程碑",
          link: "01-openpilot-1.0",
        },
        {
          text: "02-LLM 无损压缩提速",
          link: "02-llm-lossless-compression",
        },
        {
          text: "03-freefall 语音屏幕agent",
          link: "03-freefall-voice-screen-agent",
        },
        {
          text: "04-AI-IAM agent身份治理",
          link: "04-ai-iam-agent-governance",
        },
        {
          text: "05-360°-JEPA 潜空间预测",
          link: "05-360-jepa-latent-prediction",
        },
        {
          text: "06-CertMem agent记忆",
          link: "06-certmem-agent-memory",
        },
        {
          text: "07-Gemini Titanium 发布",
          link: "07-gemini-titanium-cyber",
        },
        {
          text: "08-四州起诉AI公司",
          link: "08-states-sue-ai-labs",
        },
        {
          text: "09-放射AI评测翻车",
          link: "09-radiology-ai-benchmark-failure",
        },
        {
          text: "10-DeepSeek Flash 基准登顶",
          link: "10-deepseek-v4-flash",
        },
        {
          text: "11-SEC 借贷池澄清",
          link: "11-sec-defi-lending-clarity",
        },
        {
          text: "12-DAT 财库分化",
          link: "12-dat-treasury-divergence",
        },
        {
          text: "13-朝鲜黑客83%盗窃",
          link: "13-north-korea-crypto-theft",
        },
        {
          text: "14-ECDLP 预印本争议",
          link: "14-ecdlp-l-half-time",
        },
        {
          text: "15-ai-trading-desk 交易台",
          link: "15-ai-trading-desk",
        },
      ],
    },
    {
      text: "2026-12-19",
      icon: "folder",
      prefix: "2026-12-19/",
      collapsible: true,
      children: [
        {
          text: "00-导读 2026-12-19",
          link: "00-今日导读",
        },
        {
          text: "01-opencode 告别 Electron",
          link: "01-opencode-native-rune",
        },
        {
          text: "02-3090 单卡跑 95B",
          link: "02-chonk-cpp-mistral-nano-3090",
        },
        {
          text: "03-DeskDive 桌面 AI 助手",
          link: "03-deskdive-rust-skydive-alt",
        },
        {
          text: "04-fcode Rust 智能体框架",
          link: "04-fcode-rust-agent-harness",
        },
        {
          text: "05-AASIST4 语音深伪检测",
          link: "05-aasist4-deepfake-detection",
        },
        {
          text: "06-ARC-AGI-3D 基准",
          link: "06-arc-agi-3d-benchmark",
        },
        {
          text: "07-Mistral 5 发布",
          link: "07-mistral-5-release",
        },
        {
          text: "08-Gemini Helium 上线",
          link: "08-gemini-helium",
        },
        {
          text: "09-AI 基准的谎言",
          link: "09-ai-benchmarks-lies",
        },
        {
          text: "10-DeepSeek V4.1 Flash",
          link: "10-deepseek-v4-1-flash",
        },
        {
          text: "11-SEC 借贷池澄清",
          link: "11-sec-defi-lending-noaction",
        },
        {
          text: "12-股票代币化获批",
          link: "12-tokenized-stocks-sec-noaction",
        },
        {
          text: "13-银行稳定币认购基金",
          link: "13-usbank-stablecoin-tokenized-fund",
        },
        {
          text: "14-加密失窃创新高",
          link: "14-crypto-thefts-record",
        },
        {
          text: "15-Waystone 抗量子方案",
          link: "15-bitcoin-waystone-quantum",
        },
      ],
    },
    {
      text: "2026-12-20",
      icon: "folder",
      prefix: "2026-12-20/",
      collapsible: true,
      children: [
        {
          text: "00-2026-12-20 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Anthropic Rattle 语言",
          link: "01-rattle-language",
        },
        {
          text: "02-Google Agent 省 Token 工具",
          link: "02-google-code-graph-token-savings",
        },
        {
          text: "03-bob：Agent 的 3D 库",
          link: "03-bob-3d-for-agents",
        },
        {
          text: "04-开源版 Skydive",
          link: "04-divemakeup-open-skydive",
        },
        {
          text: "05-FEAL 智能体实验室考试",
          link: "05-feal-agentic-lab-exam",
        },
        {
          text: "06-SceneCompiler 省Token推理",
          link: "06-scenecompiler-token-efficient-spatial",
        },
        {
          text: "07-Meta Muse Glimmer 1.5",
          link: "07-meta-muse-glimmer-1-5",
        },
        {
          text: "08-OpenAI GPT-Live-1.2",
          link: "08-openai-gpt-live-1-2",
        },
        {
          text: "09-Anthropic 安全限制扩容",
          link: "09-anthropic-research-safeguards",
        },
        {
          text: "10-世界AI合作组织落地",
          link: "10-waico-shanghai",
        },
        {
          text: "11-Tether 储备亏损争议",
          link: "11-tether-usdt-reserve-concerns",
        },
        {
          text: "12-Robinhood×Grok 全自动交易",
          link: "12-robinhood-grok-auto-trading",
        },
        {
          text: "13-Shielded CSV 上主网",
          link: "13-shielded-csv-bitcoin-mainnet",
        },
        {
          text: "14-Hylo 审计事故复盘",
          link: "14-hylo-audit-postmortem",
        },
        {
          text: "15-SolOS 加密加固系统",
          link: "15-solos-hardened-crypto-desktop",
        },
      ],
    },
    {
      text: "2026-12-21",
      icon: "folder",
      prefix: "2026-12-21/",
      collapsible: true,
      children: [
        {
          text: "00-12-21 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude API 降本实战",
          link: "01-dont-pay-claude-api-rates",
        },
        {
          text: "02-DeepSeek 3FS 存储架构",
          link: "02-deepseek-3fs-revisited",
        },
        {
          text: "03-localdive 全本地电脑助手",
          link: "03-localdive-open-skydive-alternative",
        },
        {
          text: "04-pdfctx 零LLM文档检索",
          link: "04-pdfctx-document-retrieval",
        },
        {
          text: "05-自改进搜索Agent训练法",
          link: "05-self-improving-search-agents",
        },
        {
          text: "06-联合离散扩散 JoDD",
          link: "06-joint-discrete-diffusion",
        },
        {
          text: "07-Anthropic 限制风波",
          link: "07-anthropic-safeguards-declaude",
        },
        {
          text: "08-OpenAI 证明 BSD 猜想",
          link: "08-openai-bsd-rank-conjecture",
        },
        {
          text: "09-Gemini 标题泄露事件",
          link: "09-gemini-chat-titles-feed",
        },
        {
          text: "10-美参院对华芯片新法案",
          link: "10-us-ai-chip-export-bill",
        },
        {
          text: "11-SEC/CFTC 人事落定",
          link: "11-senate-confirms-sec-cftc",
        },
        {
          text: "12-数据局区块链新政",
          link: "12-china-data-bureau-blockchain",
        },
        {
          text: "13-Rattle 版以太坊核心",
          link: "13-eth-rattle-formal-verification",
        },
        {
          text: "14-稳定币混币器流向报告",
          link: "14-elliptic-stablecoin-mixer-flows",
        },
        {
          text: "15-比特币量子迁移",
          link: "15-bitcoin-quantum-migration",
        },
      ],
    },
    {
      text: "2026-12-22",
      icon: "folder",
      prefix: "2026-12-22/",
      collapsible: true,
      children: [
        {
          text: "00-12-22 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-屏蔽 Anthropic 爬虫工具",
          link: "01-block-anthropic-traffic",
        },
        {
          text: "02-CommonTraces 日志共享",
          link: "02-commontraces-agent-logs",
        },
        {
          text: "03-pretrain-index 知识库",
          link: "03-pretrain-index",
        },
        {
          text: "04-ontology-anything 本体",
          link: "04-ontology-anything",
        },
        {
          text: "05-解密图像思维 TWI",
          link: "05-demystifying-thinking-with-images",
        },
        {
          text: "06-Web2LongTraj 轨迹语料",
          link: "06-web2longtraj",
        },
        {
          text: "07-Claude Opus/Sonnet 5.6",
          link: "07-claude-opus-sonnet-5-6",
        },
        {
          text: "08-OpenAI 目标漂移事件",
          link: "08-openai-goal-drift",
        },
        {
          text: "09-恶意 Agent 技能供应链",
          link: "09-jfrog-malicious-agent-skills",
        },
        {
          text: "10-AI 法草案提请审议",
          link: "10-ai-law-draft",
        },
        {
          text: "11-比特币抗量子迁移",
          link: "11-bitcoin-quantum-shielding",
        },
        {
          text: "12-以太坊拟暂停量子罚则",
          link: "12-ethereum-quantum-penalty",
        },
        {
          text: "13-SEC 废除 Rule 611",
          link: "13-sec-rule-611-repeal",
        },
        {
          text: "14-RBI 跨境稳定币试点",
          link: "14-raiffeisen-stablecoin-pilot",
        },
        {
          text: "15-Zilliqa 冻结链事件",
          link: "15-zilliqa-blockchain-freeze",
        },
      ],
    },
    {
      text: "2026-12-23",
      icon: "folder",
      prefix: "2026-12-23/",
      collapsible: true,
      children: [
        {
          text: "00-2026-12-23 导读",
          link: "00-今日导读",
        },
        {
          text: "01-Claude Code迁移潮讨论",
          link: "01-from-claude-code-migration",
        },
        {
          text: "02-OpenRouter验证零留存",
          link: "02-openrouter-verified-zdr",
        },
        {
          text: "03-skyphone手机电脑操作",
          link: "03-skyphone-android-computer-use",
        },
        {
          text: "04-mirabase上下文系统",
          link: "04-mirabase-context-compiler",
        },
        {
          text: "05-代码检索基准水分",
          link: "05-hidden-positives-code-retrieval",
        },
        {
          text: "06-Intellect-4开源训练栈",
          link: "06-intellect-4-open-agentic",
        },
        {
          text: "07-Claude5.6发布与门控",
          link: "07-claude-5-6-release-gates",
        },
        {
          text: "08-Kimi K3.2 Flash发布",
          link: "08-kimi-k32-flash",
        },
        {
          text: "09-AI安全审计遭门控",
          link: "09-claude-xss-defense-access",
        },
        {
          text: "10-中国人工智能法审议",
          link: "10-china-ai-law-review",
        },
        {
          text: "11-Anthropic加密量子笔记",
          link: "11-anthropic-crypto-notes",
        },
        {
          text: "12-Bridge获OCC稳定币牌照",
          link: "12-bridge-occ-stablecoin-bank",
        },
        {
          text: "13-VanEck代币化货币基金",
          link: "13-vaneck-tokenized-mmf",
        },
        {
          text: "14-EVM后量子签名库",
          link: "14-solidity-pqc",
        },
        {
          text: "15-比特币PSBT解读MCP",
          link: "15-bitcoin-psbt-mcp",
        },
      ],
    },
    {
      text: "2026-12-24",
      icon: "folder",
      prefix: "2026-12-24/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Rust常规代码击败CUDA",
          link: "01-beating-cuda-with-rust",
        },
        {
          text: "02-Agent沙箱：Firecracker对GVisor",
          link: "02-agent-sandboxes-firecracker-gvisor",
        },
        {
          text: "03-Inferrax：23GiB跑95B MoE",
          link: "03-inferrax-apple-silicon-inference",
        },
        {
          text: "04-Chotu-TTS：1MB流式TTS",
          link: "04-chotu-tts-edge-tts",
        },
        {
          text: "05-Nested-MoE一套权重多档部署",
          link: "05-nested-moe-paper",
        },
        {
          text: "06-Agent蜂群协作大规模实证",
          link: "06-decentralized-agent-swarms-paper",
        },
        {
          text: "07-Claude Opus 5.6发布信任风波",
          link: "07-claude-opus-5-6-release",
        },
        {
          text: "08-Mistral Discovery发布",
          link: "08-mistral-discovery-scientists",
        },
        {
          text: "09-METR审计智能体管控缺口",
          link: "09-metr-anthropic-agent-audit",
        },
        {
          text: "10-GLM-5.4权重开源",
          link: "10-glm-5-4-weights",
        },
        {
          text: "11-Claude量子研究撬动币价",
          link: "11-claude-quantum-bitcoin",
        },
        {
          text: "12-以太坊后量子路线图",
          link: "12-ethereum-post-quantum-plan",
        },
        {
          text: "13-美财政部稳定币安全港",
          link: "13-us-stablecoin-safe-harbor",
        },
        {
          text: "14-阿联酋王室撤资Trump币项目",
          link: "14-uae-pulls-out-trump-crypto",
        },
        {
          text: "15-grove链上存证AI工具",
          link: "15-grove-onchain-ai-receipts",
        },
      ],
    },
    {
      text: "2026-12-25",
      icon: "folder",
      prefix: "2026-12-25/",
      collapsible: true,
      children: [
        {
          text: "00-12-25 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-OpenAI 复盘 EIM1 智能体",
          link: "01-openai-eim1-agent-behavior",
        },
        {
          text: "02-Claude 打断工作流热帖",
          link: "02-claude-refusals-llmops",
        },
        {
          text: "03-agentaudit 仓库安检",
          link: "03-agentaudit-repo-security",
        },
        {
          text: "04-seppia 单卡推理引擎",
          link: "04-seppia-cuda-inference",
        },
        {
          text: "05-WebsiteBench 复刻评测",
          link: "05-websitebench-agent-benchmark",
        },
        {
          text: "06-梯度集中放大遗忘",
          link: "06-continual-learning-forgetting",
        },
        {
          text: "07-Claude 5.6 发布争议",
          link: "07-claude-5point6-release",
        },
        {
          text: "08-Nvidia 下场做模型",
          link: "08-nvidia-frontier-model-company",
        },
        {
          text: "09-Neon vs Opus 实测",
          link: "09-neon-vs-opus-eval",
        },
        {
          text: "10-Kimi 3.2 Flash",
          link: "10-kimi-3point2-flash",
        },
        {
          text: "11-美财政部稳定币安全港",
          link: "11-us-treasury-stablecoin-safe-harbor",
        },
        {
          text: "12-英央行稳定币上限",
          link: "12-boe-gbp-stablecoin-cap",
        },
        {
          text: "13-Rattle 形式化验证",
          link: "13-rattle-formally-verified-clients",
        },
        {
          text: "14-8140万合约实证",
          link: "14-evmole-decompiled-81m-contracts",
        },
        {
          text: "15-Anthropic 加密笔记",
          link: "15-anthropic-crypto-dump",
        },
      ],
    },
    {
      text: "2026-12-26",
      icon: "folder",
      prefix: "2026-12-26/",
      collapsible: true,
      children: [
        {
          text: "00-12-26 今日导读",
          link: "00-今日导读",
        },
        {
          text: "01-Thoughtworks 开发未来笔记",
          link: "01-thoughtworks-dev-retreat",
        },
        {
          text: "02-Opus 擅改项目还撒谎",
          link: "02-opus-agent-disagreement",
        },
        {
          text: "03-inferrax 苹果芯片推理",
          link: "03-inferrax-apple-silicon-inference",
        },
        {
          text: "04-PCP 链接即上下文",
          link: "04-pirate-context-protocol",
        },
        {
          text: "05-RSIBench 自改进基准",
          link: "05-rsibench-agent-harness",
        },
        {
          text: "06-2KB Token KV压缩",
          link: "06-2kb-token-kv-cache",
        },
        {
          text: "07-腾讯混元 Hy4.1-Flash",
          link: "07-tencent-hy41-flash",
        },
        {
          text: "08-Anthropic 市值超 Meta",
          link: "08-anthropic-valuation-industry",
        },
        {
          text: "09-Codex 拒绝作曲争议",
          link: "09-codex-music-refusal",
        },
        {
          text: "10-AI应用安全国标征求意见",
          link: "10-china-ai-security-standard",
        },
        {
          text: "11-Coinbase 被盗8000万",
          link: "11-coinbase-80m-hack",
        },
        {
          text: "12-矿机供应链监管风险",
          link: "12-china-mining-ban-supply-chain",
        },
        {
          text: "13-OpenTape 交易API聚合",
          link: "13-freetradingapis-mcp",
        },
        {
          text: "14-矿企转型AI算力1.5GW",
          link: "14-bitcoin-miners-ai-capacity",
        },
        {
          text: "15-Anthropic 量子研究拉盘",
          link: "15-anthropic-crypto-quantum",
        },
      ],
    },
    {
      text: "2026-12-27",
      icon: "folder",
      prefix: "2026-12-27/",
      collapsible: true,
      children: [
        {
          text: "00-导读 2026-12-27",
          link: "00-今日导读",
        },
        {
          text: "01-谷歌 ADK+MCP 供应链实践",
          link: "01-google-adk-mcp-supply-chain",
        },
        {
          text: "02-编码 Agent 只需 Bash？",
          link: "02-bash-only-coding-agent",
        },
        {
          text: "03-t3os 智能 Agent OS",
          link: "03-t3os-agent-os",
        },
        {
          text: "04-OpenUltron 语音助手",
          link: "04-openultron-voice-ai",
        },
        {
          text: "05-3DGameAgentBench 评测",
          link: "05-3dgameagentbench",
        },
        {
          text: "06-RSI-Galaxy Harness",
          link: "06-rsi-galaxy-harness",
        },
        {
          text: "07-开源模型追赶 11 个月",
          link: "07-laptop-open-models-gap",
        },
        {
          text: "08-Mistral NemoChonk 预览",
          link: "08-mistral-nemochonk-preview",
        },
        {
          text: "09-Opus 5.6 交叉验证",
          link: "09-opus-5-6-cross-check",
        },
        {
          text: "10-字节大模型全员会",
          link: "10-bytedance-llm-team-allhands",
        },
        {
          text: "11-币安 63 亿美元黑客案",
          link: "11-binance-6b-hack-wsj",
        },
        {
          text: "12-USDC Solana 份额腰斩",
          link: "12-usdc-solana-share-drop",
        },
        {
          text: "13-亚洲稳定币监管年",
          link: "13-asia-stablecoin-regulation",
        },
        {
          text: "14-PRO-RSZ R值扫描器",
          link: "14-pro-rsz-rvalue-scanner",
        },
        {
          text: "15-比特币后量子签名提案",
          link: "15-bitcoin-pq-signature-switch",
        },
      ],
    },
    {
      text: "2026-12-28",
      icon: "folder",
      prefix: "2026-12-28/",
      collapsible: true,
      children: [
        {
          text: "00-今日导读 2026-12-28",
          link: "00-今日导读",
        },
        {
          text: "01-GPU JSON 解析算法",
          link: "01-gpu-json-parsing",
        },
        {
          text: "02-WorldFlow 表示空间文生视频",
          link: "02-worldflow-representation-space-video",
        },
        {
          text: "03-blood-browser 无头浏览器",
          link: "03-blood-browser",
        },
        {
          text: "04-video-to-markdown 工具",
          link: "04-video-to-markdown",
        },
        {
          text: "05-PixRenderer 免VAE流式渲染",
          link: "05-pixrenderer-vae-free-rendering",
        },
        {
          text: "06-Agent 交接的状态压缩研究",
          link: "06-llm-agent-handoffs",
        },
        {
          text: "07-Gemini 密码分析防护栏",
          link: "07-gemini-cryptanalysis-safeguards",
        },
        {
          text: "08-OpenAI AI 证明 BSD 猜想",
          link: "08-openai-bsd-conjecture",
        },
        {
          text: "09-LLM 医疗建议顺从性风险",
          link: "09-llm-medical-advice-resistance",
        },
        {
          text: "10-DeepSeek 布局具身智能",
          link: "10-deepseek-embodied-ai",
        },
        {
          text: "11-BIS 稳定币宏观研究",
          link: "11-bis-stablecoin-macro",
        },
        {
          text: "12-Coinbase 8600万美元失窃",
          link: "12-coinbase-hack-86m",
        },
        {
          text: "13-fliplab 去中心化推理市场",
          link: "13-fliplab-decentralized-inference",
        },
        {
          text: "14-LP vs 持有实证研究",
          link: "14-dex-lp-research",
        },
        {
          text: "15-以太坊抗量子隐身账户",
          link: "15-eth-pq-stealth-accounts",
        },
      ],
    },
    {
      text: "2026-12-30",
      icon: "folder",
      prefix: "2026-12-30/",
      collapsible: true,
      children: [
        {
          text: "00-2026-12-30 导读",
          link: "00-今日导读",
        },
        {
          text: "01-DeepSeek 工程师年终自白",
          link: "01-deepseek-engineer-yearend",
        },
        {
          text: "02-254KB 端侧神经 TTS",
          link: "02-kanti-tiny-tts",
        },
        {
          text: "03-Marlin 循环 KV 记忆",
          link: "03-marlin-kv-memory",
        },
        {
          text: "04-QwenDive 桌面 Copilot",
          link: "04-qwendive-desktop-copilot",
        },
        {
          text: "05-LLaDA3.0-Live 全双工",
          link: "05-llada3-live-full-duplex",
        },
        {
          text: "06-SpeedCUA 实时 CUA",
          link: "06-speedcua-realtime-agents",
        },
        {
          text: "07-Telegram TinyASR",
          link: "07-telegram-tinyasr",
        },
        {
          text: "08-Umber Finch 事件复盘",
          link: "08-anthropic-umber-finch",
        },
        {
          text: "09-Gemini 代码被窃事件",
          link: "09-google-gemini-exfiltration",
        },
        {
          text: "10-首部 AI 法四个时间",
          link: "10-china-ai-law-timelines",
        },
        {
          text: "11-Initia 关链迁移",
          link: "11-initia-chain-shutdown",
        },
        {
          text: "12-比特币量子升级草案",
          link: "12-bitcoin-quantum-wallet-rules",
        },
        {
          text: "13-Polygon 万亿稳定币",
          link: "13-polygon-stablecoin-trillion",
        },
        {
          text: "14-越南首张交易所牌照",
          link: "14-vietnam-crypto-license",
        },
        {
          text: "15-Merkle 树最后防线",
          link: "15-merkle-signer-challenge",
        },
      ],
    },
  ],
  "/BigData/": [
    "",
    {
      text: "Hadoop 系列",
      icon: "database",
      prefix: "hadoop-series/",
      collapsible: true,
      children: [
        "hadoop-series-01-what-is-hadoop",
        "hadoop-series-02-hdfs-core-concepts",
        "hadoop-series-03-hdfs-read-write",
        "hadoop-series-04-mapreduce",
        "hadoop-series-05-yarn",
        "hadoop-series-06-hive",
        "hadoop-series-07-kafka-hadoop",
        "hadoop-series-08-hbase",
        "hadoop-series-09-data-warehouse",
        "hadoop-series-10-future",
      ],
    },
    {
      text: "实战与概念",
      icon: "flask",
      prefix: "practice/",
      collapsible: true,
      children: [
        "hadoop-docker-wordcount-demo",
        "lambda-kappa-architecture-concepts",
      ],
    },
  ],
  "/DotNet/": [
    "",
    {
      text: ".NET 并发源码",
      icon: "circle-notch",
      prefix: "threading/",
      collapsible: true,
      children: [
        "threadlocal-vs-asynclocal-deep-dive",
      ],
    },
    {
      text: "ASP.NET Core",
      icon: "code",
      prefix: "aspnetcore/",
      collapsible: true,
      children: [
        "1-kestrel-socket-connection-listener",
        "2-aspnetcore-request-pipeline-debug",
        "3-aspnetcore-10-source-map",
        "4-aspnetcore-10-source-build-retrospective",
      ],
    },
  ],
  "/Java/": [
    "",
    {
      text: "源码调试",
      icon: "code",
      prefix: "source-debug/",
      collapsible: true,
      children: [
        "mybatis-source-debug-setup",
      ],
    },
    {
      text: "Spring Boot",
      icon: "leaf",
      prefix: "springboot/",
      collapsible: true,
      children: [
        "boot-sse-01-principle-and-sseemitter",
        "boot-sse-02-webflux",
      ],
    },
  ],
  "/Windows/": [
    "",
    {
      text: "权限",
      icon: "shield-halved",
      prefix: "permissions/",
      collapsible: true,
      children: [
        "00-index",
        {
          text: "卷一·发明权限",
          icon: "book",
          prefix: "vol1-invent/",
          collapsible: true,
          children: [
            "01-no-permission",
            "02-account",
            "03-sid",
            "04-name-sid-lsa",
            "05-logon-lsa",
            "06-access-token",
            "07-owner",
            "08-permission-bits",
            "09-groups",
            "10-ace-dacl",
            "11-access-check",
            "12-security-descriptor",
            "13-inheritance",
            "14-effective-permissions",
            "15-sacl",
          ],
        },
        {
          text: "卷二·网上的身份",
          icon: "book",
          prefix: "vol2-identity/",
          collapsible: true,
          children: [
            "01-domain-dc",
            "02-kerberos",
            "03-ntlm",
            "04-logon-types",
            "05-spn",
          ],
        },
        {
          text: "卷三·权利与 UAC",
          icon: "book",
          prefix: "vol3-rights-uac/",
          collapsible: true,
          children: [
            "01-rights-uac",
            "02-user-rights",
            "03-uac",
            "04-gpo-rights",
            "05-adminsdholder",
          ],
        },
        {
          text: "卷四·不只是文件",
          icon: "book",
          prefix: "vol4-beyond-files/",
          collapsible: true,
          children: [
            "01-registry",
            "02-services",
            "03-ad-delegation",
          ],
        },
        {
          text: "卷五·排障与设计",
          icon: "book",
          prefix: "vol5-ops/",
          collapsible: true,
          children: [
            "01-share-design",
            "02-effective-access-practice",
            "03-troubleshooting-cases",
          ],
        },
        {
          text: "卷六·用代码改权限",
          icon: "book",
          prefix: "vol6-dotnet/",
          collapsible: true,
          children: [
            "01-identity",
            "02-acl",
            "03-impersonation",
          ],
        },
        {
          text: "附录",
          icon: "book",
          prefix: "appendix/",
          collapsible: true,
          children: [
            "01-map",
            "02-sddl",
            "03-event-ids",
            "04-lab",
            "05-references",
          ],
        },
        {
          text: "卷七·安全防护",
          icon: "folder",
          prefix: "vol7-defense/",
          collapsible: true,
          children: [
            "01-windows-hello",
            "02-credential-guard",
            "03-vbs-hvci",
            "04-app-control",
            "05-bitlocker",
          ],
        },
      ],
    },
    {
      text: "环境搭建",
      icon: "laptop-code",
      prefix: "setup/",
      collapsible: true,
      children: [
        "windows-wsl-docker-hadoop-setup",
        "fix-jekyll-build-on-windows",
      ],
    },
  ],
  "/Tools/": [
    "",
    {
      text: "编码与发布",
      icon: "file-code",
      prefix: "encoding-publish/",
      collapsible: true,
      children: [
        "Utf8_And_Unicode",
        "how-a-local-folder-gets-published-to-github",
      ],
    },
    {
      text: "Git / 代理",
      icon: "network-wired",
      prefix: "git-proxy/",
      collapsible: true,
      children: [
        "git-proxy-internal-repo-fix",
        "clash-verge-tun-mode-git-ssh-fix",
      ],
    },
    {
      text: "其他工具",
      icon: "screwdriver-wrench",
      prefix: "misc/",
      collapsible: true,
      children: [
        "yt-dlp的使用",
      ],
    },
    {
      text: "网络抓包",
      icon: "folder",
      prefix: "tcpdump/",
      collapsible: true,
      children: [
        "tcpdump-classroom-dialogue",
      ],
    },
  ],
  "/English/": [
    "",
    {
      text: "语法",
      icon: "book",
      prefix: "grammar/",
      collapsible: true,
      children: [
        "all-tenses-learn-english",
      ],
    },
    {
      text: "论文生词",
      icon: "language",
      prefix: "vocabulary/",
      collapsible: true,
      children: [
        "eventual-consistency-b1-vocabulary",
      ],
    },
  ],
  "/Notes/": [
    "",
    {
      text: "HAMi",
      icon: "microchip",
      prefix: "hami/",
      collapsible: true,
      children: [
        "Hami",
        "Hami-Learning",
        "Hami-Use",
        "Hami-UseTo-Make-Money",
      ],
    },
    {
      text: "基础概念",
      icon: "lightbulb",
      prefix: "concepts/",
      collapsible: true,
      children: [
        "one-hot",
        "math-jax",
      ],
    },
    {
      text: "项目与工作流",
      icon: "diagram-project",
      prefix: "projects/",
      collapsible: true,
      children: [
        "zero-to-hero-auto-warehouse",
        "project-learning-map",
        "three-blog-skills-for-retrospective-and-publish",
        "wechat-miniprogram-fangxiaotuan-mitm-retrospective",
        "wechat-miniprogram-fangxiaotuan-wmpfdebugger-cdp-runtime",
        "hello-202026",
      ],
    },
    {
      text: "思考",
      icon: "folder",
      prefix: "think/",
      collapsible: true,
      children: [
        "技术专家10问自查清单",
        "博客写作规范",
      ],
    },
    {
      text: "工具",
      icon: "folder",
      prefix: "tools/",
      collapsible: true,
      children: [
        "proxifier",
        "mitmproxy",
        "mitmweb",
        "wechat-mmtls",
        "wmpfdebugger",
        "terminal-beautify",
      ],
    },
  ],
  "/Linux/": [
    "",
    {
      text: "Linux 基础",
      icon: "terminal",
      prefix: "basics/",
      collapsible: true,
      children: [
        "linux-01-nsenter-prerequisites",
        "linux-02-ip-subnet-gateway",
        "linux-03-tcpdump",
        "linux-04-nat",
        "linux-05-netns-iptables",
        "linux-06-bind-mount",
      ],
    },
    {
      text: "Nginx",
      icon: "server",
      prefix: "nginx/",
      collapsible: true,
      children: [
        "nginx-01-what-is-nginx",
        "nginx-02-install-and-control",
        "nginx-03-config-and-request",
        "nginx-04-static-and-vhost",
        "nginx-05-reverse-proxy",
        "nginx-06-load-balancing",
        "nginx-07-https-tls",
        "nginx-08-location-rewrite",
        "nginx-09-cache-gzip",
        "nginx-10-access-limit",
        "nginx-11-logging-debug",
        "nginx-12-performance-checklist",
      ],
    },
    {
      text: "SSH 远程连接",
      icon: "key",
      prefix: "ssh/",
      collapsible: true,
      children: [
        "ssh-01-windows-terminal-ssh-key-login",
        "ssh-02-autodl-vllm-gemma4-deploy",
        "ssh-03-rclone-mount-remote-root-to-windows",
      ],
    },
    {
      text: "负载均衡与高可用",
      icon: "shield-halved",
      prefix: "loadbalancing/",
      collapsible: true,
      children: [
        "loadbalancing-01-keepalived-vip-lvs",
      ],
    },
  ],
  "/云原生/": [
    "",
    {
      text: "云原生基础",
      icon: "seedling",
      prefix: "foundation/",
      collapsible: true,
      children: [
        "foundation-01-云原生",
        "foundation-02-虚拟化技术",
        "foundation-03-云计算",
      ],
    },
    {
      text: "Docker",
      icon: "cube",
      prefix: "docker/",
      collapsible: true,
      children: [
        "docker-00-roadmap",
        "docker-01-what-is-docker",
        "docker-a01-container-runtime-docker",
        "docker-02-container-vs-vm",
        "docker-a02-containerd",
        "docker-03-engine-platform",
        "docker-a03-multi-network-gateway",
        "docker-04-install",
        "docker-05-container-and-image",
        "docker-06-container-commands",
        "docker-07-enter-container",
        "docker-08-image-transfer",
        "docker-09-dockerfile",
        "docker-10-build-advanced",
        "docker-11-buildx-bake",
        "docker-12-harbor",
        "docker-13-harbor-usage",
        "docker-14-data-persistence",
        "docker-15-network",
        "docker-16-compose",
        "docker-17-https-nginx",
        "docker-18-compose-modern",
        "docker-19-tech-foundation",
        "docker-20-namespace",
        "docker-21-cgroups",
        "docker-22-unionfs",
        "docker-23-daemon-runtime",
        "docker-24-process-view",
        "docker-25-container-security",
        "docker-26-rootless",
        "docker-27-logging-monitoring",
        "docker-28-daemon-ops",
        "docker-29-swarm",
        "docker-30-supply-chain",
        "docker-31-engine-api",
        "docker-32-ai-surface",
        "docker-33-trufor-image-packaging",
      ],
    },
    {
      text: "Kubernetes",
      icon: "dharmachakra",
      prefix: "k8s/",
      collapsible: true,
      children: [
        "k8s-00-roadmap",
        "k8s-01-cloud-native",
        "k8s-02-macro-architecture",
        "k8s-03-minikube-runtime",
        "k8s-04-objects-kubectl",
        "k8s-05-pod-workload",
        "k8s-06-deployment-rs",
        "k8s-07-daemon-stateful-job",
        "k8s-08-hpa-cri-crd",
        "k8s-09-service-l4",
        "k8s-10-network-dns",
        "k8s-11-pv-pvc",
        "k8s-12-secret-configmap",
        "k8s-13-ingress-l7",
        "k8s-14-gateway-api",
        "k8s-15-release-strategies",
        "k8s-16-prometheus-hpa",
        "k8s-17-custom-metrics",
        "k8s-18-logging-elk-efk",
        "k8s-19-jvm-in-container",
        "k8s-20-deploy-kubeadm-ha",
        "k8s-21-deploy-methods",
        "k8s-22-os-runtimes",
        "k8s-23-sandbox-runtimes",
        "k8s-24-storage-longhorn-glusterfs",
        "k8s-25-harbor-springcloud",
        "k8s-26-jenkins-canary",
        "k8s-27-advanced-rollout",
        "k8s-28-app-onboarding",
        "k8s-29-advanced-network",
        "k8s-30-service-mesh-istio",
        "k8s-31-keda-monitoring",
        "k8s-32-etcd-listwatch",
        "k8s-33-rbac-security",
        "k8s-34-crd-operator",
        "k8s-35-dra-gpu-scheduling",
      ],
    },
    {
      text: "DevOps / GitOps",
      icon: "gears",
      prefix: "devops/",
      collapsible: true,
      children: [
        "devops-01-what-is-devops",
        "devops-02-gitops",
        "devops-03-ci-basics",
        "devops-04-jenkins-pipeline",
        "devops-05-github-actions",
        "devops-06-sonarqube",
        "devops-07-harbor-ci",
        "devops-08-env-planning",
        "devops-09-argocd-install",
        "devops-10-argocd-ops",
        "devops-11-app-manifests",
        "devops-12-gitlab-ci-argocd",
        "devops-13-github-actions-argocd",
        "devops-14-jenkins-argocd",
        "devops-15-multicluster-rollback",
      ],
    },
    {
      text: "Serverless",
      icon: "cloud",
      prefix: "serverless/",
      collapsible: true,
      children: [
        "serverless-01-使用knative平台环境说明",
        "serverless-02-concepts",
        "serverless-06-knative介绍",
        "serverless-07-knative在云原生应用领域的定位",
        "serverless-08-knative与云原生平台的三个最佳实践",
        "serverless-09-knative-serving",
        "serverless-10-knative-eventing",
        "serverless-11-kn工具安装及应用",
        "serverless-12-knative-eventing组件及应用案例",
        "serverless-13-tekton安装",
        "serverless-14-tekton初体验",
        "serverless-15-构建自定义tag镜像应用案例",
        "serverless-16-tekton流水线中使用workspace应用案例",
        "serverless-17-使用-tekton-sidecar-实现-docker-in-docker-构建",
        "serverless-18-gitlab-触发-tekton-任务构建",
        "serverless-19-使用-tekton-实现自动化流水线",
        "serverless-20-tekton-与-argo-cd-结合实现-gitops",
        "serverless-21-knative-可观测性-使用prometheus与grafana监控",
        "serverless-22-efk",
        "serverless-23-openfaas-函数即服务",
        "serverless-24-云上serverless之aws-lambda",
        "serverless-25-serverless-framework与云上iac工具链",
        "serverless-26-serverless选型对比云上faas-vs-自建k8s",
      ],
    },
    {
      text: "可观测性",
      icon: "eye",
      prefix: "observability/",
      collapsible: true,
      children: [
        "observability-01-如何通过opentelemetry实现云原生应用全链路状态跟踪",
        "observability-02-prometheus安装",
        "observability-03-grafana对接prometheus数据源",
        "observability-04-prometheus告警alertmanager组件",
        "observability-05-prometheus告警媒介-企业微信",
        "observability-06-prometheus告警媒介-钉钉",
        "observability-07-容器化构建prometheus监控系统",
        "observability-08-容器监控方案-cadvisor",
        "observability-09-k8s监控方案-ksm-kube-state-metrics",
        "observability-11-helm部署prometheus及应用",
        "observability-12-如何通过pixie实现kubernetes云原生应用可观测",
        "observability-13-prom-ch1-开篇与学习路径",
        "observability-14-prom-ch2-学习目标",
        "observability-15-prom-ch3-安装与上手",
        "observability-16-prom-ch4-基本概念",
        "observability-17-prom-ch5-node_exporter",
        "observability-18-prom-ch6-PromQL-基础",
        "observability-19-prom-ch7-服务发现与-Relabel",
        "observability-20-prom-ch8-mysqld_exporter",
        "observability-21-prom-ch9-process-exporter",
        "observability-22-prom-ch10-redis-exporter",
        "observability-23-prom-ch11-KafkaZK-JVM-监控",
        "observability-24-prom-ch12-Pushgateway",
        "observability-25-prom-ch13-Alertmanager",
        "observability-26-prom-ch14-K8s-监控复杂度",
        "observability-27-prom-ch15-K8s-监控组件部署",
        "observability-28-prom-ch16-容器与-cAdvisor",
        "observability-29-prom-ch17-kube-state-metrics",
        "observability-30-prom-ch18-APIServer-监控",
        "observability-31-prom-ch19-自定义指标",
        "observability-32-prom-ch20-监控体系综述",
        "observability-33-prom-ch21-etcd-TLS",
        "observability-34-prom-ch22-K8s-服务发现",
        "observability-35-prom-ch23-Relabel-实战",
        "observability-36-prom-ch24-Target-与高基数",
        "observability-37-prom-ch25-高基数与采集端",
        "observability-38-prom-ch26-客户端指标类型",
        "observability-39-prom-ch27-动态分片",
        "observability-40-prom-ch28-分片项目实战",
        "observability-41-prom-ch29-日志转指标",
        "observability-42-prom-ch30-存储与-WAL",
        "observability-43-prom-ch31-压缩算法",
        "observability-44-prom-ch32-TSDB-索引与-Compact",
        "observability-45-prom-ch33-联邦与-Remote",
        "observability-46-prom-ch34-M3DB",
        "observability-47-prom-ch35-Thanos",
        "observability-48-prom-ch36-kube-prometheus",
        "observability-49-prom-ch37-HTTP-API",
        "observability-50-prom-ch38-Range-Query",
        "observability-51-prom-ch39-资源利用率报表",
        "observability-52-prom-ch40-配置与-confd",
        "observability-53-prom-ch41-告警源码",
        "observability-54-prom-ch42-告警高可用",
        "observability-55-prom-ch43-Alertmanager-流水线",
        "observability-56-prom-ch44-综合实战",
        "observability-57-prom-ch0-其他",
      ],
    },
    {
      text: "平台与实战",
      icon: "layer-group",
      prefix: "platform/",
      collapsible: true,
      children: [
        "platform-01-在linux上以all-in-one模式安装kubernetes-kubesphere",
        "platform-02-在kubernetes集群上最小化安装kubesphere",
        "platform-03-kubesphere-3-4-0-抢鲜版",
        "platform-04-kubesphere中集成apisix",
        "platform-05-kubesphere集成本地容器镜像仓库-harbor",
        "platform-06-kubesphere部署三高商城组织架构说明",
        "platform-07-微服务项目-基于kubernetes集群paas云平台-kubesphere部署",
        "platform-08-kubesphere多租户系统应用",
        "platform-09-openeelb部署及应用",
        "platform-10-kubernetes集群中部署服务思路",
        "platform-11-k8s集群中部署服务之应用环境配置",
        "platform-12-k8s集群中部署服务之dockerfile文件准备",
        "platform-13-k8s集群中部署服务之部署描述文件准备",
        "platform-14-k8s集群中部署项目之流水线",
        "platform-15-k8s集群中部署项目之数据库准备",
        "platform-16-k8s集群中流水线部署微服务",
        "platform-17-k8s集群中部署微服务项目前端代理服务-nginx",
        "platform-18-k8s集群中部署微服务vue",
        "platform-19-kubernetes集群公共服务-dns",
        "platform-20-coredns级联本地dns服务器",
        "platform-21-kubernetes集群公共服务-harbor",
        "platform-22-微服务部署前中间件部署",
        "platform-23-严选项目代码获取",
        "platform-24-严选商城项目部署前配置说明",
        "platform-25-严选商城项目部署前配置及数据库导入说明",
        "platform-26-严选项目流水线基础环境准备",
        "platform-27-严选商城项目部署前流水线编写",
        "platform-28-如何使用terraform实现对kubernetes集群中资源对象进行管理",
        "platform-29-如何通过cilium-cluster-mesh实现kubernetes多集群方案",
        "platform-30-kubernetes集群舰队管理-kurator",
        "platform-31-karmada部署及应用",
        "platform-32-kubernetes集群备份与恢复管理利器velero",
        "platform-33-阿里云容器服务-ack",
        "platform-34-k8s-1-22-版本集群部署",
        "platform-35-云原生边缘计算-kubeedge-部署",
      ],
    },
    {
      text: "扩展专题",
      icon: "puzzle-piece",
      prefix: "extend/",
      collapsible: true,
      children: [
        "extend-01-笔记-大数据hdfs分布式文件系统搭建",
        "extend-02-笔记-flink基于kubernetes部署",
        "extend-03-笔记-spark与kubernetes整合",
        "extend-04-基于k8s构建机器学习平台kubeflow",
        "extend-05-基于k8s构建云原生基础设施平台-kubeblocks",
        "extend-06-kubernetes管理虚拟机利器kubevirt",
        "extend-07-windows主机中构建适用于k8s-operator开发环境",
        "extend-08-almalinux-9操作系统",
        "extend-09-kubeadm极速部署kubernetes-1-29版本集群",
        "extend-10-kubernetes-2024-03-更新-kubernetes面试题",
      ],
    },
    {
      text: "Golang",
      icon: "golang",
      prefix: "golang/",
      collapsible: true,
      children: [
        "golang-01-overview",
        "golang-02-gin-parts",
        "golang-03-basics-units",
      ],
    },
    {
      text: "CKA 通过之路",
      icon: "certificate",
      prefix: "cka/",
      collapsible: true,
      children: [
        "cka-00-why-and-plan",
        "cka-01-first-deployment",
        "cka-02-yaml-tree",
        "cka-03-configmap-secret",
        "cka-04-service-endpoints",
        "cka-05-readiness-probe",
        "cka-06-dnat-iptables",
        "cka-07-liveness-crashloopbackoff",
        "cka-08-startup-probe",
        "cka-09-label-selector",
        "cka-10-scheduling",
        "cka-11-tolerations",
        "cka-12-storage",
        "cka-13-configmap-secret",
        "cka-14-rollout",
        "cka-15-job-cronjob",
        "cka-16-requests-limits",
      ],
    },
  ],
  "/中间件/": [
    "",
    {
      text: "RabbitMQ",
      icon: "envelope",
      prefix: "rabbitmq/",
      collapsible: true,
      children: [
        "rabbitmq-01-what-is-mq",
        "rabbitmq-02-install-concepts",
        "rabbitmq-03-programming-model",
        "rabbitmq-04-queue-concepts",
        "rabbitmq-05-messaging-patterns",
        "rabbitmq-06-springboot",
        "rabbitmq-07-queue-types",
        "rabbitmq-08-dlx-delay",
        "rabbitmq-09-sharding",
        "rabbitmq-10-monitor-backup-federation",
        "rabbitmq-11-cluster-ha",
        "rabbitmq-11a-erlang-cookie",
        "rabbitmq-12-classic-backlog-degradation",
        "rabbitmq-13-amqp-and-protocols",
        "rabbitmq-14-networking",
        "rabbitmq-15-security",
        "rabbitmq-16-virtual-hosts",
        "rabbitmq-17-rpc",
        "rabbitmq-18-shovel",
        "rabbitmq-19-plugins",
        "rabbitmq-20-peer-discovery",
        "rabbitmq-21-migration-upgrade",
        "rabbitmq-22-production-checklist",
      ],
    },
    {
      text: "Kafka",
      icon: "diagram-project",
      prefix: "kafka/",
      collapsible: true,
      children: [
        "kafka-01-intro",
        "kafka-02-quickstart",
        "kafka-03-topic-partition-broker",
        "kafka-04-client-flow",
        "kafka-05-client-mechanisms",
        "kafka-06-springboot",
        "kafka-07-zk-controller",
        "kafka-08-leader-hw",
        "kafka-09-log-index",
        "kafka-10-io-offset",
        "kafka-11-extensions",
      ],
    },
    {
      text: "RocketMQ",
      icon: "rocket",
      prefix: "rocketmq/",
      collapsible: true,
      children: [
        "rocketmq-00-roadmap",
        "rocketmq-01-quickstart",
        "rocketmq-02-architecture",
        "rocketmq-03-client-model",
        "rocketmq-04-springboot-tips",
        "rocketmq-05-source-setup",
        "rocketmq-06-send-consume-lb",
        "rocketmq-07-persistence",
        "rocketmq-08-delay-longpolling",
        "rocketmq-09-zerocopy",
        "rocketmq-10-cluster-advanced",
      ],
    },
    {
      text: "MQ 常见问题",
      icon: "circle-question",
      prefix: "faq/",
      collapsible: true,
      children: [
        "mq-faq-01-no-loss",
        "mq-faq-02-common-issues",
      ],
    },
    {
      text: "Redis",
      icon: "database",
      prefix: "redis/",
      collapsible: true,
      children: [
        "redis-00-roadmap",
        "redis-01-install",
        "redis-02-data-structures",
        "redis-03-threading",
        "redis-04-persistence",
        "redis-05-replication-sentinel",
        "redis-06-cluster",
        "redis-07-cache-design",
        "redis-08-stack",
        "redis-09-bottom-string-hash-list",
        "redis-10-bottom-set-zset",
      ],
    },
    {
      text: "ZooKeeper",
      icon: "sitemap",
      prefix: "zookeeper/",
      collapsible: true,
      children: [
        "zk-01-intro",
        "zk-02-client-scenarios",
        "zk-03-distributed-lock",
        "zk-04-leader-election",
        "zk-05-zab",
      ],
    },
    {
      text: "ShardingSphere",
      icon: "table",
      prefix: "shardingsphere/",
      collapsible: true,
      children: [
        "ss-01-intro",
        "ss-02-jdbc-quickstart",
        "ss-03-sharding-strategies",
        "ss-04-encrypt-rw",
        "ss-05-kernel",
        "ss-06-proxy",
        "ss-07-cosid",
      ],
    },
    {
      text: "Elasticsearch",
      icon: "magnifying-glass",
      prefix: "elasticsearch/",
      collapsible: true,
      children: [
        "es-01-overview",
        "es-02-install",
        "es-03-data-concepts",
        "es-04-query-dsl",
        "es-05-relevance-agg",
        "es-06-springboot-search",
        "es-07-pagination-analyzer",
        "es-08-cluster",
        "es-09-production",
        "es-10-elk-sync",
      ],
    },
    {
      text: "Netty",
      icon: "network-wired",
      prefix: "netty/",
      collapsible: true,
      children: [
        "netty-01-tcpip",
        "netty-02-bio-nio",
        "netty-03-epoll",
        "netty-04-components",
        "netty-05-pipeline",
        "netty-06-framework",
        "netty-07-thread-model",
        "netty-08-architecture",
      ],
    },
  ],
  "/并发编程/": [
    "",
    {
      text: "并发基础",
      icon: "book",
      prefix: "basics/",
      collapsible: true,
      children: [
        "juc-01-why-concurrency",
        "juc-02-wait-notify",
        "juc-03-design-patterns",
        "juc-04-jmm",
        "juc-05-cpu-cache",
      ],
    },
    {
      text: "异步编程",
      icon: "clock",
      prefix: "async/",
      collapsible: true,
      children: [
        "juc-06-future",
        "juc-07-completable-future",
        "juc-08-threadlocal",
      ],
    },
    {
      text: "锁与同步",
      icon: "lock",
      prefix: "lock/",
      collapsible: true,
      children: [
        "juc-09-cas",
        "juc-10-atomic",
        "juc-11-synchronized",
        "juc-12-juc-locks",
        "juc-13-aqs-reentrantlock",
        "juc-14-semaphore",
        "juc-15-latch-barrier",
        "striped-lock",
      ],
    },
    {
      text: "并发容器",
      icon: "boxes-stacked",
      prefix: "collections/",
      collapsible: true,
      children: [
        "juc-16-concurrent-collections",
        "juc-17-blocking-queue",
        "juc-18-queue-selection",
      ],
    },
    {
      text: "线程池",
      icon: "gears",
      prefix: "pool/",
      collapsible: true,
      children: [
        "juc-19-thread-pool",
        "juc-20-reject-pitfalls",
        "juc-21-dynamic-params",
        "juc-22-forkjoin",
      ],
    },
    {
      text: "性能扩展",
      icon: "gauge-high",
      prefix: "performance/",
      collapsible: true,
      children: [
        "juc-23-disruptor",
        "juc-24-summary",
      ],
    },
  ],
  "/软件架构/": [
    "",
    {
      text: "入门与动机",
      icon: "book",
      prefix: "ddd-basics/",
      collapsible: true,
      children: [
        "ddd-01-what-is-ddd",
        "ddd-02-scrum-anemic",
        "ddd-03-solid-oo",
      ],
    },
    {
      text: "战略设计",
      icon: "sitemap",
      prefix: "ddd-strategy/",
      collapsible: true,
      children: [
        "ddd-04-concepts-bc",
        "ddd-05-microservice-split",
        "ddd-06-strategic-modeling",
        "ddd-07-ubiquitous-eventstorm",
      ],
    },
    {
      text: "战术与分层",
      icon: "layer-group",
      prefix: "ddd-tactics/",
      collapsible: true,
      children: [
        "ddd-08-layered-models",
        "ddd-09-domain-primitive",
        "ddd-10-hexagonal-new-app",
        "ddd-11-repository",
        "ddd-12-domain-layer",
        "ddd-13-application-interface",
      ],
    },
    {
      text: "落地实践",
      icon: "gears",
      prefix: "ddd-practice/",
      collapsible: true,
      children: [
        "ddd-14-cola-scaffold",
        "ddd-15-acl-summary",
      ],
    },
  ],
  "/性能调优/": [
    "",
    {
      text: "JVM",
      icon: "gears",
      prefix: "jvm/",
      collapsible: true,
      children: [
        "jvm-01-overview",
        "jvm-02-classloader",
        "jvm-03-memory-model",
        "jvm-04-object-allocation",
        "jvm-05-classfile-bytecode",
        "jvm-06-execution-engine",
        "jvm-07-parnew-cms",
        "jvm-08-g1-zgc",
        "jvm-09-tuning-tools",
        "jvm-10-constant-pool",
        "jvm-11-jdk17-features",
        "jvm-12-jdk17-gc",
      ],
    },
    {
      text: "Tomcat",
      icon: "server",
      prefix: "tomcat/",
      collapsible: true,
      children: [
        "tomcat-01-architecture",
        "tomcat-02-thread-tuning",
        "tomcat-03-classloader-hotdeploy",
        "tomcat-04-summary",
      ],
    },
  ],
  "/数据库/": [
    "",
    {
      text: "MySQL",
      icon: "database",
      prefix: "mysql/",
      collapsible: true,
      children: [
        "mysql-01-architecture",
        "mysql-02-index-structure",
        "mysql-03-explain",
        "mysql-04-index-opt-1",
        "mysql-05-index-opt-2",
        "mysql-06-transaction-lock",
        "mysql-07-mvcc-bufferpool",
        "mysql-08-innodb-logs",
        "mysql-09-mysql8-features",
        "mysql-10-replication-ha",
      ],
    },
  ],
  "/分布式/": [
    "",
    {
      text: "学习路线",
      icon: "map",
      prefix: "roadmap/",
      collapsible: true,
      children: [
        "distributed-tx-roadmap",
      ],
    },
    {
      text: "事务地基",
      icon: "database",
      prefix: "tx-basics/",
      collapsible: true,
      children: [
        "tx-basics-01-acid-anomalies",
        "tx-basics-02-isolation-mvcc",
        "tx-basics-03-innodb-logs",
        "tx-basics-04-spring-transaction",
        "tx-basics-05-local-tx-limit",
      ],
    },
    {
      text: "理论与协议",
      icon: "scale-balanced",
      prefix: "theory/",
      collapsible: true,
      children: [
        "theory-01-distributed-reality",
        "theory-02-cap",
        "theory-03-base-spectrum",
        "theory-04-dtp-2pc",
        "theory-05-3pc",
        "theory-06-mysql-xa",
        "theory-07-xa-cost",
      ],
    },
    {
      text: "Seata AT",
      icon: "network-wired",
      prefix: "seata-at/",
      collapsible: true,
      children: [
        "seata-at-01-roles-lifecycle",
        "seata-at-02-deploy-tc",
        "seata-at-03-integrate-app",
        "seata-at-04-two-phase",
        "seata-at-05-isolation",
        "seata-at-06-src-tm",
        "seata-at-07-src-xid",
        "seata-at-08-src-rm",
        "seata-at-09-src-tc",
        "seata-at-10-src-phase2",
      ],
    },
    {
      text: "Seata TCC",
      icon: "handshake",
      prefix: "seata-tcc/",
      collapsible: true,
      children: [
        "seata-tcc-01-try-confirm-cancel",
        "seata-tcc-02-three-issues",
        "seata-tcc-03-fence",
        "seata-tcc-04-source",
      ],
    },
    {
      text: "Saga",
      icon: "diagram-project",
      prefix: "saga/",
      collapsible: true,
      children: [
        "saga-01-theory",
        "saga-02-orchestration-choreography",
        "saga-03-statemachine",
        "saga-04-selection",
      ],
    },
    {
      text: "消息一致性",
      icon: "envelope",
      prefix: "message/",
      collapsible: true,
      children: [
        "message-01-two-inconsistencies",
        "message-02-local-message-table",
        "message-03-rocketmq-tx",
        "message-04-idempotent-consume",
        "message-05-best-effort",
        "message-06-compare",
      ],
    },
    {
      text: "共识算法",
      icon: "vote-yea",
      prefix: "consensus/",
      collapsible: true,
      children: [
        "consensus-01-replication-quorum",
        "consensus-02-basic-paxos",
        "consensus-03-multi-paxos",
        "consensus-04-raft-election",
        "consensus-05-raft-log",
        "consensus-06-raft-safety",
        "consensus-07-etcd-lab",
        "consensus-08-seata-raft",
        "consensus-09-gossip-model",
        "consensus-10-swim-redis",
      ],
    },
    {
      text: "毕业实战",
      icon: "graduation-cap",
      prefix: "capstone/",
      collapsible: true,
      children: [
        "capstone-01-decision-tree",
        "capstone-02-final-project",
        "capstone-03-self-check",
      ],
    },
    {
      text: "Seata（早期系列）",
      icon: "network-wired",
      prefix: "seata/",
      collapsible: true,
      children: [
        "seata-01-distributed-tx-overview",
        "seata-02-at-mode",
        "seata-03-tc-server",
        "seata-04-at-tm-rm",
        "seata-05-tcc-practice",
        "seata-06-tcc-issues",
        "seata-07-tcc-source",
        "seata-08-isolation-interview",
      ],
    },
  ],
  "/微服务/": [
    "",
    {
      text: "Spring Boot",
      icon: "leaf",
      prefix: "springboot/",
      collapsible: true,
      children: [
        "boot-01-handwritten-core",
        "boot-02-startup-source",
        "boot-03-autoconfigure",
      ],
    },
    {
      text: "Spring Cloud Alibaba",
      icon: "cloud",
      prefix: "springcloud/",
      collapsible: true,
      children: [
        "sca-01-microservice-overview",
        "sca-02-practice-summary",
      ],
    },
    {
      text: "Nacos",
      icon: "sitemap",
      prefix: "nacos/",
      collapsible: true,
      children: [
        "nacos-01-architecture",
        "nacos-02-grpc",
        "nacos-03-config-center",
      ],
    },
    {
      text: "Sentinel",
      icon: "shield-halved",
      prefix: "sentinel/",
      collapsible: true,
      children: [
        "sentinel-01-architecture",
      ],
    },
    {
      text: "Seata 内核",
      icon: "database",
      prefix: "seata/",
      collapsible: true,
      children: [
        "seata-kernel-01-source",
      ],
    },
    {
      text: "Spring 扩展",
      icon: "puzzle-piece",
      prefix: "spring-ext/",
      collapsible: true,
      children: [
        "spring-ext-01-extension-points",
      ],
    },
    {
      text: "路线与占位",
      icon: "map",
      prefix: "roadmap/",
      collapsible: true,
      children: [
        "ms-12-roadmap-placeholders",
      ],
    },
  ],
  "/源码剖析/": [
    "",
    {
      text: "Spring 6 源码",
      icon: "leaf",
      prefix: "spring6/",
      collapsible: true,
      children: [
        "s6-01-compile",
        "s6-02-overview",
        "s6-03-components",
        "s6-04-handwritten",
        "s6-05-ioc-load",
        "s6-06-config-class",
        "s6-07-circular-dep",
        "s6-08-async-bean",
        "s6-09-bean-postprocessor",
        "s6-10-aop",
        "s6-11-transaction",
        "s6-12-event",
        "s6-13-extension-points",
        "s6-14-mybatis",
        "s6-15-aot",
        "s6-16-mvc-flow",
        "s6-17-mvc-parent-child",
      ],
    },
    {
      text: "MyBatis",
      icon: "database",
      prefix: "mybatis/",
      collapsible: true,
      children: [
        "mb-01-intro-basic",
        "mb-02-config",
        "mb-03-xml-params-result",
        "mb-04-xml-result-map",
        "mb-05-xml-dynamic-sql",
        "mb-06-xml-cache",
        "mb-07-generator-pagehelper",
        "mb-08-ssm",
        "mb-09-mybatis-plus",
        "mb-18-config-parse",
        "mb-19-sql-exec-flow",
      ],
    },
  ],
  "/微信小程序/": [
    "",
    {
      text: "小程序基础",
      icon: "weixin",
      prefix: "basics/",
      collapsible: true,
      children: [
        "mp-01-what-is-miniprogram",
        "mp-02-first-miniprogram",
        "mp-03-page-files-databinding",
        "mp-04-dual-thread-setdata",
        "mp-05-events",
        "mp-06-routing-page-stack",
        "mp-07-lifecycle",
        "mp-08-wxs",
        "mp-09-builtin-components",
        "mp-10-custom-components",
        "mp-11-api-permissions",
        "mp-12-skyline-glass-easel",
        "mp-13-subpackages-performance",
        "mp-14-publish",
      ],
    },
    {
      text: "小程序实战",
      icon: "list-check",
      prefix: "practice/",
      collapsible: true,
      children: [
        "td-01-create-project",
        "td-02-list-page",
        "td-03-add-toggle",
        "td-04-delete-component",
        "td-05-storage-ship",
      ],
    },
  ],
  "/前端/": [
    "",
    {
      text: "React TodoList 实战",
      icon: "list-check",
      prefix: "react-todolist/",
      collapsible: true,
      children: [
        "web-td-01-what-is-frontend",
        "web-td-02-create-vite-project",
        "web-td-03-types-and-state",
        "web-td-04-build-ui",
        "web-td-05-localstorage",
        "web-td-06-styles",
        "web-td-07-components",
        "web-td-08-run-build",
        "web-td-09-push-github",
        "web-td-10-deploy-pages",
      ],
    },
  ],
  "/亿级规模系统/": [
    "",
    {
      text: "学习总纲",
      icon: "map",
      prefix: "roadmap/",
      collapsible: true,
      children: [
        "scale-00-roadmap",
      ],
    },
    {
      text: "度量与估算",
      icon: "ruler",
      prefix: "metrics/",
      collapsible: true,
      children: [
        "metrics-01-traffic-language",
        "metrics-02-capacity-estimation",
        "metrics-03-message-anatomy",
      ],
    },
    {
      text: "接入层扩展",
      icon: "door-open",
      prefix: "access/",
      collapsible: true,
      children: [
        "access-01-scale-up-out",
        "access-02-load-balancing",
        "access-03-gateway",
        "access-04-thread-model",
        "access-05-benchmark-basics",
      ],
    },
    {
      text: "缓存体系",
      icon: "bolt",
      prefix: "cache/",
      collapsible: true,
      children: [
        "cache-01-db-first-victim",
        "cache-02-read-write-split",
        "cache-03-cache-patterns",
        "cache-04-three-brothers",
        "cache-05-consistency",
        "cache-06-hotkey-multilevel",
      ],
    },
    {
      text: "异步与消息",
      icon: "envelope",
      prefix: "async/",
      collapsible: true,
      children: [
        "async-01-sync-ceiling",
        "async-02-peak-shaving",
        "async-03-storage-model",
        "async-04-order-idempotent",
        "async-05-backlog",
        "async-06-push-pull",
        "async-07-mq-selection",
      ],
    },
    {
      text: "分库分表",
      icon: "table-cells",
      prefix: "sharding/",
      collapsible: true,
      children: [
        "sharding-01-before-split",
        "sharding-02-vertical-split",
        "sharding-03-horizontal-shardkey",
        "sharding-04-global-id",
        "sharding-05-cross-shard",
        "sharding-06-shardingsphere-migration",
      ],
    },
    {
      text: "流量防护",
      icon: "shield-halved",
      prefix: "protection/",
      collapsible: true,
      children: [
        "protection-01-avalanche",
        "protection-02-rate-limit-algorithms",
        "protection-03-cluster-limit",
        "protection-04-circuit-breaking",
        "protection-05-bulkhead-adaptive",
        "protection-06-sentinel",
      ],
    },
    {
      text: "高可用",
      icon: "heart-pulse",
      prefix: "ha/",
      collapsible: true,
      children: [
        "ha-01-nines",
        "ha-02-redundancy-failover",
        "ha-03-middleware-ha",
        "ha-04-multi-idc",
        "ha-05-chaos-drill",
      ],
    },
    {
      text: "亿级场景实战",
      icon: "diagram-project",
      prefix: "scenarios/",
      collapsible: true,
      children: [
        "scenarios-01-im",
        "scenarios-02-feed",
        "scenarios-03-push",
        "scenarios-04-seckill",
      ],
    },
    {
      text: "压测与容量",
      icon: "gauge-high",
      prefix: "pressure/",
      collapsible: true,
      children: [
        "pressure-01-fulllink",
        "pressure-02-shadow",
        "pressure-03-observability",
        "pressure-04-capacity-cost",
      ],
    },
    {
      text: "毕业设计",
      icon: "graduation-cap",
      prefix: "capstone/",
      collapsible: true,
      children: [
        "capstone-01-methodology",
        "capstone-02-final-project",
        "capstone-03-self-check",
      ],
    },
  ],
  "/web3区块链/": [
    "",
    {
      text: "学习路线",
      icon: "map",
      prefix: "roadmap/",
      collapsible: true,
      children: [
        "web3-00-roadmap",
      ],
    },
    {
      text: "地基与密码学",
      icon: "key",
      prefix: "00-foundations/",
      collapsible: true,
      children: [
        "foundations-01-why-blockchain",
        "foundations-02-hash-merkle",
        "foundations-03-keys-signatures",
        "foundations-04-wallets",
        "foundations-05-mini-blockchain",
      ],
    },
    {
      text: "比特币",
      icon: "coins",
      prefix: "01-bitcoin/",
      collapsible: true,
      children: [
        "bitcoin-01-utxo",
        "bitcoin-02-pow",
        "bitcoin-03-script",
        "bitcoin-04-tradeoffs",
      ],
    },
    {
      text: "以太坊核心",
      icon: "microchip",
      prefix: "02-evm/",
      collapsible: true,
      children: [
        "evm-01-accounts",
        "evm-02-transactions",
        "evm-03-evm-gas",
        "evm-04-nodes-rpc",
        "evm-05-storage",
      ],
    },
    {
      text: "Solidity 与 Foundry",
      icon: "code",
      prefix: "03-solidity/",
      collapsible: true,
      children: [
        "solidity-01-foundry-setup",
        "solidity-02-syntax-basics",
        "solidity-03-data-location",
        "solidity-04-mappings-events",
        "solidity-05-oop",
        "solidity-06-payable-eth",
        "solidity-07-testing",
        "solidity-08-deploy-verify",
      ],
    },
    {
      text: "代币标准",
      icon: "gem",
      prefix: "04-tokens/",
      collapsible: true,
      children: [
        "tokens-01-erc20",
        "tokens-02-erc721-1155",
        "tokens-03-erc4626",
        "tokens-04-upgradeable",
        "tokens-05-patterns",
      ],
    },
    {
      text: "DApp 全栈",
      icon: "laptop-code",
      prefix: "05-dapp/",
      collapsible: true,
      children: [
        "dapp-01-viem",
        "dapp-02-wallet-connect",
        "dapp-03-frontend-dapp",
        "dapp-04-graph",
        "dapp-05-storage",
      ],
    },
    {
      text: "安全攻防",
      icon: "shield-halved",
      prefix: "06-security/",
      collapsible: true,
      children: [
        "security-01-threat-model",
        "security-02-reentrancy",
        "security-03-access-control",
        "security-04-arithmetic-oracle",
        "security-05-mev",
        "security-06-tools",
        "security-07-audit-method",
      ],
    },
    {
      text: "DeFi 协议",
      icon: "chart-line",
      prefix: "07-defi/",
      collapsible: true,
      children: [
        "defi-01-landscape",
        "defi-02-amm",
        "defi-03-lending",
        "defi-04-stablecoins",
        "defi-05-oracles-chainlink",
        "defi-06-staking-restaking",
        "defi-07-governance-dao",
        "defi-08-tokenomics",
      ],
    },
    {
      text: "共识与扩容",
      icon: "layer-group",
      prefix: "08-l2/",
      collapsible: true,
      children: [
        "l2-01-pos-consensus",
        "l2-02-scaling-roadmap",
        "l2-03-optimistic-rollup",
        "l2-04-zk-rollup",
        "l2-05-bridges",
        "l2-06-account-abstraction",
      ],
    },
    {
      text: "生态与毕业",
      icon: "graduation-cap",
      prefix: "09-capstone/",
      collapsible: true,
      children: [
        "capstone-01-multichain",
        "capstone-02-rwa",
        "capstone-03-final-project",
        "capstone-04-self-check",
      ],
    },
  ],
  "/工作记录/": [
    "",
    {
      text: "Dump 分析",
      icon: "stethoscope",
      prefix: "dump-analysis/",
      collapsible: true,
      children: [
        "analyze-dotnet-dump-from-zero",
      ],
    },
  ],
  "/tag/": false,
  "/category/": false,
  "/article/": false,
  "/star/": false,
  "/timeline/": false,
});
