/** 项目的来源：GitHub 开源仓库、不在 GitHub 上的独立作品、其他平台上的作品。 */
export type ProjectSource = 'github' | 'self' | 'other'

/** 项目所处的状态，决定卡片上的拉丁文与中文状态标签。 */
export type ProjectStatus = 'dev' | 'beta' | 'rc' | 'live' | 'archived' | 'notes'

export interface Project {
  /** 项目名称。 */
  title: string
  /** 所属类别，例如「AI 应用」「网站」「学习记录」。 */
  category: string
  /** 形态，例如「App + Web」「桌面应用」「CLI / TUI」。 */
  kind: string
  /** 一句话说明，建议 40 字以内。 */
  description: string
  /** 技术栈标签。 */
  tags: string[]
  status: ProjectStatus
  /** 状态旁的补充说明，可选，例如「每日更新」「2 ★」；不填则显示状态的默认中文。 */
  statusNote?: string
  /** 用于时间线分组的年份（建议填最近一次更新的年份）。 */
  year: number
  /** 来源标签；手动添加 GitHub 以外的作品时填 'other'。 */
  source: ProjectSource
  /** 代码仓库地址，可选。 */
  repository?: string
  /** 在线地址或下载地址，可选。 */
  website?: string
}

/**
 * 项目页时间线的数据源。
 *
 * - 页面按 year 从新到旧分组，同一年内保持下面的书写顺序。
 * - 罗马数字编号按页面上的显示顺序自动生成。
 * - 新增项目只要按结构加一项；不在 GitHub 上的作品把 source 设为 'other'（其他平台）或 'self'（独立作品）。
 */
export const projects: Project[] = [
  {
    title: 'Flowday',
    category: 'AI 应用',
    kind: 'App + Web',
    description: '一句话建任务的 AI 待办：会听、会排、会记，Android 与 Web 同步。',
    tags: ['FastAPI', 'React', 'Expo', 'DeepSeek'],
    status: 'beta',
    statusNote: '内测准备',
    year: 2026,
    source: 'self',
  },
  {
    title: '世界雷达',
    category: 'AI 应用',
    kind: '资讯站',
    description: '每天 06:00 自动抓取 AI、国际、市场与深度阅读，生成中英双语简报。',
    tags: ['Python', 'Hugo', 'DeepSeek', 'GitHub Actions'],
    status: 'live',
    statusNote: '每日更新',
    year: 2026,
    source: 'github',
    repository: 'https://github.com/HachGo/news_auto',
    website: 'https://hachgo.github.io/news_auto/',
  },
  {
    title: 'Jober',
    category: 'AI 应用',
    kind: '桌面应用',
    description: 'Windows 桌面 AI 助手：汇总校招岗位，记住你的规则，按岗位改简历。',
    tags: ['Tauri', 'React', 'FastAPI'],
    status: 'dev',
    year: 2026,
    source: 'github',
    repository: 'https://github.com/HachGo/Jober',
  },
  {
    title: 'todo_cli',
    category: 'AI 应用',
    kind: 'CLI / TUI',
    description: '本地优先、AI 就绪的终端待办，SQLite 存储，可接 OpenAI 兼容 Agent。',
    tags: ['TypeScript', 'SQLite', 'TUI'],
    status: 'rc',
    year: 2026,
    source: 'github',
    repository: 'https://github.com/HachGo/todo_cli',
  },
  {
    title: 'Matrix Dream',
    category: '网站',
    kind: '知识库',
    description: '基于 Obsidian 与 VitePress 的个人知识库，就是你正在看的这个站。',
    tags: ['VitePress', 'Vue', 'Obsidian'],
    status: 'live',
    statusNote: '持续写作',
    year: 2026,
    source: 'github',
    repository: 'https://github.com/HachGo/BLog',
    website: 'https://godream.show',
  },
  {
    title: 'Linux-Lab',
    category: '学习记录',
    kind: '笔记',
    description: '走向 Linux 极客的过程记录，分享给初学者，少走一些弯路。',
    tags: ['Linux', 'Shell'],
    status: 'notes',
    statusNote: '2 ★',
    year: 2026,
    source: 'github',
    repository: 'https://github.com/HachGo/Linux-Lab',
  },
  {
    title: 'lifecount',
    category: '网站',
    kind: '小工具',
    description: '算一算人生还剩多少时间，提醒自己珍惜时间、去做热爱的事。',
    tags: ['JavaScript'],
    status: 'live',
    year: 2025,
    source: 'github',
    repository: 'https://github.com/HachGo/lifecount',
    website: 'https://godream.show/lifecount/',
  },
  {
    title: '同学地图',
    category: '网站',
    kind: '小工具',
    description: '把同学们所在的城市标在一张地图上。',
    tags: ['JavaScript', '地图'],
    status: 'archived',
    statusNote: '早期作品',
    year: 2025,
    source: 'github',
    repository: 'https://github.com/HachGo/map_classmate',
  },
]
