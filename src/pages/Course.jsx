import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import Pager from '../components/Pager.jsx'
import SideNav from '../components/SideNav.jsx'
import PipelineFigure from '../components/figures/PipelineFigure.jsx'
import { course, profile } from '../data/site.js'

export default function Course() {
  return (
    <div className="wrap">
      <title>{`${course.shortCode} Course Overview | ${profile.name}`}</title>
      <div className="docs" style={{ paddingTop: 'var(--s-xl)' }}>
        <SideNav />
        <div className="prose">
          <Breadcrumbs items={[{ to: '/', label: 'Home' }, { label: course.shortCode }]} />
          <p className="eyebrow" style={{ marginTop: 'var(--s-md)' }} translate="no">{course.code}</p>
          <h1 style={{ marginBottom: 'var(--s-md)' }}>{course.title}: {course.focus}</h1>
          <p className="lead">
            This course is about using data to estimate what happens next. We are at the start of the semester, so
            this page explains how my work for the course is posted. More will be added as the lectures begin.
          </p>

          <PipelineFigure number={1} />

          <h2 id="how-deliverables-are-posted">How Deliverables Are Posted</h2>
          <p>Every deliverable on this site shows the same details, so they are easy to compare:</p>
          <ul>
            <li>the title, author, and date of the work;</li>
            <li>a short caption on what it is and why it matters to the course;</li>
            <li>a reflection on what it shows about my progress, what I would do differently, and what I plan to learn next.</li>
          </ul>
          <p>
            All of them are collected on the <Link to="/deliverables">Deliverables</Link> page. The first one
            is my <Link to={`${course.path}/articles/predictive-modeling-2026`}>research article on predictive
            modeling in 2026</Link>.
          </p>

          <Pager
            label="Course"
            prev={{ to: '/about', title: 'About Me' }}
            next={{ to: `${course.path}/articles/predictive-modeling-2026`, title: 'Research Article' }}
          />
        </div>
      </div>
    </div>
  )
}
