import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap">
      <title>Page Not Found</title>
      <div className="page-head read" style={{ paddingBottom: 'var(--s-xxl)' }}>
        <p className="eyebrow">Error 404</p>
        <h1>Page Not Found</h1>
        <p className="lead">This address doesn’t match any page in the portfolio. Try one of these instead:</p>
        <div className="btn-row">
          <Link className="btn" to="/">Go to Home</Link>
          <Link className="btn ghost" to="/deliverables">Deliverables</Link>
        </div>
      </div>
    </div>
  )
}
