import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { works, profile } from './data'

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="chip">{children}</span>
}

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>()
  const work = works.find((w) => w.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!work) {
    return (
      <div className="page">
        <div className="detail-empty">
          <h1>作品未找到</h1>
          <Link to="/" className="btn">
            ← 返回首页
          </Link>
        </div>
      </div>
    )
  }

  const d = work.detail

  return (
    <div className="page">
      <header className="detail-top">
        <Link to="/" className="detail-back-link">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              d="M19 12H5M5 12l7-7M5 12l7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          返回首页
        </Link>
        <span className="detail-top__hint">{work.title}</span>
      </header>

      <main className="detail-main">
        <section className="detail-hero">
          <div className="detail-hero__img-wrap">
            <img src={d.heroImage} alt={work.title} className="detail-hero__img" />
            <div className="detail-hero__gradient" />
          </div>
          <div className="detail-hero__content">
            <div className="kicker">
              <span className="kicker__dot" aria-hidden="true" />
              {work.year} · {work.role}
            </div>
            <h1 className="detail-hero__title">{work.title}</h1>
            <div className="detail-hero__tags">
              {work.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>
        </section>

        <section className="detail-overview">
          <p className="detail-overview__text">{d.overview}</p>
        </section>

        {d.metrics && (
          <section className="detail-metrics">
            {d.metrics.map((m) => (
              <div key={m.label} className="detail-metric card">
                <div className="detail-metric__value">{m.value}</div>
                <div className="detail-metric__label">{m.label}</div>
              </div>
            ))}
          </section>
        )}

        <div className="detail-sections">
          {d.sections.map((section, i) => (
            <section
              key={i}
              className={`detail-section ${i % 2 === 1 ? 'detail-section--reverse' : ''}`}
            >
              <div className="detail-section__text">
                <div className="detail-section__no">{String(i + 1).padStart(2, '0')}</div>
                <h2 className="detail-section__title">{section.title}</h2>
                <p className="detail-section__content">{section.content}</p>
              </div>
              {section.image && (
                <div className="detail-section__img-wrap">
                  <img src={section.image} alt={section.title} loading="lazy" />
                </div>
              )}
            </section>
          ))}
        </div>

        <section className="detail-takeaway card card--contrast">
          <div className="mini">一个可复用的结论</div>
          <blockquote className="detail-takeaway__quote">{d.takeaway}</blockquote>
          <div className="quote__sig">— {profile.name}</div>
        </section>

        <div className="detail-nav-bottom">
          <Link to="/" className="btn">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M19 12H5M5 12l7-7M5 12l7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            返回首页
          </Link>
          {(() => {
            const idx = works.findIndex((w) => w.id === id)
            const next = works[(idx + 1) % works.length]
            return (
              <Link to={`/work/${next.id}`} className="btn btn--primary">
                下一个作品：{next.title}
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path
                    d="M12 5l7 7-7 7M19 12H5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </Link>
            )
          })()}
        </div>
      </main>
    </div>
  )
}
