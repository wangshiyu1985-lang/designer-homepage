import { useEffect, useId, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

type Work = {
  id: string
  title: string
  year: string
  role: string
  tags: string[]
  summary: string
  highlights: string[]
  cover: string
}

type TimelineItem = {
  range: string
  org: string
  title: string
  bullets: string[]
}

type Note = {
  id: string
  title: string
  kicker: string
  body: string
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mql.matches)
    onChange()
    mql.addEventListener?.('change', onChange)
    return () => mql.removeEventListener?.('change', onChange)
  }, [])
  return reduced
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="chip">{children}</span>
}

function Icon({
  name,
  title,
}: {
  name: 'arrow' | 'spark' | 'grid' | 'mail' | 'pin' | 'link'
  title?: string
}) {
  const paths: Record<string, string> = {
    arrow: 'M12 5l7 7-7 7M19 12H5',
    spark:
      'M12 2l1.2 4.2L17 7.4l-3.6 1.2L12 13l-1.4-4.4L7 7.4l3.8-1.2L12 2zm8 10l.9 3.1L24 16l-3.1.9L20 20l-1-3.1L16 16l3-1 1-3z',
    grid: 'M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z',
    mail: 'M4 6h16v12H4V6zm0 0l8 6 8-6',
    pin: 'M12 22s7-4.4 7-11a7 7 0 10-14 0c0 6.6 7 11 7 11z',
    link: 'M10 13a5 5 0 007 0l2-2a5 5 0 00-7-7l-1 1M14 11a5 5 0 01-7 0l-2 2a5 5 0 007 7l1-1',
  }
  return (
    <svg
      className="i"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      role="img"
      aria-label={title ?? name}
    >
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function Modal({
  title,
  open,
  onClose,
  children,
  labelledBy,
}: {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
  labelledBy: string
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <button className="modal__backdrop" onClick={onClose} aria-label="关闭" />
      <div className="modal__panel">
        <div className="modal__top">
          <h3 id={labelledBy} className="modal__title">
            {title}
          </h3>
          <button className="btn btn--quiet" onClick={onClose}>
            关闭 <span aria-hidden="true">⟡</span>
          </button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  )
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const modalLabelId = useId()

  const profile = useMemo(
    () => ({
      name: '王世昱',
      en: 'Cyril Wang',
      title: 'AI Design · 交互设计 · 设计体系',
      location: '杭州',
      status: '在职 · 寻求更好的机会',
      intro:
        '我关注 AI 与设计系统的交界：把模型能力变成可理解的界面，把交互与设计语言沉淀成团队能复用的体系。',
      now:
        '在职中，同时希望遇到更契合的团队与角色；近期聚焦 AI 产品体验、设计 token 与组件规范、关键流程的交互叙事。',
      links: [
        {
          label: '邮箱',
          value: 'liusuwang906@gmail.com',
          href: 'mailto:liusuwang906@gmail.com',
          icon: 'mail' as const,
        },
        { label: '城市', value: '杭州', href: '#', icon: 'pin' as const },
        {
          label: '方向',
          value: 'AI / 交互 / 体系',
          href: '#about',
          icon: 'link' as const,
        },
      ],
      punch:
        '后现代主义对我不是装饰，而是一种态度：允许矛盾并把它排版得很美。',
    }),
    [],
  )

  const timeline = useMemo<TimelineItem[]>(
    () => [
      {
        range: '2014 — 现在',
        org: '萤石网络股份有限公司',
        title: '设计师 → 高级体验设计师 → 设计 Leader → 资深设计经理',
        bullets: [
          '主导萤石云 App 体验升级与战略规划，实现 NPS 指标 260% 的增长。',
          '主导萤石云存储服务的增长设计与电商整体框架重构，提升转化与可扩展性。',
          '带领团队完成萤石云设计体系搭建、AI 工具应用与设计转型，推进协作效率与一致性。',
        ],
      },
      {
        range: '2011 — 2014',
        org: '恒生电子股份有限公司',
        title: '体验设计师',
        bullets: [
          '主导手机电子银行业务的方案框架搭建与升级，提升关键流程的可用性与一致性。',
          '推动构建设计体系：组件规范、状态语义与交付对齐，支撑团队规模化协作。',
        ],
      },
    ],
    [],
  )

  const works = useMemo<Work[]>(
    () => [
      {
        id: 'work-01',
        title: 'AI模式下的萤石云框架重构',
        year: '2026',
        role: 'Design Lead',
        tags: ['Design System', 'Tokens', 'Docs'],
        summary:
          '在AI产出内容的模式下用户需求的新探索',
        cover: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=720&h=400&fit=crop&q=80',
        highlights: [
          '用 OKLCH 生成色阶与状态语义，统一浅/深色模式。',
          '组件命名从“样式”切换到“意图”：降低跨职能沟通成本。',
          '文档采用叙事路径：先给例子，再给规则。',
        ],
      },
      {
        id: 'work-02',
        title: '数据驱动的增值服务增长故事',
        year: '2025',
        role: 'Product Designer',
        tags: ['Dashboard', 'IA', 'Data'],
        summary:
          '将复杂运营数据解读为用户的行为路径',
        cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=720&h=400&fit=crop&q=80',
        highlights: [
          '引入可折叠的密度层级（摘要/详情/深挖），减少认知拥堵。',
          '表格与图表共享同一套语义颜色与对齐基线。',
          '关键动作区采用“硬边框 + 软阴影”对比，避免按钮海。',
        ],
      },
      {
        id: 'work-03',
        title: 'B端-为解决方案重生',
        year: '2026',
        role: 'Visual + Interaction',
        tags: ['Web', 'Type', 'Motion'],
        summary:
          '围绕垂类行业打造行业基线体验的差异化',
        cover: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=720&h=400&fit=crop&q=80',
        highlights: [
          '标题系统使用可变衬线，正文用几何无衬线保持清晰。',
          '滚动时的微错位与分段进入，强调节奏而非炫技。',
          '背景用噪点+网格，模拟纸张与印刷的触感。',
        ],
      },
    ],
    [],
  )

  const notes = useMemo<Note[]>(
    () => [
      {
        id: 'n-01',
        kicker: '方法',
        title: '“可读的界面”不是极简，而是层级的诚实',
        body:
          '我更在意信息在视线里如何排队：标题像路标，正文像叙述，注释像耳语。让用户能用一秒钟做“扫读”，再用十秒钟做“理解”，最后用一分钟做“决策”。',
      },
      {
        id: 'n-02',
        kicker: '系统',
        title: 'Token 不是规范，是团队共同语言的压缩格式',
        body:
          '当一个组件用同一套 token 在浅/深色、不同密度、不同平台保持语义一致，团队就不再讨论“这个蓝是不是更蓝”，而是讨论“这是信息还是警告”。',
      },
      {
        id: 'n-03',
        kicker: '审美',
        title: '后现代主义的精致：矛盾、引用、与一点点幽默',
        body:
          '允许界面同时理性与情绪化：硬边框旁边放一块柔软的渐变；严肃的数据旁边留一句温柔的注释。克制地使用“破格”，让它成为记忆点而不是噪音。',
      },
    ],
    [],
  )

  const [activeWorkId, setActiveWorkId] = useState<string | null>(null)
  const activeWork = useMemo(
    () => works.find((w) => w.id === activeWorkId) ?? null,
    [activeWorkId, works],
  )

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'ok'
  }, [reducedMotion])

  return (
    <div className="page">
      <header className="top">
        <a className="mark" href="#top" aria-label="回到顶部">
          <span className="mark__sig">CW</span>
          <span className="mark__meta">
            <span className="mark__name">{profile.name}</span>
            <span className="mark__role">{profile.title}</span>
          </span>
        </a>

        <nav className="nav" aria-label="站点导航">
          <a href="#about">介绍</a>
          <a href="#resume">履历</a>
          <a href="#works">作品</a>
          <a href="#notes">沉淀</a>
        </nav>

        <div className="top__cta">
          <a className="btn" href="mailto:liusuwang906@gmail.com">
            合作邀约 <Icon name="arrow" />
          </a>
        </div>
      </header>

      <main id="top" className="main">
        <section className="hero" aria-label="个人介绍">
          <div className="hero__grid">
            <div className="hero__left">
              <div className="kicker">
                <span className="kicker__dot" aria-hidden="true" />
                精致后现代主义 · Personal Homepage
              </div>
              <h1 className="h1">
                让系统有秩序，
                <span className="h1__alt">让矛盾也漂亮。</span>
              </h1>
              <p className="lead">{profile.intro}</p>

              <div className="hero__links" role="list">
                {profile.links.map((l) => (
                  <a key={l.label} className="pill" href={l.href} role="listitem" target={l.href.startsWith('http') ? '_blank' : undefined} rel={l.href.startsWith('http') ? 'noreferrer' : undefined}>
                    <Icon name={l.icon} />
                    <span className="pill__k">{l.label}</span>
                    <span className="pill__v">{l.value}</span>
                  </a>
                ))}
              </div>

              <div className="hero__actions">
                <a className="btn btn--primary" href="#works">
                  看代表作品 <Icon name="grid" />
                </a>
                <a className="btn btn--quiet" href="#notes">
                  读设计沉淀 <Icon name="spark" />
                </a>
              </div>
            </div>

            <aside className="hero__right" aria-label="个人信息卡片">
              <div className="card card--id">
                <div className="id__top">
                  <div className="id__stamp" aria-hidden="true">
                    <div className="stamp__ring" />
                    <div className="stamp__txt">POST‑MODERN / PRECISE</div>
                  </div>
                  <div className="id__who">
                    <div className="id__name">{profile.name}</div>
                    <div className="id__en">{profile.en}</div>
                  </div>
                </div>
                <div className="id__rows">
                  <div className="id__row">
                    <span className="id__k">方向</span>
                    <span className="id__v">{profile.title}</span>
                  </div>
                  <div className="id__row">
                    <span className="id__k">坐标</span>
                    <span className="id__v">{profile.location}</span>
                  </div>
                  <div className="id__row">
                    <span className="id__k">状态</span>
                    <span className="id__v">{profile.status}</span>
                  </div>
                </div>
                <div className="id__quote">{profile.punch}</div>
              </div>

              <div className="card card--now">
                <div className="card__hd">
                  <span className="card__t">Now</span>
                  <span className="card__s">设计沉迷清单</span>
                </div>
                <p className="card__p">{profile.now}</p>
                <div className="ruler" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section__head">
            <div className="section__no">01</div>
            <div>
              <h2 className="h2">个人介绍</h2>
              <p className="sub">
                我偏爱把界面当作“阅读体验”：标题、段落、注释、留白，都是节奏。
              </p>
            </div>
          </div>
          <div className="about">
            <div className="about__a card">
              <div className="mini">能力拼图</div>
              <ul className="list">
                <li>
                  <b>AI Design</b>：人机协作、提示与反馈、模型能力的产品化界面
                </li>
                <li>
                  <b>交互</b>：关键流程、信息架构与可用性，可落地的交互规范
                </li>
                <li>
                  <b>设计体系</b>：token、组件、文档与跨团队对齐
                </li>
                <li>
                  <b>团队管理</b>：能力矩阵、因材施教、目标协同（把人放在合适的位置，把方向对齐到同一张图）
                </li>
              </ul>
            </div>
            <div className="about__b card card--contrast">
              <div className="mini">我坚持的原则</div>
              <ol className="steps">
                <li>
                  <span className="steps__n">A</span>
                  <span className="steps__t">形式服务于功能</span>
                  <span className="steps__d">每一个视觉决定都为可用性和任务达成负责。</span>
                </li>
                <li>
                  <span className="steps__n">B</span>
                  <span className="steps__t">信息层级优先</span>
                  <span className="steps__d">先让用户读懂结构，再引导到关键决策点。</span>
                </li>
                <li>
                  <span className="steps__n">C</span>
                  <span className="steps__t">长期主义</span>
                  <span className="steps__d">设计要经得起迭代与规模增长，而不只是短期好看。</span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="resume" className="section">
          <div className="section__head">
            <div className="section__no">02</div>
            <div>
              <h2 className="h2">工作履历</h2>
              <p className="sub">更关注影响与方法，而不是职位名。</p>
            </div>
          </div>

          <div className="timeline">
            {timeline.map((t) => (
              <article key={t.range + t.org} className="t">
                <div className="t__when">
                  <span className="t__range">{t.range}</span>
                  <span className="t__org">{t.org}</span>
                </div>
                <div className="t__main card">
                  <div className="t__title">{t.title}</div>
                  <ul className="bullets">
                    {t.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="works" className="section">
          <div className="section__head">
            <div className="section__no">03</div>
            <div>
              <h2 className="h2">代表作品</h2>
              <p className="sub">三个项目，三种密度：系统、数据、叙事。</p>
            </div>
          </div>

          <div className="works">
            {works.map((w) => (
              <button
                key={w.id}
                className="work"
                onClick={() => setActiveWorkId(w.id)}
              >
                <div className="work__cover">
                  <img src={w.cover} alt={w.title} loading="lazy" />
                </div>
                <div className="work__top">
                  <div className="work__year">{w.year}</div>
                  <div className="work__role">{w.role}</div>
                </div>
                <div className="work__title">{w.title}</div>
                <div className="work__tags">
                  {w.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <p className="work__sum">{w.summary}</p>
                <div className="work__cta">
                  查看细节 <Icon name="arrow" />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="notes" className="section">
          <div className="section__head">
            <div className="section__no">04</div>
            <div>
              <h2 className="h2">设计沉淀</h2>
              <p className="sub">
                我更愿意把经验写成可以复用的句子：短，但可执行。
              </p>
            </div>
          </div>

          <div className="notes">
            {notes.map((n) => (
              <details key={n.id} className="note">
                <summary className="note__sum">
                  <span className="note__k">{n.kicker}</span>
                  <span className="note__t">{n.title}</span>
                  <span className="note__m" aria-hidden="true">
                    ＋
                  </span>
                </summary>
                <div className="note__body">
                  <p>{n.body}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <footer className="footer">
          <div className="footer__grid">
            <div className="footer__a">
              <div className="mini">如果优雅永不过时，我希望她是后现代主义风格的继承者</div>
              <div className="footer__big">
                从业务命题出发，以结构化方法和后现代审美交付可持续的体验价值。
              </div>
            </div>
            <div className="footer__b card">
              <div className="footer__row">
                <span className="footer__k">邮箱</span>
                <a className="footer__v" href="mailto:liusuwang906@gmail.com">
                  liusuwang906@gmail.com
                </a>
              </div>
              <div className="footer__row">
                <span className="footer__k">备注</span>
                <span className="footer__v">
                  AI Design、交互设计、设计体系；欢迎合适机会沟通
                </span>
              </div>
              <div className="footer__row">
                <span className="footer__k">最后更新</span>
                <span className="footer__v">2026</span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <Modal
        title={activeWork?.title ?? '作品'}
        open={!!activeWork}
        onClose={() => setActiveWorkId(null)}
        labelledBy={modalLabelId}
      >
        {activeWork ? (
          <div className="workModal">
            <div className="workModal__meta">
              <div className="workModal__line">
                <span className="workModal__k">年份</span>
                <span className="workModal__v">{activeWork.year}</span>
              </div>
              <div className="workModal__line">
                <span className="workModal__k">角色</span>
                <span className="workModal__v">{activeWork.role}</span>
              </div>
              <div className="workModal__line">
                <span className="workModal__k">标签</span>
                <span className="workModal__v">
                  {activeWork.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </span>
              </div>
            </div>

            <p className="workModal__sum">{activeWork.summary}</p>
            <div className="workModal__grid">
              <div className="card card--paper">
                <div className="mini">亮点</div>
                <ul className="bullets">
                  {activeWork.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
              <div className="card card--contrast">
                <div className="mini">一个可复用的结论</div>
                <p className="quote">
                  把规则写成路径：让新同事先“做对一次”，再理解为什么。
                </p>
                <div className="quote__sig">— {profile.name}</div>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      <nav className="mobileDock" aria-label="移动端快速导航">
        <a href="#about">介绍</a>
        <a href="#resume">履历</a>
        <a href="#works">作品</a>
        <a href="#notes">沉淀</a>
      </nav>
    </div>
  )
}
