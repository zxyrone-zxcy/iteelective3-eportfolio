import Breadcrumbs from '../components/Breadcrumbs.jsx'
import OutputEntry from '../components/OutputEntry.jsx'
import Pager from '../components/Pager.jsx'
import SideNav from '../components/SideNav.jsx'
import { course, outputs, profile } from '../data/site.js'

export default function Deliverables() {
  const sorted = [...outputs].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <div className="wrap">
      <title>{`Deliverables | ${profile.name}`}</title>
      <div className="docs" style={{ paddingTop: 'var(--s-xl)' }}>
        <SideNav />
        <div className="prose">
          <Breadcrumbs
            items={[{ to: '/', label: 'Home' }, { label: 'Deliverables' }]}
          />
          <p className="eyebrow" style={{ marginTop: 'var(--s-md)' }}>
            {outputs.length === 1 ? '1 deliverable posted' : `${outputs.length} deliverables posted`}
          </p>
          <h1 style={{ marginBottom: 'var(--s-md)' }}>Deliverables</h1>
          <p className="lead">
            Every piece of work posted for <span translate="no">{course.shortCode}</span>, newest first.
          </p>

          <ol className="rows" style={{ marginTop: 'var(--s-xl)' }}>
            {sorted.map((o) => <OutputEntry key={o.id} output={o} headingLevel={2} />)}
          </ol>

          <Pager
            label="Deliverables"
            prev={{ to: `${course.path}/articles/predictive-modeling-2026`, title: 'Research Article' }}
            next={{ to: '/', title: 'Back to Home' }}
          />
        </div>
      </div>
    </div>
  )
}
