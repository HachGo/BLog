<script setup lang="ts">
import { featuredProject as fp, projects } from '../data/projects'
</script>

<template>
  <div class="projects-page">
    <header class="projects-hero">
      <p class="projects-kicker">PROJECTS · 项目</p>
      <h1>把想法做成<br />每天在用的工具</h1>
      <p class="projects-hero__lead">这里汇总持续维护的产品、开源项目与实验。</p>
    </header>

    <section class="projects-section" aria-labelledby="featured-title">
      <div class="projects-rule"><span>01 · 精选项目</span></div>

      <article class="featured">
        <div class="featured__copy">
          <div class="featured__brand">
            <span class="featured__logo" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="M3 9c3-3 6 3 9 0s6 3 9 0" />
                <path d="M3 15c3-3 6 3 9 0s6 3 9 0" />
              </svg>
            </span>
            <h2 id="featured-title">{{ fp.title }}</h2>
          </div>
          <p class="featured__tagline">{{ fp.tagline }}</p>
          <p class="featured__description">{{ fp.description }}</p>
          <ul class="featured__badges" aria-label="版本与阶段">
            <li v-for="(badge, i) in fp.badges" :key="badge" :class="{ 'is-primary': i === 0 }">{{ badge }}</li>
          </ul>
          <ul class="featured__highlights">
            <li v-for="item in fp.highlights" :key="item.title">
              <strong>{{ item.title }}</strong>
              <span>{{ item.description }}</span>
            </li>
          </ul>
          <div v-if="fp.website || fp.download || fp.repository" class="featured__actions">
            <a v-if="fp.website" class="btn btn--primary" :href="fp.website" target="_blank" rel="noreferrer">打开 {{ fp.title }} <span aria-hidden="true">↗</span></a>
            <a v-if="fp.download" class="btn" :href="fp.download" target="_blank" rel="noreferrer">下载 Android App</a>
            <a v-if="fp.repository" class="btn" :href="fp.repository" target="_blank" rel="noreferrer">代码仓库 <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <figure class="featured__visual" aria-label="Flowday「今天」页面示意">
          <div class="mock" aria-hidden="true">
            <div class="mock__head">
              <div>
                <p class="mock__title">今天</p>
                <p class="mock__meta">4 项 · 已完成 1</p>
              </div>
              <span class="mock__pill">AI</span>
            </div>
            <ul class="mock__list">
              <li class="is-done"><i /> <span>晨跑 30 分钟</span><em>07:00</em></li>
              <li class="is-overdue"><i /> <span>交季度复盘</span><em>逾期</em></li>
              <li class="is-ai"><i /> <span>写周报</span><em>AI 定于 14:00</em></li>
              <li><i /> <span>买燕麦奶</span><em>随缘池</em></li>
            </ul>
            <div class="mock__confirm">
              <p>要把「交季度复盘」移到明天上午，并删除 2 条重复任务吗？</p>
              <div><b>确认</b><s>取消</s></div>
            </div>
            <div class="mock__composer">
              <span>对 Flowday 说点什么…</span>
              <b>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
              </b>
            </div>
          </div>
        </figure>
      </article>

      <div class="roadmap">
        <div class="roadmap__head">
          <h3>从源头到大海</h3>
          <p>五个阶段，每一段都有进入和退出条件</p>
        </div>
        <ol class="roadmap__stages">
          <li v-for="stage in fp.stages" :key="stage.mark" :class="`is-${stage.state}`" :aria-current="stage.state === 'current' ? 'step' : undefined">
            <span class="roadmap__mark">{{ stage.mark }}</span>
            <span class="roadmap__name">{{ stage.name }}</span>
            <span class="roadmap__state">{{ stage.stateLabel }}</span>
          </li>
        </ol>
        <ul class="roadmap__stack" aria-label="技术栈">
          <li v-for="tech in fp.stack" :key="tech">{{ tech }}</li>
        </ul>
      </div>
    </section>

    <section class="projects-section" aria-labelledby="all-projects-title">
      <div class="projects-rule"><h2 id="all-projects-title">02 · 全部项目</h2></div>

      <div v-if="projects.length" class="projects-grid">
        <article v-for="project in projects" :key="project.title" class="project-card">
          <div class="project-card__top">
            <p class="project-card__category">{{ project.category }}</p>
            <span v-if="project.status" class="project-card__status">{{ project.status }}</span>
          </div>
          <h3>{{ project.title }}</h3>
          <p class="project-card__description">{{ project.description }}</p>
          <ul class="project-card__tags" aria-label="技术标签">
            <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>
          <nav v-if="project.repository || project.website" class="project-card__actions" :aria-label="`${project.title} 的链接`">
            <a v-if="project.repository" :href="project.repository" target="_blank" rel="noreferrer">代码仓库 <span aria-hidden="true">↗</span></a>
            <a v-if="project.website" :href="project.website" target="_blank" rel="noreferrer">打开站点 <span aria-hidden="true">↗</span></a>
          </nav>
        </article>
      </div>

      <p v-else class="projects-empty">项目清单正在整理。</p>
    </section>
  </div>
