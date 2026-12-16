import { NavLink } from 'react-router-dom'
import { course } from '../data/site.js'

const cls = ({ isActive }) => (isActive ? 'active' : undefined)

export default function SideNav() {
  return (
    <nav className="side-nav" aria-label={`${course.shortCode} sections`}>
      <div>
        <h2>
          <span translate="no">{course.shortCode}</span>
        </h2>
        <ul>
          <li><NavLink to={course.path} end className={cls}>Course Overview</NavLink></li>
          <li><NavLink to={`${course.path}/articles/predictive-modeling-2026`} className={cls}>Research Article</NavLink></li>
          <li><NavLink to="/deliverables" className={cls}>Deliverables</NavLink></li>
        </ul>
      </div>
    </nav>
  )
}
