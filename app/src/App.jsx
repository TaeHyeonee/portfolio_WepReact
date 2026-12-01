import { useEffect, useState } from 'react'
import { profile, cardStats, keywords, workStyle, timeline, projects, skills } from './data.js'
import photo from './assets/photo.jpg'

const FILTERS = ['전체', '개발', '학업', '활동']

/* 상단 고정 메뉴: 스크롤 위치에 따라 현재 섹션을 표시합니다. */
function Nav() {
  const links = [
    ['about', '소개'],
    ['career', '이력'],
    ['projects', '프로젝트'],
    ['skills', '기술'],
    ['contact', '연락처'],
  ]
  const [active, setActive] = useState('about')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="logo" aria-label="맨 위로">
          <span className="mono-logo" aria-hidden="true">&lt;/&gt;</span> 윤태현
        </a>
        <nav aria-label="섹션 이동">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

/* 첫 화면: 한 줄 소개 + 프로필 카드 */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-in">
        <div>
          <p className="eyebrow">ABOUT ME · {profile.role}</p>
          <h1>
            {profile.oneLiner.split('\n').map((line, i) => (
              <span key={i} className={i === 1 ? 'em' : ''}>
                {line}
              </span>
            ))}
          </h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta-row">
            <a className="btn primary" href="#projects">프로젝트 보기</a>
            <a className="btn" href="#contact">연락하기</a>
          </div>
        </div>
        <ProfileCard />
      </div>
    </section>
  )
}

function ProfileCard() {
  const [flipped, setFlipped] = useState(false)
  return (
    <button
      className={`card3d ${flipped ? 'flip' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      aria-label={flipped ? '카드 앞면 보기' : '카드 뒷면(일하는 방식) 보기'}
    >
      <div className="face front">
        <div className="card-top">
          <span className="team">SKU · MEDIA SW</span>
          <span className="pos">DEV</span>
        </div>
        <div className="avatar">
          <img src={photo} alt={`${profile.name} 증명사진`} />
        </div>
        <div className="card-name">
          <strong>{profile.name}</strong>
          <small>{profile.nameEn}</small>
        </div>
        <dl className="stats">
          {cardStats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="hint">카드를 눌러 뒤집어 보세요 ↻</p>
      </div>
      <div className="face back">
        <span className="code-mark" aria-hidden="true">&lt;/&gt;</span>
        <p className="back-title">이렇게 일합니다</p>
        <ul className="work">
          {workStyle.map(([k, v]) => (
            <li key={k}>
              <b>{k}</b>
              <span>{v}</span>
            </li>
          ))}
        </ul>
        <p className="quote">“빠르게 만들고, 제대로 확인하겠습니다.”</p>
        <p className="sig">— {profile.name}</p>
        <p className="hint">다시 누르면 앞면으로</p>
      </div>
    </button>
  )
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Keywords() {
  return (
    <div className="kw-grid">
      {keywords.map((k, i) => (
        <article key={k.title} className="kw">
          <span className="kw-no">0{i + 1}</span>
          <h3>{k.title}</h3>
          <p>{k.body}</p>
        </article>
      ))}
    </div>
  )
}

/* 이력: 종류별로 걸러 볼 수 있는 타임라인 */
function Timeline() {
  const [filter, setFilter] = useState('전체')
  const items = timeline.filter((t) => filter === '전체' || t.type === filter)
  return (
    <>
      <div className="chips" role="group" aria-label="이력 종류 거르기">
        {FILTERS.map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
            <span>{f === '전체' ? timeline.length : timeline.filter((t) => t.type === f).length}</span>
          </button>
        ))}
      </div>
      <ol className="timeline">
        {items.map((t) => (
          <li key={t.title} data-type={t.type}>
            <span className="dot" aria-hidden="true" />
            <div className="tl-when">
              <span className={`tl-tag t-${t.type}`}>{t.type}</span>
              {t.when}
            </div>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
          </li>
        ))}
        <li className="next">
          <span className="dot" aria-hidden="true" />
          <div className="tl-when"><span className="tl-tag t-next">NEXT</span>다음 목표</div>
          <h3>웹·앱 개발자로 첫 실무 시작</h3>
          <p>보충역 산업기능요원(정보처리)으로 입사해, 요구사항을 이해하고 한 기능을 처음부터 끝까지 만드는 개발자로 성장하겠습니다.</p>
        </li>
      </ol>
    </>
  )
}

/* 프로젝트: 눌러서 자세히 보기 */
function Projects() {
  const [open, setOpen] = useState(0)
  return (
    <div className="pj-list">
      {projects.map((p, i) => {
        const isOpen = open === i
        return (
          <article key={p.title} className={`pj ${isOpen ? 'open' : ''}`}>
            <button className="pj-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <div>
                <span className="pj-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p className="pj-sub">{p.sub}</p>
              </div>
              <span className="pj-toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="pj-body">
                <p className="pj-role"><b>역할</b> {p.role}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {p.link && (
                  <p className="pj-link">
                    <a href={p.link} target="_blank" rel="noopener noreferrer">사이트 열기 ↗</a>
                    {p.code && <a className="ghost" href={p.code} target="_blank" rel="noopener noreferrer">GitHub 코드 ↗</a>}
                    <span>{p.link.replace('https://', '')}</span>
                  </p>
                )}
                <div className="stack">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}

function Skills() {
  return (
    <div className="sk-grid">
      {skills.map((g) => (
        <div key={g.group} className="sk">
          <h3>{g.group}</h3>
          <ul>
            {g.items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="sk ai">
        <h3>AI를 쓰는 방식</h3>
        <ol>
          <li>AI로 초안과 반복 작업의 속도를 냅니다.</li>
          <li>나온 코드는 한 줄씩 읽고 왜 그렇게 동작하는지 확인합니다.</li>
          <li>결과는 직접 실행해 검증하고, 틀린 부분은 고쳐서 제 것으로 만듭니다.</li>
        </ol>
      </div>
    </div>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div className="contact">
      <p>함께 일할 기회를 주신다면, 배우는 속도로 보답하겠습니다.</p>
      <div className="mail">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <button onClick={copy} aria-live="polite">{copied ? '복사됨 ✓' : '주소 복사'}</button>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Section id="about" eyebrow="WHO I AM" title="저는 이렇게 일합니다">
          <Keywords />
        </Section>
        <Section id="career" eyebrow="CAREER" title="이력">
          <Timeline />
        </Section>
        <Section id="projects" eyebrow="PROJECTS" title="직접 해 본 일">
          <Projects />
        </Section>
        <Section id="skills" eyebrow="SKILLS" title="기술과 일하는 방식">
          <Skills />
        </Section>
        <Section id="contact" eyebrow="CONTACT" title="연락처">
          <Contact />
        </Section>
      </main>
      <footer>
        <div className="wrap">© 2026 {profile.name} · React로 직접 만든 자기소개 페이지</div>
      </footer>
    </>
  )
}
