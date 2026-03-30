import { useEffect, useCallback, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { profile, timeline, works, notes } from './data'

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

export default function App() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'ok'
  }, [reducedMotion])

  const ticking = useRef(false)
  const saveScroll = useCallback(() => {
    if (!ticking.current) {
      ticking.current = true
      requestAnimationFrame(() => {
        sessionStorage.setItem('homeScroll', String(window.scrollY))
        ticking.current = false
      })
    }
  }, [])

  useEffect(() => {
    const saved = sessionStorage.getItem('homeScroll')
    if (saved) {
      const y = parseInt(saved, 10)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => window.scrollTo(0, y))
      })
    }
    window.addEventListener('scroll', saveScroll, { passive: true })
    return () => window.removeEventListener('scroll', saveScroll)
  }, [saveScroll])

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
                  <a
                    key={l.label}
                    className="pill"
                    href={l.href}
                    role="listitem"
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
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
                我偏爱把界面当作"阅读体验"：标题、段落、注释、留白，都是节奏。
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
              <Link key={w.id} className="work" to={`/work/${w.id}`}>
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
              </Link>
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
              <Link key={n.id} className="note note--link" to={`/note/${n.id}`}>
                <div className="note__sum">
                  <span className="note__k">{n.kicker}</span>
                  <span className="note__t">{n.title}</span>
                  <span className="note__m" aria-hidden="true">
                    →
                  </span>
                </div>
                <div className="note__preview">
                  <p>{n.body}</p>
                </div>
              </Link>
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

      <nav className="mobileDock" aria-label="移动端快速导航">
        <a href="#about">介绍</a>
        <a href="#resume">履历</a>
        <a href="#works">作品</a>
        <a href="#notes">沉淀</a>
      </nav>
    </div>
  )
}
