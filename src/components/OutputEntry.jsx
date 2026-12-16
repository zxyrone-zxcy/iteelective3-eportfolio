import { Link } from 'react-router-dom'
import { formatDate } from '../data/site.js'

const shortDate = (iso) =>
  new Intl.DateTimeFormat('en-PH', { month: 'short', day: 'numeric' }).format(new Date(`${iso}T00:00:00`))

// One deliverable, laid out as a schedule row: date on the left, details on the right.
// Render inside <ol className="rows">.
export default function OutputEntry({ output, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const r = output.reflection
  return (
    <li className="row">
      <div className="row-key" aria-hidden="true">{shortDate(output.date)}</div>
      <article className="row-body">
        <p className="row-meta">
          {output.kind} · {output.activity}
        </p>
        <H>
          <Link to={output.href}>{output.title}</Link>
        </H>
        <p className="row-meta">
          <span className="author">{output.author}</span> ·{' '}
          <time dateTime={output.date}>{formatDate(output.date)}</time>
        </p>
        <p>{output.caption}</p>
        {r && (
          <div className="reflection">
            <p><strong>Growth:</strong> {r.growth}</p>
            <p><strong>Critique:</strong> {r.critique}</p>
            <p><strong>Short-term goal:</strong> {r.goals.shortTerm}</p>
            <p><strong>Long-term goal:</strong> {r.goals.longTerm}</p>
          </div>
        )}
        <Link className="cta" to={output.href}>
          {output.cta || 'Open'} <span aria-hidden="true">→</span>
        </Link>
      </article>
    </li>
  )
}