</template>

<style scoped>
.projects-page {
  /* Flowday 品牌色，只用于精选区。 */
  --fd-paper: #f7f5f0;
  --fd-rail: #efebe3;
  --fd-surface: #ffffff;
  --fd-ink: #1b1a17;
  --fd-ink-2: #6e6960;
  --fd-faint: #9a948a;
  --fd-line: #e3ded3;
  --fd-hairline: #ebe6d9;
  --fd-accent: #e8590c;
  --fd-accent-text: #b23f06;
  --fd-accent-soft: #fbe9dd;
  --fd-green: #2f9e44;
  --fd-green-text: #2f7a3d;
  --fd-red: #c92a2a;

  display: flex;
  flex-direction: column;
  gap: 4.5rem;
  padding: 1.5rem 0 4rem;
}

:global(.dark) .projects-page {
  --fd-paper: #1f1c18;
  --fd-rail: #171512;
  --fd-surface: #26231e;
  --fd-ink: #f1ece2;
  --fd-ink-2: #b9b1a3;
  --fd-faint: #8f877a;
  --fd-line: #3a352d;
  --fd-hairline: #322e27;
  --fd-accent-text: #ff9a5c;
  --fd-accent-soft: rgba(232, 89, 12, 0.18);
  --fd-green-text: #69c27d;
  --fd-red: #ff7b7b;
}

/* ── Hero ── */
.projects-hero {
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 2.5rem;
}

