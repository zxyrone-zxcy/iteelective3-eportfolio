import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import Article from './pages/Article.jsx'
import Course from './pages/Course.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Deliverables from './pages/Deliverables.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="itc-c506" element={<Course />} />
        <Route path="deliverables" element={<Deliverables />} />
        <Route path="itc-c506/articles/predictive-modeling-2026" element={<Article />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
