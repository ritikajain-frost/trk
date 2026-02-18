import homeVideo from '../assets/Home page.mp4'
import aboutVideo from '../assets/About page.webm'
import p1 from '../assets/Project1.webp'
import p2 from '../assets/Project2.webp'
import p3 from '../assets/Project3.webp'
import { Link } from '../lib/router'

function MediaTile({
  to,
  title,
  meta,
  tag,
  image,
  video,
}: {
  to: string
  title: string
  meta?: string
  tag?: string
  image?: string
  video?: string
}) {
  return (
    <Link to={to} className="tile" aria-label={title}>
      <div className="tile__media" aria-hidden="true">
        {video ? (
          <video className="tile__video" src={video} autoPlay muted loop playsInline preload="metadata" />
        ) : image ? (
          <img className="tile__img" src={image} alt="" loading="lazy" />
        ) : null}
        <div className="tile__overlay" />
      </div>
      <div className="tile__content">
        {tag ? <div className="tile__tag">{tag}</div> : null}
        <div className="tile__title">{title}</div>
        {meta ? <div className="tile__meta">{meta}</div> : null}
      </div>
    </Link>
  )
}

export function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          <video
            className="hero__video"
            src={homeVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="hero__overlay" />
        </div>

        <div className="container hero__content">
          <div className="hero__kicker">TRK Property Group</div>
          <h1 className="hero__title">The pursuit of smarter living</h1>
          <p className="hero__sub">Modern residences and mixed-use places — designed to last.</p>

          <div className="hero__cta">
            <Link to="/projects" className="btn btn--primary" aria-label="View projects">
              View projects
            </Link>
            <Link to="/contact" className="btn btn--ghost" aria-label="Schedule a tour">
              Schedule a tour
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head section__head--tight">
            <h2 className="section__title">Projects</h2>
            <Link to="/projects" className="text-link" aria-label="Explore all projects">
              View all →
            </Link>
          </div>

          <div className="mediaGrid">
            <div className="mediaGrid__main">
              <MediaTile
                to="/projects"
                title="Harbor Heights"
                meta="Waterfront"
                tag="Now selling"
                image={p1}
              />
            </div>
            <div className="mediaGrid__side">
              <MediaTile to="/projects" title="Avenue Gardens" meta="City core" tag="Delivered" image={p2} />
              <MediaTile to="/projects" title="Skyline Lofts" meta="Arts district" tag="Coming soon" image={p3} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head section__head--tight">
            <h2 className="section__title">Studio</h2>
            <div className="section__sub">Development · Design · Delivery</div>
          </div>

          <div className="tiles2">
            <MediaTile to="/about" title="About TRK" meta="Our approach" tag="Watch" video={aboutVideo} />
            <MediaTile to="/news" title="News" meta="Updates & releases" tag="Read" image={p2} />
          </div>

          <div className="centerCta">
            <Link to="/contact" className="btn btn--primary" aria-label="Get in touch">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

