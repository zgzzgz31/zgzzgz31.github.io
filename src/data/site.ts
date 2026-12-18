// ==========================================================================
// 静 · JING. 个人博客站点配置中心
// 修改这里的个人信息、社交链接、动态与技能数据，即可全站生效
// ==========================================================================

export const siteMeta = {
  brand: '静 · JING.',
  brandCn: '静',
  brandEn: 'JING.',
  handle: '@jing',
  author: '静',
  siteUrl: 'https://zgzzgz31.github.io',
  role: 'AI 应用开发者 · 计算机技术硕士在读',
  title: '静 · JING. — 安静地写代码、思考与造物',
  description:
    '喧嚣信息流之外的一处数字自留地。记录前端工程、AI 工作流与界面美学笔记，也陈列被反复打磨的开源作品。',
  heroHeadlinePrefix: '静下来，',
  heroHeadlineEmphasis: '写字、思考与造物。',
  heroSubtitle:
    '喧嚣信息流之外的一处数字自留地。这里记录前端工程、AI 工作流与界面美学笔记，也陈列那些被反复打磨的开源作品。',
  email: 'zgzzgz524@gmail.com',
  location: '西安 / Remote',
  copyrightYear: '2026',
  // 个人社交链接（含 GitHub 主页）
  socials: [
    { label: 'Email', handle: 'zgzzgz524@gmail.com', href: 'mailto:zgzzgz524@gmail.com' },
    { label: 'GitHub', handle: '@zgzzgz31', href: 'https://github.com/zgzzgz31' },
    { label: '组件实验室', handle: '/lab', href: '/lab' },
    { label: 'RSS 订阅', handle: '/rss.xml', href: '/rss.xml' },
  ],
};

// Giscus 评论系统配置（推送到 GitHub 并开启 Discussions 后，将 enabled 改为 true 并填入参数）
export const giscusConfig = {
  enabled: false,
  repo: '',
  repoId: '',
  category: 'Announcements',
  categoryId: '',
  mapping: 'pathname',
  lang: 'zh-CN',
};

// 访问量统计配置（部署后默认走免配置 Vercount；本地预览自动切本地计数；也预留自建 KV 接口）
export const analyticsConfig = {
  enabled: true,
  provider: 'vercount' as 'vercount' | 'custom' | 'local',
  vercountEndpoint: 'https://events.vercount.one/api/v2/log',
  // 如需自建 Cloudflare/Vercel KV 接口：将 provider 改为 'custom' 并填入 POST 接口地址
  // 约定请求体：{ url, pathname, isNewUv } -> 返回 { site_pv, site_uv, page_pv } 或 { data: { site_pv, site_uv, page_pv } }
  customEndpoint: '',
  useLocalOnDev: true,
};

// 顶部 20px 黑色跑马灯常驻项目动态（最新文章由 Navbar 在构建期自动前置注入）
export const tickerItems = [
  { handle: '@zgzzgz31', action: '开源项目', target: 'ecommerce-aftersales-agent（电商售后 Agent & RAG）', time: 'GitHub' },
  { handle: '@voice-guard', action: '语音链路', target: 'ECAPA-TDNN 声纹核验与流式 ASR 延迟 <1s', time: 'Voice AI' },
  { handle: '@eval-flywheel', action: '评测套件', target: '五桶分层评测集与 ONNX 17 类主题归因', time: 'Eval' },
  { handle: '@jing', action: '更新 /now', target: '专注可控 Agent 编排、混合 RAG 与静心博客排版', time: '2026.12' },
  { handle: '@jing', action: '组件实验室', target: '4 个可上手把玩的 AI 与微交互活体演示', time: '/lab' },
];

// Hero 下方的主题/技术栈 Marquee（点击可高亮下方情绪板卡片）
export const techMarquee = [
  { id: 'rag-agent', label: 'LangGraph', category: '状态机编排' },
  { id: 'rag-agent', label: 'RAG / Milvus', category: '混合检索' },
  { id: 'voice-control', label: 'Voice AI', category: '语音交互' },
  { id: 'eval-bench', label: 'LoRA / ONNX', category: '微调轻量化' },
  { id: 'eval-bench', label: 'Eval & Langfuse', category: '可观测评测' },
  { id: 'rag-agent', label: 'FastAPI / SSE', category: '流式服务' },
  { id: 'jing-web', label: 'Astro & TypeScript', category: '前端架构' },
  { id: 'jing-web', label: 'CSS Motion', category: '交互美学' },
];

