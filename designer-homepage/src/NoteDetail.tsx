import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { notes, profile } from './data'

export default function NoteDetail() {
  const { id } = useParams<{ id: string }>()
  const note = notes.find((n) => n.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!note) {
    return (
      <div className="page">
        <div className="detail-empty">
          <h1>文章未找到</h1>
          <Link to="/" className="btn">
            ← 返回首页
          </Link>
        </div>
      </div>
    )
  }

  const d = note.detail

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
        <span className="detail-top__hint">设计沉淀</span>
      </header>

      <main className="detail-main">
        <article className="article">
          <header className="article__header">
            <span className="article__kicker">{note.kicker}</span>
            <h1 className="article__title">{note.title}</h1>
            <p className="article__intro">{note.body}</p>
            <div className="article__meta">
              <span>{profile.name}</span>
              <span className="article__meta-sep">·</span>
              <span>{profile.title}</span>
            </div>
          </header>

          <div className="article__hero-wrap">
            <img src={d.heroImage} alt={note.title} className="article__hero" />
          </div>

          <div className="article__body">
            {d.sections.map((section, i) => (
              <div key={i} className="article__section">
                {section.subtitle && (
                  <h2 className="article__subtitle">{section.subtitle}</h2>
                )}
                <p className="article__paragraph">{section.content}</p>
                {section.image && (
                  <figure className="article__figure">
                    <img src={section.image} alt={section.subtitle ?? ''} loading="lazy" />
                  </figure>
                )}
              </div>
            ))}
          </div>

          <footer className="article__conclusion card card--contrast">
            <div className="mini">写在最后</div>
            <blockquote className="article__conclusion-text">{d.conclusion}</blockquote>
            <div className="quote__sig">— {profile.name}</div>
          </footer>
        </article>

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
            const idx = notes.findIndex((n) => n.id === id)
            const next = notes[(idx + 1) % notes.length]
            return (
              <Link to={`/note/${next.id}`} className="btn btn--primary">
                下一篇：{next.title.slice(0, 12)}…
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
