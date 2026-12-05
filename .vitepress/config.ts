import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import taskLists from 'markdown-it-task-lists'

export default defineConfig({
  title: "Matrix Dream",
  description: "记录走向梦想的旅程",
  lang: "zh-CN",
  base: '/',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
  ],
  sitemap: {
    hostname: 'https://godream.show'
  },
  lastUpdated: true,
  ignoreDeadLinks: true,
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '知识管理和学习', link: '/01-知识管理' },
      { text: '项目', link: '/projects' },
      {
        text: '更多',
        items: [
          { text: '年度总结', link: '/02-年度总结' },
          { text: '探索世界与未来', link: '/03-探索世界' },
          { text: '资源库', link: '/04-资源库' },
          { text: '个人简历', link: '/about' },
        ],
      },
    ],
    sidebar: {
      '/01-知识管理/': [{
        text: '知识管理和学习',
        items: [
          { text: '快速开始', link: '/01-知识管理/快速开始' },
          { text: 'claude', collapsed: false, items: [{ text: 'cc_api_setting', link: '/01-知识管理/01_claude/cc_api_setting' }] },
          { text: '思想感悟', collapsed: false, items: [
            { text: '思想感悟', link: '/01-知识管理/01_思想感悟' },
            { text: '项目管理', collapsed: false, items: [
              { text: '浅谈项目与项目管理岗位', link: '/01-知识管理/01_思想感悟/02_项目管理/002_浅谈项目与项目管理岗位' }
            ]}
          ]},
          { text: '专题学习', link: '/01-知识管理/04_专题学习/', collapsed: false, items: [
            { text: 'AI 工业革命学习路线图', link: '/01-知识管理/04_专题学习/AI工业革命学习路线图' },
            { text: '哲学与自我', link: '/01-知识管理/04_专题学习/01_哲学与自我/' },
            { text: '产品与商业', link: '/01-知识管理/04_专题学习/02_产品与商业/', collapsed: false, items: [
              { text: '技术革命、资本与生产率', link: '/01-知识管理/04_专题学习/02_产品与商业/技术革命资本与生产率' },
              { text: 'Anthropic 公司与 AI 革命研究', link: '/01-知识管理/04_专题学习/02_产品与商业/Anthropic公司与AI革命研究' }
            ]},
            { text: '历史与社会', link: '/01-知识管理/04_专题学习/03_历史与社会/', collapsed: false, items: [
              { text: '工业革命与技术发展史', link: '/01-知识管理/04_专题学习/03_历史与社会/工业革命与技术发展史' }
            ]}
          ]},
          { text: 'Agent 研究', link: '/01-知识管理/02_Agent研究/', collapsed: false, items: [
            { text: 'AI 能力与产业数据', link: '/01-知识管理/02_Agent研究/AI能力与产业数据' }
          ]},
          { text: '数据处理流程', link: '/01-知识管理/03_数据处理流程/' }
        ]
      }],
      '/02-年度总结/': [{
        text: '年度总结',
        items: [
          { text: '年度总结', link: '/02-年度总结' },
          { text: '致逝去的2023', link: '/02-年度总结/致逝去的2023' },
          { text: '致逝去的2024', link: '/02-年度总结/致逝去的2024' }
        ]
      }],
      '/03-探索世界/': [{
        text: '探索世界与未来',
        items: [
          { text: '探索世界与未来', link: '/03-探索世界' },
          { text: '读书笔记', link: '/03-探索世界/01_读书笔记' },
          { text: '旅行', link: '/03-探索世界/02_旅行' },
          { text: '体验', link: '/03-探索世界/03_体验' }
        ]
      }],
      '/04-资源库/': [{
        text: '资源库',
        items: [
          { text: '人工智能', link: '/04-资源库/01_人工智能' },
          { text: '编程开发', link: '/04-资源库/02_编程开发' },
          { text: '创意设计', link: '/04-资源库/03_创意设计' },
          { text: '效率工具', link: '/04-资源库/04_效率工具' },
          { text: '学术资讯', link: '/04-资源库/05_学术资讯' },
          { text: '生活娱乐', link: '/04-资源库/06_生活娱乐' },
          { text: 'Linux 软件清单', link: '/04-资源库/Linux软件清单' },
          { text: 'Win 必备软件清单', link: '/04-资源库/win必备软件清单' }
        ]
      }],
      '/05-Agent研究/': [{
        text: '知识管理和学习',
        items: [
          { text: '栏目首页', link: '/01-知识管理' },
          { text: 'Agent 研究', link: '/01-知识管理/02_Agent研究/' },
          { text: '数据处理流程', link: '/01-知识管理/03_数据处理流程/' }
        ]
      }]
    },
    search: { provider: 'local' },
    editLink: { pattern: 'https://github.com/HachGo/BLog/edit/main/:path', text: '在 GitHub 上编辑此页' },
    docFooter: { prev: '上一页', next: '下一页' },
    outline: { level: 'deep', label: '目录' }
  },

  markdown: {
    config(md) {
      md.use(taskLists, { label: true })
    },
    theme: 'dracula',
    lineNumbers: true,
    math: { inline: ['$', '\\('], block: ['$$', '\\]', 'beginollars', 'endollars'] },
    container: { tip: '提示', warning: '注意', danger: '警告', info: '信息', details: '详情' }
  },

  async buildEnd(siteConfig) {
    const pages = siteConfig.pages
    let llmsIndexContent = `# Matrix Dream - AI Knowledge Base\n\n> 记录走向梦想的旅程。这是提供给 AI Agent 阅读的专属索引文件。\n\n## 站点目录 (Pages)\n`
    let llmsFullContent = `# Matrix Dream - Full Knowledge Base\n\n`

    for (const page of pages) {
      if (page.endsWith('.md')) {
        const mdPath = path.join(siteConfig.srcDir, page)
        try {
          const content = fs.readFileSync(mdPath, 'utf-8')
          // Remove frontmatter for cleaner AI reading
          const cleanContent = content.replace(/^---[\s\S]*?---\n/, '').trim()
          const url = `https://godream.show/${page.replace(/\.md$/, '.html')}`

          llmsIndexContent += `- [${page}](${url})\n`
          llmsFullContent += `\n\n---\n## File: ${page}\nURL: ${url}\n\n${cleanContent}\n`
        } catch (e) {
          console.error(`Error reading ${page}:`, e)
        }
      }
    }

    const distDir = siteConfig.outDir
    fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsIndexContent)
    fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullContent)
    console.log('🤖 AI-friendly llms.txt and llms-full.txt generated successfully.')
  }
})
