// Single source of truth for the ePortfolio's content.
// To post a new output, add an entry to `outputs` below and it will appear
// on the home page (if newest) and on the Deliverables page.

export const profile = {
  name: 'Xyrone Edmund Zamudio',
  shortName: 'Xyrone Zamudio',
  initials: 'XZ',
  program: 'Bachelor of Science in Information Technology',
  programShort: 'BSIT',
  yearLevel: '3rd Year',
  // Optional portrait for the home page. Put the image in /public (e.g. public/profile.jpg)
  // and set photo: '/profile.jpg'. Until then a monogram panel is shown.
  photo: '/profile.jpg',
}

export const course = {
  code: 'ITC-C506-301I',
  shortCode: 'ITC-C506',
  title: 'ITE Elective 3',
  focus: 'Predictive Modeling',
  path: '/itc-c506',
}

export const outputs = [
  {
    id: 'ww-p1-predictive-modeling-2026',
    kind: 'Research article',
    activity: 'Lab Exercise WW-P1',
    title: 'Why Businesses in 2026 Run on Predictions',
    author: 'Xyrone Edmund Zamudio',
    date: '2026-12-17',
    href: '/itc-c506/articles/predictive-modeling-2026',
    cta: 'Read the Article',
    sourcesCited: 6,
    caption:
      'An article on how companies use predictive models for real-time decisions and operational resilience, based on six sources published between 2022 and 2025. It closes by setting out the skills I hope to build in ITC-C506. It matters to this portfolio because it explains why I think this course is worth taking.',
    // Optional: add a learning reflection here once written, e.g.
    // reflection: { growth: '…', critique: '…', goals: { shortTerm: '…', longTerm: '…' } },
    reflection: null,
  },
]

export const formatDate = (iso) =>
  new Intl.DateTimeFormat('en-PH', { year: 'numeric', month: 'long', day: 'numeric' }).format(
    new Date(`${iso}T00:00:00`),
  )
