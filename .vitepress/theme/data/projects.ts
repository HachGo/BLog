export interface Project {
  title: string
  category: string
  description: string
  tags: string[]
  /** 卡片右上角的状态标记，例如 LIVE、BETA。 */
  status?: string
  /** 代码仓库地址，可选（私有项目可不填）。 */
  repository?: string
  /** 在线地址，可选。 */
  website?: string
}

export interface ProjectHighlight {
  title: string
  description: string
}

export interface ProjectStage {
  /** 单字代号，例如「源」。 */
  mark: string
  name: string
  state: 'done' | 'current' | 'upcoming'
  stateLabel: string
}

export interface FeaturedProject {
  title: string
  tagline: string
  description: string
  badges: string[]
  highlights: ProjectHighlight[]
  stages: ProjectStage[]
  stack: string[]
  website?: string
  download?: string
  repository?: string
}

/**
 * 项目页顶部的精选项目。
 *
 * 填好 website / download / repository 后，对应按钮会自动出现；留空则不显示。
 */
export const featuredProject: FeaturedProject = {
  title: 'Flowday',
  tagline: '用一句话管好今天：\n会听、会排、会记的 AI 待办。',
  description:
    '对 AI 说一句「明天下午写周报」，它就建好任务、定好日期；删除和批量整理前，先等你点确认。Android App 与 Web 端同步，语音、对话、日历一处搞定。',
  badges: ['v0.1.20 · Android + Web', '阶段 2 · 溪 Brook 内测准备'],
  highlights: [
    { title: '对话即操作', description: 'AgentLoop 多轮调用任务工具，危险操作需确认' },
    { title: '语音输入', description: '按住说话，语音识别后直接交给 AI' },
    { title: 'AI 长期记忆', description: '记住你的偏好，换对话也遵守，可随时撤销' },
    { title: '随缘刷', description: '摇一摇抽一件不急的事，不想做就再换' },
  ],
  stages: [
    { mark: '源', name: 'Source · 功能开发', state: 'done', stateLabel: '已完成' },
    { mark: '溪', name: 'Brook · 真机自测', state: 'current', stateLabel: '进行中' },
    { mark: '川', name: 'Stream · 10 人内测', state: 'upcoming', stateLabel: '待开始' },
    { mark: '江', name: 'River · 30 人内测', state: 'upcoming', stateLabel: '待开始' },
    { mark: '海', name: 'Ocean · 公开测试', state: 'upcoming', stateLabel: '规划中' },
  ],
  stack: ['FastAPI', 'PostgreSQL + pgvector', 'React', 'Expo', 'DeepSeek', 'Docker'],
  // website: 'https://Flowday 官网地址',
  // download: 'https://Android 安装包地址',
}

/**
 * 项目页「全部项目」的数据源。
 *
 * 新项目按下面的结构添加即可自动出现在页面中。repository 与 website 均可选。
 */
export const projects: Project[] = [
  {
    title: 'Flowday',
    category: 'AI 待办 · App + Web',
    description: 'AI 原生任务管理：对话建任务、语音输入、长期记忆与周日历，Android 与 Web 同步。',
    tags: ['FastAPI', 'React', 'Expo'],
    status: 'BETA',
  },
  {
    title: 'BLog',
    category: '个人知识库',
    description: '基于 Obsidian 与 VitePress 构建的个人知识管理网站，沉淀学习、工作与探索过程中的长期记录。',
    tags: ['VitePress', 'Vue', 'Obsidian'],
    status: 'LIVE',
    repository: 'https://github.com/HachGo/BLog',
    website: 'https://godream.show',
  },
]