// 工程原则与思考轮播（对应 plnty.app Testimonials 区块）
export const notesCarousel = [
  {
    index: '01',
    author: '静 · 工程信条 #01',
    avatarText: '01',
    quote:
      '好的技术博客不该只是 API 的搬运工，而是一份“可复现的思考现场”——写清踩过的坑、权衡过的取舍，以及最终为什么选择现在这个方案。',
    metrics: [
      { value: '9 篇', label: '围绕 Agent、RAG 与前端的原创拆解' },
      { value: '4 个', label: '从零梳理的代表工程与实验作品' },
    ],
  },
  {
    index: '02',
    author: '静 · 交互直觉 #02',
    avatarText: '02',
    quote:
      '数字界面同样需要物理世界的触感。一个恰到好处的 280ms 弹簧回弹、一条有生命力的波浪下划线，能让冷冰冰的工具变成令人愿意反复打开的工作台。',
    metrics: [
      { value: '60fps', label: '所有动效严格只触及复合层' },
      { value: '0 框架', label: '零重型前端依赖，静态直出加载' },
    ],
  },
  {
    index: '03',
    author: '静 · AI 协作 #03',
    avatarText: '03',
    quote:
      '与其把大模型塞进一个无穷无尽的聊天框，不如把它拆解成“画布上的专用工具”：输入结构化、输出可验证、每一步都能被人类随时接管与微调。',
    metrics: [
      { value: '95.3%', label: '混合检索实测 Recall@5 召回率' },
      { value: '100%', label: '五桶基准集未知问题拒答准确率' },
    ],
  },
  {
    index: '04',
    author: '静 · 长期主义 #04',
    avatarText: '04',
    quote:
      '个人网站是互联网上最后一块真正属于自己的自留地。用纯文本 Markdown 沉淀文章，用最克制的依赖构建前端，十年后依然能干净地打开阅读。',
    metrics: [
      { value: '100%', label: '本地 Markdown 与纯文本内容所有权' },
      { value: '97.25%', label: 'RoBERTa 17 类主题分类 Micro-F1' },
    ],
  },
  {
    index: '05',
    author: '静 · 造物哲学 #05',
    avatarText: '05',
    quote:
      '先做出一个“自己每天都会用”的粗粝原型，再在真实使用的摩擦里打磨它的边缘。完成比完美重要，但保持审美的克制永远不嫌多。',
    metrics: [
      { value: '<1.0s', label: '流式语音链路端到端响应目标' },
      { value: '23 页', label: '全站静态构建直出，耗时不到 2 秒' },
    ],
  },
];

// 暗色交互技能星图
export interface SkillNode {
  id: string;
  name: string;
  category: 'Agent & LLM' | 'RAG & 微调' | '语音 & ML' | '工程交付' | 'Web 交互';
  level: string;
  note: string;
  blogCategory: string;
  x: number;
  y: number;
  color: string;
}

export const skillGalaxy: SkillNode[] = [
  {
    id: 'langgraph',
    name: 'LangGraph & MCP',
    category: 'Agent & LLM',
    level: '核心编排',
    note: '确定性分流状态机、MCP 工具接入与两级拒答幻觉治理。',
    blogCategory: 'AI 应用',
    x: 24,
    y: 28,
    color: '#8e86cc',
  },
  {
    id: 'eval',
    name: 'Langfuse & Eval',
    category: 'Agent & LLM',
    level: '可观测闭环',
    note: '分层评估集、三入口数据飞轮与全链路调用追踪。',
    blogCategory: 'AI 应用',
    x: 47,
    y: 22,
    color: '#b89c52',
  },
  {
    id: 'rag',
    name: 'Hybrid RAG & Milvus',
    category: 'RAG & 微调',
    level: '主力实践',
    note: 'BGE-M3 + BM25 混合召回、RRF 融合与 Reranker 精排链路。',
    blogCategory: 'AI 应用',
    x: 68,
    y: 30,
    color: '#c97859',
  },
  {
    id: 'lora',
    name: 'PyTorch / LoRA / ONNX',
    category: 'RAG & 微调',
    level: '微调与轻量化',
    note: 'Qwen / RoBERTa 领域微调、阈值定标与 ONNX 轻量推理部署。',
    blogCategory: 'AI 应用',
    x: 52,
    y: 50,
    color: '#8e86cc',
  },
  {
    id: 'voice',
    name: 'ASR & 声纹鉴权',
    category: '语音 & ML',
    level: '研究方向',
    note: '16kHz 流式音频推流、Silero-VAD 热词识别与 ECAPA-TDNN 声纹核验。',
    blogCategory: '系统架构',
    x: 24,
    y: 58,
    color: '#6c98c2',
  },
  {
    id: 'ml',
    name: 'Scikit-learn & 特征工程',
    category: '语音 & ML',
    level: '建模闭环',
    note: '不平衡样本处理（SMOTE）、交叉验证调优与模型特征归因。',
    blogCategory: 'AI 应用',
    x: 38,
    y: 74,
    color: '#b89c52',
  },
  {
    id: 'fastapi',
    name: 'Python / FastAPI / SSE',
    category: '工程交付',
    level: '服务端主力',
    note: '异步流式接口、WebSocket 实时通信、MySQL 与 Docker 容器化交付。',
    blogCategory: '系统架构',
    x: 72,
    y: 66,
    color: '#c97859',
  },
  {
    id: 'astro',
    name: 'Astro & TypeScript',
    category: 'Web 交互',
    level: '博客与作品栈',
    note: '零框架内容层、严格 Schema 建模与轻量前端原型构建。',
    blogCategory: '前端工程',
    x: 82,
    y: 44,
    color: '#6c98c2',
  },
  {
    id: 'motion',
    name: 'CSS Motion & Squircle',
    category: 'Web 交互',
    level: '交互审美',
    note: '超椭圆令牌、物理弹簧缓动与克制的阅读排版微交互。',
    blogCategory: '前端工程',
    x: 16,
    y: 42,
    color: '#9e9a90',
  },
];

