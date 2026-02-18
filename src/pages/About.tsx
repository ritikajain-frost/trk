import aboutVideo from '../assets/About page.webm'
import p1 from '../assets/Project1.webp'
import p2 from '../assets/Project2.webp'
import p3 from '../assets/Project3.webp'
import { Link } from '../lib/router'

function Chip({ children }: { children: React.ReactNode }) {
  return <div className="chip">{children}</div>
}

export function About() {
  return (
    <div className="page">
      <section className="aboutHero">
        <div className="aboutHero__media" aria-hidden="true">
          <video
            className="aboutHero__video"
            src={aboutVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="aboutHero__overlay" />
        </div>

        <div className="container aboutHero__content">
          <h1 className="pageHero__title">Design-led development.</h1>
          <div className="hero__cta">
            <Link to="/projects" className="btn btn--primary" aria-label="See TRK projects">
              See projects
            </Link>
            <Link to="/contact" className="btn btn--ghost" aria-label="Work with TRK">
              Work with us
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head section__head--tight">
            <h2 className="section__title">Principles</h2>
            <div className="chipRow">
              <Chip>Material honesty</Chip>
              <Chip>Neighborhood-first</Chip>
              <Chip>Operational care</Chip>
              <Chip>Sustainable by default</Chip>
            </div>
          </div>

          <div className="tiles3">
            <Link to="/projects" className="tile" aria-label="Portfolio image 1">
              <div className="tile__media" aria-hidden="true">
                <img className="tile__img" src={p1} alt="" loading="lazy" />
                <div className="tile__overlay" />
              </div>
              <div className="tile__content">
                <div className="tile__title">Craft</div>
                <div className="tile__meta">Details that age well</div>
              </div>
            </Link>
            <Link to="/projects" className="tile" aria-label="Portfolio image 2">
              <div className="tile__media" aria-hidden="true">
                <img className="tile__img" src={p2} alt="" loading="lazy" />
                <div className="tile__overlay" />
              </div>
              <div className="tile__content">
                <div className="tile__title">Light</div>
                <div className="tile__meta">Daylight-first planning</div>
              </div>
            </Link>
            <Link to="/projects" className="tile" aria-label="Portfolio image 3">
              <div className="tile__media" aria-hidden="true">
                <img className="tile__img" src={p3} alt="" loading="lazy" />
                <div className="tile__overlay" />
              </div>
              <div className="tile__content">
                <div className="tile__title">Calm</div>
                <div className="tile__meta">Spaces that feel quiet</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="callout">
            <div>
              <div className="callout__title">Work with TRK</div>
              <div className="muted">Sales · partnerships · media</div>
            </div>
            <Link to="/contact" className="btn btn--primary" aria-label="Contact TRK">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

