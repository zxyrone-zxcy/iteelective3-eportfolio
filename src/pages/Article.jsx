import Breadcrumbs from '../components/Breadcrumbs.jsx'
import Pager from '../components/Pager.jsx'
import SideNav from '../components/SideNav.jsx'
import PipelineFigure from '../components/figures/PipelineFigure.jsx'
import { course, formatDate, outputs, profile } from '../data/site.js'

const output = outputs.find((o) => o.id === 'ww-p1-predictive-modeling-2026')

const sections = [
  { id: 'looking-ahead', title: 'From Looking Back to Looking Ahead' },
  { id: 'real-work', title: 'Where Predictive Models Do Real Work' },
  { id: 'warnings', title: 'What the Research Keeps Warning About' },
  { id: 'expectations', title: 'What I Expect From ITC-C506' },
  { id: 'references', title: 'References' },
]

const doi = (id) => (
  <a href={`https://doi.org/${id}`} target="_blank" rel="noopener noreferrer">
    https://doi.org/{id}
  </a>
)

export default function Article() {
  return (
    <div className="wrap">
      <title>{`${output.title} | ${profile.name}`}</title>
      <div className="docs with-toc" style={{ paddingTop: 'var(--s-xl)' }}>
        <SideNav />

        <article className="prose">
          <Breadcrumbs
            items={[
              { to: '/', label: 'Home' },
              { to: '/deliverables', label: 'Deliverables' },
              { label: 'Research Article' },
            ]}
          />
          <p className="eyebrow" style={{ marginTop: 'var(--s-md)' }}>
            {output.kind} · {output.activity}
          </p>
          <h1 style={{ marginBottom: 'var(--s-md)' }}>{output.title}</h1>
          <p className="lead">
            How companies use predictive models for real-time decisions and operational resilience, what recent
            research says about it, and what I hope to learn in <span translate="no">{course.shortCode}</span>.
          </p>
          <p className="article-meta">
            <span>
              By <strong>{output.author}</strong>
            </span>
            <span>
              <time dateTime={output.date}>{formatDate(output.date)}</time>
            </span>
            <span translate="no">
              {course.code} · {course.title}
            </span>
          </p>

          <div style={{ marginTop: 'var(--s-xl)' }}>
            <p>
              When I hear “predictive modeling,” the first picture in my head is still a classroom one: a scatter
              plot, a line drawn through it, and a question about what y will be when x is 10. That picture isn’t
              wrong, but it is small. In 2026, companies use the same basic idea to decide how much stock to order
              for tomorrow, when to take a machine offline for repair, and which part of a supply chain is most
              likely to break next. This article looks at how that works in practice, what research from the past
              few years says about it, and what I want to learn in ITC-C506 as a result.
            </p>

            <h2 id="looking-ahead">From Looking Back to Looking Ahead</h2>
            <p>
              For a long time, most business analytics looked backward. A dashboard showed last quarter’s sales, and
              a manager decided what to do about it. Predictive models change the order of things. They estimate what
              is likely to happen, so a decision can be made before a problem shows up instead of after.
            </p>
            <p>
              Adoption is now broad, but the results are uneven. McKinsey’s 2025 global survey found that 88 percent
              of respondents said their organizations use AI in at least one business function, up from 78 percent a
              year earlier. Only 39 percent, though, reported any effect on EBIT at the enterprise level (McKinsey
              &amp; Company, 2025). These are self-reported survey answers, so I read them as a sense of direction,
              not as proof. The gap still says something. Plenty of companies have models. Far fewer have tied those
              models to everyday decisions closely enough for the effect to show up in profit.
            </p>

            <PipelineFigure number={1} />

            <h2 id="real-work">Where Predictive Models Do Real Work</h2>
            <p>
              Retail demand forecasting is one of the clearest examples. The M5 competition asked teams to forecast
              42,840 daily sales series from Walmart, arranged in a hierarchy that runs from single products in single
              stores up to total sales (Makridakis et al., 2022). Thousands of teams took part. Most of the top
              solutions were built on LightGBM, a gradient-boosted tree method, and the organizers found that machine
              learning approaches beat the standard statistical benchmarks on this data. The dataset also included
              prices and calendar events, and the authors note that this kind of explanatory information helped
              accuracy. For a store, a slightly better forecast means fewer empty shelves and less stock that expires
              before it sells. It also lets an ordering system adjust ahead of a holiday or a price change instead of
              reacting a week late.
            </p>
            <p>
              Manufacturing is a second area. Serradilla et al. (2022) reviewed deep learning models for predictive
              maintenance, where sensor readings from equipment are used to detect anomalies, trace their causes, and
              estimate how much useful life a part has left. The idea is practical: repair a machine shortly before it
              fails, rather than after it breaks or on a fixed schedule that replaces parts too early. The review also
              discusses open problems, and one of them stood out to me. Labeled failure data is hard to come by, which
              makes sense when companies work hard to keep their machines from failing in the first place.
            </p>
            <p>
              Supply chains are the third. The disruptions of the pandemic years made resilience a planning goal in
              its own right. Ivanov (2023) describes an “intelligent digital twin,” a digital model of a physical
              supply chain that collects data, runs analytics, and lets planners stress-test the network against
              disruptions before they happen. Prediction is one part of that system. It works alongside simulation,
              optimization, and the human decision-making rules that the twin is built to mimic.
            </p>

            <h2 id="warnings">What the Research Keeps Warning About</h2>
            <p>
              Reading these papers side by side, I noticed that their warnings overlap more than their success
              stories do.
            </p>
            <p>
              The first warning is about data. Whang et al. (2023) point out that a large share of machine learning
              work goes into preparing data, and that many real-world datasets are small, dirty, biased, or even
              deliberately poisoned. A model trained on messy records gives confident answers that can be wrong. In a
              system that makes decisions in real time, that may be worse than having no model at all, because people
              tend to trust the number on the screen.
            </p>
            <p>
              The second is that a more complex model is not automatically a better one. Petropoulos et al. (2022), a
              long review written by a large group of forecasting researchers, gives a lot of space to how forecasts
              should be evaluated, including comparing new methods against simple benchmarks and reporting uncertainty
              instead of a single number. A forecast of 500 units is less useful to a planner than a range like 450 to
              560, because the range is what tells them how much safety stock to hold.
            </p>
            <p>
              The third is about people and process. Ivanov’s digital twin builds human decision rules into its
              design, and McKinsey’s survey links stronger results to organizations that redesigned their workflows,
              not only the tools they bought. A prediction helps only if someone, or some system, acts on it in time.
            </p>
            <p>
              So when companies talk about real-time decisions and operational resilience, the model is only one
              piece. The rest is clean data, honest testing, and a process that lets people respond quickly when the
              forecast changes.
            </p>

            <h2 id="expectations">What I Expect From ITC-C506</h2>
            <p>
              This research shaped what I hope to get out of the course, and it lines up closely with the four
              topics we will cover.
            </p>
            <p>
              In Introduction to Predictive Analytics, I want a clear sense of what predictive analytics is and isn’t. The step from describing the past to
              estimating the future sounds simple, but the McKinsey numbers suggest that many organizations still
              struggle to make it pay off.
            </p>
            <p>
              Data Cleaning is the topic I expect to use most in
              practice. After reading Whang et al., I want to learn how to deal with missing values, duplicates,
              outliers, and inconsistent formats, and how to tell whether a cleaning step is fixing the data or quietly
              changing what it says.
            </p>
            <p>
              For K-Nearest Neighbors, I want to understand how
              it predicts from similar past cases, how the choice of k and the distance measure affect the result, and
              why it is so sensitive to feature scaling. It is a simple method, and simple methods are exactly the
              kind of benchmark Petropoulos et al. recommend comparing against.
            </p>
            <p>
              Linear Regression is where I hope to go deepest. It is
              often the first model a business tries because its coefficients can be explained to someone without a
              statistics background. I want to be able to fit one, check its assumptions, read its output, and
              measure its error on data it hasn’t seen.
            </p>
            <p>
              Beyond the individual methods, I want to build the habits the research treats as basic: splitting data
              properly, choosing an error measure that fits the problem, and being upfront about uncertainty. LightGBM
              pipelines and supply chain digital twins are well past the scope of one elective. The foundations come
              first, and this course is where I get to build them.
            </p>

            <h2 id="references">References</h2>
            <ol className="references">
              <li>
                Ivanov, D. (2023). Intelligent digital twin (iDT) for supply chain stress-testing, resilience, and
                viability. <i>International Journal of Production Economics, 263</i>, Article 108938.{' '}
                {doi('10.1016/j.ijpe.2023.108938')}
              </li>
              <li>
                Makridakis, S., Spiliotis, E., &amp; Assimakopoulos, V. (2022). M5 accuracy competition: Results,
                findings, and conclusions. <i>International Journal of Forecasting, 38</i>(4), 1346–1364.{' '}
                {doi('10.1016/j.ijforecast.2021.11.013')}
              </li>
              <li>
                McKinsey &amp; Company. (2025, November 5). <i>The state of AI in 2025: Agents, innovation, and
                transformation</i>.{' '}
                <a
                  href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025
                </a>
              </li>
              <li>
                Petropoulos, F., Apiletti, D., Assimakopoulos, V., Babai, M. Z., Barrow, D. K., Ben Taieb, S.,
                Bergmeir, C., Bessa, R. J., Bijak, J., Boylan, J. E., Browell, J., Carnevale, C., Castle, J. L.,
                Cirillo, P., Clements, M. P., Cordeiro, C., Cyrino Oliveira, F. L., De Baets, S., Dokumentov, A., …
                Ziel, F. (2022). Forecasting: Theory and practice. <i>International Journal of Forecasting, 38</i>(3),
                705–871. {doi('10.1016/j.ijforecast.2021.11.001')}
              </li>
              <li>
                Serradilla, O., Zugasti, E., Rodriguez, J., &amp; Zurutuza, U. (2022). Deep learning models for
                predictive maintenance: A survey, comparison, challenges and prospects. <i>Applied Intelligence,
                52</i>(10), 10934–10964. {doi('10.1007/s10489-021-03004-y')}
              </li>
              <li>
                Whang, S. E., Roh, Y., Song, H., &amp; Lee, J.-G. (2023). Data collection and quality challenges in
                deep learning: A data-centric AI perspective. <i>The VLDB Journal, 32</i>(4), 791–813.{' '}
                {doi('10.1007/s00778-022-00775-9')}
              </li>
            </ol>
          </div>

          <Pager
            label="Article"
            prev={{ to: course.path, title: 'Course Overview' }}
            next={{ to: '/deliverables', title: 'Deliverables' }}
          />
        </article>

        <aside className="toc" aria-label="On this page">
          <div>
            <h2>On This Page</h2>
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