// /about 页面经历时间线
export const timeline = [
  {
    period: '2025 — 至今',
    title: '计算机技术硕士在读 · 西安',
    detail: '围绕可控 Agent 编排、RAG 混合检索与强噪场景语音交互展开研究与工程实践，探索「确定性流程 + 大模型判断」的边界。',
    tag: 'Research & AI',
  },
  {
    period: '2024',
    title: '机器学习与数据工程实践',
    detail: '经历从真实数据清洗、特征构造、样本不平衡建模到在线服务交付的完整闭环，建立起以评测指标驱动迭代的工程习惯。',
    tag: 'ML Engineering',
  },
  {
    period: '2021 — 2025',
    title: '软件工程本科 · 打牢工程底座',
    detail: '系统学习数据结构、算法、后端工程与计算机基础，也从那时起习惯把零散思考整理为可复盘的技术笔记。',
    tag: 'Foundation',
  },
];

export const aboutFocusTags = [
  '可控 Agent',
  'RAG 混合检索',
  '语音交互',
  '模型微调与轻量化',
];

export const aboutPhilosophy = [
  {
    num: '01',
    title: '先做确定性，再交给智能',
    detail: '真正可靠的 AI 系统，把检索、校验和必经步骤交给清晰的状态机，把理解与表达留给模型，减少不可控的“黑盒赌博”。',
  },
  {
    num: '02',
    title: '用评测与飞轮说话',
    detail: '与其凭感觉反复改 Prompt，不如建立可量化的评测集、置信度闸门与数据闭环，让每一次迭代都有据可查。',
  },
  {
    num: '03',
    title: '喧嚣之外，安静造物',
    detail: '新模型与新框架每天都在刷屏，这里不追热点、不堆术语，只安静地记录踩过的坑、跑通的链路和自己真正会用的作品。',
  },
];

export const aboutCapabilities = [
  {
    title: 'Agent & 大模型应用',
    accent: 'purple' as const,
    color: '#6e67a8',
    detail: '多意图状态机编排、分层上下文管理、证据置信度与幻觉治理，以及全链路可观测评估。',
    stack: ['LangGraph', 'LangChain', 'MCP', 'Langfuse', 'Prompt Eval'],
  },
  {
    title: 'RAG 检索与模型轻量化',
    accent: 'orange' as const,
    color: '#b85d3b',
    detail: '语义与关键词混合召回、RRF 融合精排、知识库数据飞轮，以及预训练模型的 LoRA 微调与轻量化部署。',
    stack: ['BGE-M3 / BM25', 'Reranker', 'Milvus', 'PyTorch', 'LoRA / ONNX'],
  },
  {
    title: '语音交互 & 机器学习',
    accent: 'blue' as const,
    color: '#537da6',
    detail: '端到端实时流式语音链路、声纹身份核验，以及传统分类建模、不平衡样本处理与特征归因。',
    stack: ['Web Audio / WS', 'ASR & 声纹', 'Scikit-learn', '特征工程', '模型归因'],
  },
  {
    title: '服务端与交互工程',
    accent: 'yellow' as const,
    color: '#b29349',
    detail: '面向真实场景的异步流式服务接口、容器化交付，以及克制且具物理触感的轻量 Web 界面。',
    stack: ['Python', 'FastAPI / SSE', 'Docker', 'MySQL', 'Web UI'],
  },
];

// /now 页面便利贴内容与元信息
export const nowMeta = {
  updated: '2026.12',
  summary: '可控 Agent 与 RAG · 博客精修 · 读《设计心理学》',
};