.projects-kicker,
.projects-rule span,
.projects-rule h2 {
  margin: 0;
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.projects-hero h1 {
  margin: 1rem 0 0;
  border: 0;
  padding: 0;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-display);
  font-size: clamp(2.6rem, 6vw, 4rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.projects-hero__lead {
  max-width: 35rem;
  margin: 1rem 0 0;
  color: var(--vp-c-text-2);
  font-size: 1.1rem;
  line-height: 1.75;
}

/* ── Section rule ── */
.projects-section {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.projects-rule {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.projects-rule::after {
  flex: 1;
  height: 1px;
  background: var(--vp-c-divider);
  content: "";
}

.projects-rule h2 {
  border: 0;
  padding: 0;
  line-height: inherit;
}

/* ── Featured ── */
.featured {
  display: flex;
  flex-wrap: wrap;
  overflow: hidden;
  border: 1px solid var(--fd-line);
  border-radius: 1.5rem;
  background: var(--fd-paper);
  color: var(--fd-ink);
}

.featured__copy {
  display: flex;
  flex: 1 1 26rem;
  flex-direction: column;
  gap: 1.3rem;
  padding: clamp(1.75rem, 4vw, 3.25rem);
}

.featured__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.featured__logo {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border-radius: 0.75rem;
  background: var(--fd-accent);
  color: #ffffff;
}

.featured__brand h2 {
  margin: 0;
  border: 0;
  padding: 0;
  color: var(--fd-ink);
  font-size: clamp(2.2rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.featured__tagline {
  margin: 0;
  font-family: var(--vp-font-family-display);
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
  font-weight: 600;
  line-height: 1.45;
  white-space: pre-line;
}

.featured__description {
  margin: 0;
  color: var(--fd-ink-2);
  font-size: 1rem;
  line-height: 1.8;
}

.featured__badges,
.featured__highlights,
.roadmap__stages,
.roadmap__stack,
.project-card__tags,
.mock__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.featured__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.featured__badges li {
  border: 1px solid var(--fd-line);
  border-radius: 999px;
  padding: 0.3rem 0.75rem;
  color: var(--fd-ink-2);
  font-size: 0.8rem;
}

.featured__badges li.is-primary {
  border-color: transparent;
  background: var(--fd-accent-soft);
  color: var(--fd-accent-text);
  font-weight: 700;
}

.featured__highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.1rem 1.75rem;
}

.featured__highlights li {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.featured__highlights strong {
  font-size: 0.95rem;
}

.featured__highlights span {
  color: var(--fd-ink-2);
  font-size: 0.875rem;
  line-height: 1.6;
}

.featured__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.3rem;
  border: 1px solid var(--fd-line);
  border-radius: 0.65rem;
  padding: 0 1.35rem;
  color: var(--fd-ink);
  font-size: 0.95rem;
  text-decoration: none;
  transition: transform 180ms ease, background-color 180ms ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn--primary {
  border-color: transparent;
  background: var(--fd-accent);
  color: #1b1a17;
  font-weight: 700;
}

/* ── Product mock ── */
.featured__visual {
  display: flex;
  flex: 1 1 28rem;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: clamp(1.5rem, 4vw, 2.75rem);
  background: var(--fd-rail);
}

.mock {
  overflow: hidden;
  width: 100%;
  max-width: 28.75rem;
  border: 1px solid var(--fd-line);
  border-radius: 1.1rem;
  background: var(--fd-surface);
  box-shadow: 0 18px 40px rgba(27, 26, 23, 0.1);
}

.mock p {
  margin: 0;
}

.mock__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--fd-hairline);
  padding: 1.1rem 1.4rem;
}

.mock__title {
  font-size: 1.25rem;
  font-weight: 700;
}

.mock__meta,
.mock__list em,
.mock__pill {
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
  font-style: normal;
}

.mock__meta {
  color: var(--fd-ink-2);
}

.mock__pill {
  border-radius: 999px;
  padding: 0.25rem 0.6rem;
  background: var(--fd-accent-soft);
  color: var(--fd-accent-text);
}

.mock__list {
  padding: 0.5rem 1.4rem;
}

.mock__list li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border-bottom: 1px solid var(--fd-hairline);
  padding: 0.75rem 0;
  font-size: 0.875rem;
}

.mock__list li:last-child {
  border-bottom: 0;
}

.mock__list i {
  flex: none;
  width: 1.1rem;
  height: 1.1rem;
  border: 1.5px solid var(--fd-faint);
  border-radius: 50%;
}

.mock__list span {
  flex: 1;
}

.mock__list em {
  color: var(--fd-faint);
}

.mock__list .is-done i {
  border-color: var(--fd-green);
  background: var(--fd-green);
}

.mock__list .is-done span {
  color: var(--fd-faint);
  text-decoration: line-through;
}

.mock__list .is-overdue i {
  border-color: var(--fd-red);
}

.mock__list .is-overdue em {
  color: var(--fd-red);
}

.mock__list .is-ai em {
  color: var(--fd-accent-text);
}

.mock__confirm {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin: 0.25rem 1rem 1rem;
  border-radius: 0.75rem;
  padding: 0.9rem 1rem;
  background: var(--fd-accent-soft);
  font-size: 0.82rem;
  line-height: 1.6;
}

.mock__confirm div {
  display: flex;
  gap: 0.5rem;
}

.mock__confirm b,
.mock__confirm s {
  border-radius: 0.5rem;
  padding: 0.35rem 0.85rem;
  font-size: 0.8rem;
  text-decoration: none;
}

.mock__confirm b {
  background: var(--fd-accent);
  color: #1b1a17;
}

.mock__confirm s {
  border: 1px solid var(--fd-line);
  color: var(--fd-ink-2);
}

.mock__composer {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  border-top: 1px solid var(--fd-hairline);
  padding: 0.75rem 1rem;
  color: var(--fd-faint);
  font-size: 0.875rem;
}

.mock__composer span {
  flex: 1;
}

.mock__composer b {
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border-radius: 50%;
  background: var(--fd-accent);
  color: #ffffff;
}

/* ── Roadmap ── */
.roadmap {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 1.1rem;
  padding: 2rem 2.25rem;
  background: var(--vp-c-bg-elv);
}

.roadmap__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.roadmap__head h3 {
  margin: 0;
  font-family: var(--vp-font-family-display);
  font-size: 1.5rem;
  font-weight: 900;
}

.roadmap__head p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
}

.roadmap__stages {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
}

.roadmap__stages li {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  border-top: 3px solid var(--fd-line);
  padding-top: 0.9rem;
  color: var(--vp-c-text-2);
}

.roadmap__mark {
  font-family: var(--vp-font-family-display);
  font-size: 1.6rem;
  font-weight: 900;
}

.roadmap__name {
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 700;
}

.roadmap__state {
  font-size: 0.82rem;
}

.roadmap__stages li.is-done {
  border-top-color: var(--fd-green);
}

.roadmap__stages li.is-done .roadmap__mark {
  color: var(--vp-c-text-1);
}

.roadmap__stages li.is-done .roadmap__state {
  color: var(--fd-green-text);
}

.roadmap__stages li.is-current {
  border-top-color: var(--fd-accent);
}

.roadmap__stages li.is-current .roadmap__mark,
.roadmap__stages li.is-current .roadmap__state {
  color: var(--fd-accent-text);
}

.roadmap__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 1.1rem;
}

.roadmap__stack li,
.project-card__tags li {
  border-radius: 0.375rem;
  padding: 0.2rem 0.6rem;
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
}

/* ── All projects ── */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
  gap: 1.5rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 1rem;
  padding: 2rem;
  background: var(--vp-c-bg-elv);
  transition: border-color 200ms ease, transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.project-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-3px);
}

.project-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.project-card__category {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
}

.project-card__status {
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 999px;
  padding: 0.1rem 0.6rem;
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
}

.project-card h3 {
  margin: 0;
  font-family: var(--vp-font-family-display);
  font-size: 1.75rem;
  font-weight: 900;
}

.project-card__description {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 1rem;
  line-height: 1.75;
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.project-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-top: auto;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 0.75rem;
}

.project-card__actions a {
  color: var(--vp-c-brand-1);
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
}

.projects-empty {
  margin: 0;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .featured__highlights {
    grid-template-columns: 1fr;
  }

  .roadmap {
    padding: 1.5rem;
  }

  .roadmap__stages {
    grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
    row-gap: 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn,
  .project-card {
    transition: none;
  }
}
</style>
