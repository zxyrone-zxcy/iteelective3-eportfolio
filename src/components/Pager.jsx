import { Link } from 'react-router-dom'

export default function Pager({ prev, next, label = 'Page' }) {
  return (
    <nav className="pager" aria-label={`${label} navigation`}>
      <div>
        {prev && (
          <Link to={prev.to}>
            <span className="label">← Previous</span>
            <span className="title">{prev.title}</span>
          </Link>
        )}
      </div>
      <div className="next">
        {next && (
          <Link to={next.to}>
            <span className="label">Next →</span>
            <span className="title">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  )
}