export const nowItems = [
  {
    title: '打磨可控 Agent 与混合 RAG',
    body: '继续优化 8→6 混合状态机与两级拒答门控，把长尾问题沉淀进可自动归因的数据飞轮。',
    color: 'orange' as const,
    tilt: '-1.2deg',
    tag: '主线工程',
  },
  {
    title: '抛光「静 · JING.」博客',
    body: '重构为日系建筑杂志极简风，以纯粹留白、旅途钴蓝与低饱和色块打造安静的长文阅读空间。',
    color: 'purple' as const,
    tilt: '1deg',
    tag: '站点建设',
  },
  {
    title: '研究强噪语音交互与控屏',
    body: '探索实时流式语音、声纹双重核验与领域微调小模型在安全指令下发中的稳定性边界。',
    color: 'blue' as const,
    tilt: '-0.8deg',
    tag: '课题研究',
  },
  {
    title: '最近在读与输入',
    body: '重读《The Design of Everyday Things》，同时整理几篇关于 RAG 评测与 LangGraph 编排的长文笔记。',
    color: 'yellow' as const,
    tilt: '1.2deg',
    tag: '阅读与沉淀',
  },
];

export const nowFocusColumns = {
  doing: [
    '每周打磨一篇有完整代码与评测思考的技术笔记',
    '用五桶分层测试集压实 Agent 拒答与召回边界',
    '精简博客组件，保持零重型前端框架的轻快交付',
  ],
  avoiding: [
    '不为了追新框架热点而盲目重构手头稳定的工具链',
    '不把没有评测基线验证的提示词直接推入主流程',
    '不在个人博客里堆砌花哨弹窗与高饱和霓虹配色',
  ],
};

// /uses 页面工具清单
export const usesGroups = [
  {
    title: 'AI 与模型开发',
    subtitle: '从检索编排、模型微调到离线评测的主力栈',
    items: [
      { name: 'Python + PyTorch', tag: 'CORE', desc: '日常算法实验、LoRA 微调与推理管线构建的基础环境。' },
      { name: 'LangGraph + Langfuse', tag: 'AGENT', desc: '确定性状态机编排与全链路可观测追踪。' },
      { name: 'Milvus + BGE-M3 / Reranker', tag: 'RAG', desc: '语义向量与 BM25 混合召回及精排底座。' },
      { name: 'ONNX Runtime', tag: 'DEPLOY', desc: '将轻量微调分类模型导出并低延迟部署到业务旁路。' },
    ],
  },
  {
    title: '编码与工程环境',
    subtitle: '保持轻快、可控、少分心的日常工作台',
    items: [
      { name: 'FastAPI + SSE / WebSocket', tag: 'BACKEND', desc: '流式文本与 16kHz 实时音频推流服务接口。' },
      { name: 'VS Code + JetBrains Mono', tag: 'EDITOR', desc: '搭配低对比暖暗主题与 Vim 键位保持专注编码。' },
      { name: 'Docker + Conda + Git', tag: 'INFRA', desc: '环境隔离、镜像打包与多版本分支管理。' },
      { name: 'Astro 7.5 + TypeScript', tag: 'WEB', desc: '个人博客与轻量交互实验室的零冗余前端栈。' },
    ],
  },
  {
    title: '写作、检索与思考',
    subtitle: '从灵感碎片到正式长文归档',
    items: [
      { name: 'Markdown + 本地 Git', tag: 'WRITING', desc: '所有长文与项目拆解均以纯文本管理，长期可控。' },
      { name: 'Figma', tag: 'DESIGN', desc: '梳理网格比例、草拟交互状态与界面微调。' },
      { name: 'MySQL + SQLite', tag: 'DATA', desc: '分别承担业务持久化与本地轻量评测记录存储。' },
      { name: 'RSS 阅读器', tag: 'READING', desc: '绕开推荐算法，安静订阅并阅读独立创作者博客。' },
    ],
  },
];

// /friends 页面：常读技术博客推荐与友链交换
export const friendsList = [
  {
    name: "Lil'Log",
    handle: '@lilianweng',
    url: 'https://lilianweng.github.io/',
    desc: 'Lilian Weng 的深度学习与 Agent 长文博客，覆盖 LLM Agents、RAG 检索与幻觉治理的经典参考。',
    tag: 'AI / Agents',
  },
  {
    name: "Simon Willison's Weblog",
    handle: '@simonw',
    url: 'https://simonwillison.net/',
    desc: '持续追踪大模型工程实践、工具链设计与实用 AI 原型开发的独立开发者日志。',
    tag: 'LLM Engineering',
  },
  {
    name: 'Josh W. Comeau',
    handle: '@joshwcomeau',
    url: 'https://www.joshwcomeau.com/',
    desc: '把 CSS 布局原理、弹簧物理动效与交互微细节讲得极其通透的交互式前端博客。',
    tag: 'CSS & Motion',
  },
  {
    name: 'Astro Blog',
    handle: '@astrodotbuild',
    url: 'https://astro.build/blog/',
    desc: '聚焦内容驱动架构、零运行时开销与现代 Web 标准演进的官方工程专栏。',
    tag: 'Web Architecture',
  },
];
