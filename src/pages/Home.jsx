import { Link } from 'react-router-dom'
import OutputEntry from '../components/OutputEntry.jsx'
import { course, outputs, profile } from '../data/site.js'

const pad = (n) => String(n).padStart(2, '0')

export default function Home() {
  const sorted = [...outputs].sort((a, b) => b.date.localeCompare(a.date))
  const latest = sorted[0]
  const sources = outputs.reduce((sum, o) => sum + (o.sourcesCited || 0), 0)
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.pop()

  return (
    <>
      <title>{`${profile.name} | ${course.shortCode} ePortfolio`}</title>

      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="portrait">
            {profile.photo ? (
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="1536" height="2048" fetchPriority="high" />
            ) : (
              <div className="monogram" aria-hidden="true">
                <span className="monogram-letters">X<i>Z</i></span>
                <span className="monogram-caption" translate="no">{course.shortCode} · ePortfolio</span>
              </div>
            )}
          </div>

          <div>
            <p className="eyebrow">The ePortfolio of</p>
            <h1 id="hero-title" className="hero-name">
              <span>{first}</span>
              <span>{rest.join(' ')}</span>
              <span className="gold">{last}</span>
            </h1>
            <hr className="hero-rule" />
            <p className="hero-line">{profile.yearLevel}, {profile.program}</p>
            <p className="hero-sub">
              <span translate="no">{course.code}</span> · {course.title} · {course.focus}
            </p>
            <ul className="stats" aria-label="Portfolio at a glance">
              <li>
                <span className="stat-num">{pad(outputs.length)}</span>
                <span className="stat-label">{outputs.length === 1 ? 'Deliverable' : 'Deliverables'}</span>
              </li>
              <li>
                <span className="stat-num">{pad(sources)}</span>
                <span className="stat-label">Sources cited</span>
              </li>
            </ul>
            <div className="btn-row">
              <Link className="btn" to="/deliverables">View Deliverables</Link>
              <Link className="btn ghost" to="/about">About Me</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">About me</p>
            <h2 id="about-title">A record of what will I learn this semester</h2>
            <p>
              I’m a {profile.yearLevel.toLowerCase()} {profile.programShort} student taking{' '}
              <span translate="no">{course.code}</span>, {course.title}, a course on predictive modeling. This site
              is where I post the work I submit for it.
            </p>
            <p>
              Each deliverable is labeled with its title, author, and date, along with a short note on why it matters.
              As the term goes on, I’ll add reflections on what I learned and what I still need to work on.
            </p>
            <Link className="cta" to="/about">
              More About Me <span aria-hidden="true">→</span>
            </Link>
          </div>
          <dl className="fact-list">
            <div><dt>Student</dt><dd>{profile.name}</dd></div>
            <div><dt>Program</dt><dd>{profile.programShort}, {profile.yearLevel}</dd></div>
            <div><dt>Course</dt><dd><span translate="no">{course.code}</span> · {course.title}</dd></div>
            <div><dt>Focus</dt><dd>{course.focus}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section alt" aria-labelledby="deliverables-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Deliverables</p>
            <h2 id="deliverables-title">Work posted so far</h2>
          </div>
          <ol className="rows">
            {sorted.map((o) => <OutputEntry key={o.id} output={o} />)}
          </ol>
          <div className="btn-row">
            <Link className="btn ghost" to="/deliverables">All Deliverables</Link>
          </div>
        </div>
      </section>

      <section className="section center" aria-labelledby="next-title">
        <div className="wrap narrow">
          <p className="eyebrow">What’s next</p>
          <h2 id="next-title" style={{ marginBottom: 'var(--s-md)' }}>More work as the course moves along</h2>
          <p className="lead">
            New deliverables will be added here as the semester goes on, each with its title, author, date, and a
            reflection on what it taught me.
          </p>
          <div className="btn-row center">
            <Link className="btn" to={course.path}>Course Overview</Link>
            {latest && <Link className="btn ghost" to={latest.href}>{latest.cta || 'Latest Deliverable'}</Link>}
          </div>
        </div>
      </section>
    </>
  )
}
