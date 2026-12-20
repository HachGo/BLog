<script setup lang="ts">
import { computed } from 'vue'
import { projects, type ProjectSource, type ProjectStatus } from '../data/projects'

const ROMAN: [number, string][] = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
]

function toRoman(value: number): string {
  let rest = value
  let out = ''
  for (const [n, s] of ROMAN) {
    while (rest >= n) {
      out += s
      rest -= n
    }
  }
  return out
}

const STATUS: Record<ProjectStatus, { latin: string; label: string }> = {
  dev: { latin: 'IN FABRICA', label: '开发中' },
  beta: { latin: 'PROBATIO', label: '内测中' },
  rc: { latin: 'CANDIDATUS', label: '候选版' },
  live: { latin: 'VIVIT', label: '已上线' },
  archived: { latin: 'PERACTUM', label: '已归档' },
  notes: { latin: 'COMMENTARII', label: '笔记' },
}

const SOURCE: Record<ProjectSource, { label: string; hint: string }> = {
  github: { label: 'GitHub', hint: '开源仓库' },
  self: { label: '独立作品', hint: '不在 GitHub' },
  other: { label: '其他平台', hint: '在别处发布' },
}

type Item = { project: (typeof projects)[number]; numeral: string; side: 'left' | 'right' }

/** 按年份从新到旧分组，编号与左右位置按显示顺序连续计算。 */
const years = computed(() => {
  const sorted = projects
    .map((project, index) => ({ project, index }))
    .sort((a, b) => b.project.year - a.project.year || a.index - b.index)

  const groups: { year: number; roman: string; items: Item[] }[] = []
  sorted.forEach(({ project }, i) => {
    let group = groups[groups.length - 1]
    if (!group || group.year !== project.year) {
      group = { year: project.year, roman: toRoman(project.year), items: [] }
      groups.push(group)
    }
    group.items.push({ project, numeral: toRoman(i + 1), side: i % 2 === 0 ? 'left' : 'right' })
  })
  return groups
})

const span = computed(() => {
  const list = projects.map((p) => p.year)
  if (!list.length) return ''
  const min = Math.min(...list)
  const max = Math.max(...list)
  return min === max ? toRoman(max) : `${toRoman(min)} — ${toRoman(max)}`
})

const sources = (['github', 'self', 'other'] as ProjectSource[]).map((key) => ({
  key,
  ...SOURCE[key],
  count: projects.filter((p) => p.source === key).length,
}))
</script>

<template>
  <div class="opera">
    <header class="opera-hero">
      <p class="opera-kicker">OPERA · {{ span }}</p>
      <h1>项目编年</h1>
      <p class="opera-lead">我做过和正在做的东西，按年份从新到旧排列。罗马数字是编号，ANNO 标出年份。</p>
    </header>

    <ul class="opera-legend" aria-label="来源标签说明">
      <li class="opera-legend__title">FONS · 来源</li>
      <li v-for="s in sources" :key="s.key">
        <span class="opera-source" :class="`is-${s.key}`">{{ s.label }}</span>
        <span class="opera-legend__hint">{{ s.hint }} · {{ s.count }}</span>
      </li>
    </ul>

    <div v-if="projects.length" class="opera-line">
      <section v-for="group in years" :key="group.year" class="opera-year" :aria-labelledby="`anno-${group.year}`">
        <h2 :id="`anno-${group.year}`" class="opera-anno">
          <span class="opera-anno__pill" aria-hidden="true">ANNO {{ group.roman }}</span>
          <span class="opera-sr">{{ group.year }} 年</span>
        </h2>

        <ol class="opera-items">
          <li v-for="item in group.items" :key="item.project.title" class="opera-item" :class="`is-${item.side}`">
            <span class="opera-num" aria-hidden="true">{{ item.numeral }}</span>

            <article class="opera-card" :class="{ 'is-other': item.project.source === 'other' }">
              <div class="opera-card__head">
                <h3>
                  <a v-if="item.project.website || item.project.repository" :href="item.project.website || item.project.repository" target="_blank" rel="noreferrer">{{ item.project.title }}</a>
                  <template v-else>{{ item.project.title }}</template>
                </h3>
                <span class="opera-source" :class="`is-${item.project.source}`">{{ SOURCE[item.project.source].label }}</span>
              </div>

              <p class="opera-card__desc">{{ item.project.description }}</p>

              <p class="opera-card__meta">
                {{ item.project.category }} · {{ item.project.kind }} ·
                <span class="opera-latin">{{ STATUS[item.project.status].latin }}</span>
                {{ item.project.statusNote || STATUS[item.project.status].label }}
              </p>

              <ul class="opera-card__tags" aria-label="技术栈">
                <li v-for="tag in item.project.tags" :key="tag">{{ tag }}</li>
              </ul>

              <nav v-if="item.project.website || item.project.repository" class="opera-card__links" :aria-label="`${item.project.title} 的链接`">
                <a v-if="item.project.website" :href="item.project.website" target="_blank" rel="noreferrer">访问 <span aria-hidden="true">↗</span></a>
                <a v-if="item.project.repository" :href="item.project.repository" target="_blank" rel="noreferrer">代码仓库 <span aria-hidden="true">↗</span></a>
              </nav>
            </article>
          </li>
        </ol>
      </section>
    </div>

    <p v-else class="opera-empty">项目清单正在整理。</p>

    <p v-if="projects.length" class="opera-foot">越往下越早 · 共 {{ toRoman(projects.length) }} 项</p>
  </div>
</template>

