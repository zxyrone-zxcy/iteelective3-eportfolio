import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { course, profile } from '../data/site.js'

export default function About() {
  return (
    <div className="wrap">
      <title>{`About Me | ${profile.name}`}</title>
      <header className="page-head">
        <Breadcrumbs items={[{ to: '/', label: 'Home' }, { label: 'About Me' }]} />
        <h1>About Me</h1>
        <p className="lead read">
          I’m {profile.name}, a {profile.yearLevel.toLowerCase()} student in the {profile.program} program.
        </p>
      </header>

      <div className="profile-grid">
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Why This Portfolio Exists</h2>
          <p>
            This semester I’m taking <span translate="no">{course.code}</span>, {course.title}, which focuses on
            predictive modeling. I built this site as a record of that course. This stores the work I submit and, as the term goes on, reflections on what I learned and what I still need to work on.
          </p>
          <p>
            A lot of IT work is about building systems that store and display data. This course looks at the next
            step: using that data to estimate what is likely to happen. My first deliverable here, a{' '}
            <Link to={`${course.path}/articles/predictive-modeling-2026`}>research article on predictive modeling in
            2026</Link>, explains why I think that step matters and lists the specific skills I want to build.
          </p>

        </div>

        <aside aria-label="Profile summary">
          <dl className="fact-list">
            <div><dt>Name</dt><dd>{profile.name}</dd></div>
            <div><dt>Program</dt><dd>{profile.program} ({profile.programShort})</dd></div>
            <div><dt>Year level</dt><dd>{profile.yearLevel}</dd></div>
            <div><dt>Course</dt><dd><span translate="no">{course.code}</span><br />{course.title}</dd></div>
            <div><dt>Course focus</dt><dd>{course.focus}</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  )
}