<style scoped>
.opera {
  --op-accent: #8c2f1f;
  --op-on-accent: #ffffff;
  --op-card: var(--vp-c-bg-soft);
  --op-border: var(--vp-c-divider);
  --op-roman: 'Cinzel', 'Trajan Pro', 'Iowan Old Style', 'Baskerville', serif;

  max-width: 1040px;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;
  color: var(--vp-c-text-1);
}

:global(.dark .opera) {
  --op-accent: #f0a08f;
  --op-on-accent: #1b1b1f;
}

/* ── Hero ── */
.opera-hero {
  border-bottom: 1px solid var(--op-border);
  padding-bottom: 2rem;
}

.opera-kicker {
  margin: 0;
  font-family: var(--op-roman);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.35em;
  color: var(--op-accent);
}

.opera-hero h1 {
  margin: 0.6rem 0 0;
  font-family: var(--vp-font-family-display);
  font-size: clamp(2.4rem, 6vw, 3.6rem);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: 0.02em;
}

.opera-lead {
  margin: 1rem 0 0;
  max-width: 34rem;
  font-size: 1rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

/* ── Legend ── */
.opera-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1.25rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.85rem;
}

.opera-legend li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.opera-legend__title {
  font-family: var(--op-roman);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  color: var(--vp-c-text-2);
}

.opera-legend__hint {
  color: var(--vp-c-text-2);
}

/* ── Source badge ── */
.opera-source {
  display: inline-flex;
  align-items: center;
  flex: none;
  padding: 0.1rem 0.6rem;
  border: 1px solid var(--vp-c-text-1);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
}

.opera-source.is-self {
  border-color: var(--op-accent);
  background: var(--op-accent);
  color: var(--op-on-accent);
}

.opera-source.is-other {
  border-style: dashed;
  border-color: var(--vp-c-text-2);
  color: var(--vp-c-text-2);
}

/* ── Timeline ── */
.opera-line {
  position: relative;
  margin-top: 2.5rem;
}

.opera-line::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  margin-left: -1px;
  background: var(--vp-c-text-1);
}

.opera-year + .opera-year {
  margin-top: 1.5rem;
}

.opera-anno {
  position: relative;
  display: flex;
  justify-content: center;
  margin: 0 0 1rem;
  padding: 0;
  border: 0;
}

.opera-anno__pill {
  padding: 0.45rem 1.4rem;
  border-radius: 999px;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  font-family: var(--op-roman);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.4;
}

.opera-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.opera-items {
  margin: 0;
  padding: 0;
  list-style: none;
}

.opera-item {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 80px minmax(0, 1fr);
  align-items: center;
  margin: 0 0 0.75rem;
}

/* 左右两侧错开半步，减少中轴两边的空白。 */
.opera-item + .opera-item {
  margin-top: -3rem;
}

.opera-num {
  grid-column: 2;
  grid-row: 1;
  justify-self: center;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border: 2px solid var(--op-accent);
  border-radius: 50%;
  background: var(--vp-c-bg);
  color: var(--op-accent);
  font-family: var(--op-roman);
  font-size: 0.95rem;
  font-weight: 700;
}

.opera-card {
  grid-row: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.9rem 1.1rem;
  border: 1px solid var(--op-border);
  border-radius: 14px;
  background: var(--op-card);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.opera-card:hover {
  border-color: var(--op-accent);
  transform: translateY(-2px);
}

.opera-card.is-other {
  border-style: dashed;
  background: transparent;
}

.is-left .opera-card {
  grid-column: 1;
  align-items: flex-end;
  text-align: right;
}

.is-right .opera-card {
  grid-column: 3;
  align-items: flex-start;
  text-align: left;
}

.opera-card__head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.is-left .opera-card__head {
  flex-direction: row-reverse;
}

.opera-card h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.35;
}

.opera-card h3 a {
  color: inherit;
  text-decoration: none;
}

.opera-card h3 a:hover {
  color: var(--op-accent);
}

.opera-card__desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.7;
}

.opera-card__meta {
  margin: 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

.opera-latin {
  font-family: var(--op-roman);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
}

.opera-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0.15rem 0 0;
  padding: 0;
  list-style: none;
}

.is-left .opera-card__tags {
  justify-content: flex-end;
}

.opera-card__tags li {
  padding: 0.05rem 0.5rem;
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  font-size: 0.72rem;
  color: var(--vp-c-text-2);
}

.opera-card__links {
  display: flex;
  gap: 1rem;
  font-size: 0.82rem;
  font-weight: 600;
}

.opera-card__links a {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  color: var(--op-accent);
  text-decoration: none;
}

.opera-card__links a:hover {
  text-decoration: underline;
}

.opera-empty,
.opera-foot {
  margin: 2rem 0 0;
  text-align: center;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

/* ── 手机：中轴移到左侧，卡片统一在右 ── */
@media (max-width: 720px) {
  .opera {
    padding: 2rem 1.25rem 4rem;
  }

  .opera-line::before {
    left: 24px;
  }

  .opera-anno {
    justify-content: flex-start;
  }

  .opera-item {
    grid-template-columns: 48px minmax(0, 1fr);
    gap: 0.75rem;
    align-items: start;
  }

  .opera-item + .opera-item {
    margin-top: 0;
  }

  .opera-num {
    grid-column: 1;
    width: 44px;
    height: 44px;
    font-size: 0.8rem;
  }

  .is-left .opera-card,
  .is-right .opera-card {
    grid-column: 2;
    align-items: flex-start;
    text-align: left;
  }

  .is-left .opera-card__head {
    flex-direction: row;
  }

  .is-left .opera-card__tags {
    justify-content: flex-start;
  }

  .opera-card__head {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .opera-card {
    transition: none;
  }

  .opera-card:hover {
    transform: none;
  }
}
</style>
