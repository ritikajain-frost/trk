import { Link } from '../lib/router'
import heroImage from '../assets/Project2.webp'

type NewsItem = {
  date: string
  title: string
  source: string
}

const NEWS: NewsItem[] = [
  {
    date: '29.09.2022',
    title: 'TRK unveils new look',
    source: 'TRK News',
  },
  {
    date: '31.07.2022',
    title: 'Residential development proposed for 140 Central Avenue',
    source: 'Brisbane Development',
  },
  {
    date: '28.07.2022',
    title: 'Indooroopilly set to welcome new apartment development',
    source: 'Urban.com.au',
  },
]

export function News() {
  return (
    <div className="page">
      <section className="newsHero">
        <div className="newsHero__media" aria-hidden="true">
          <img className="newsHero__img" src={heroImage} alt="" />
          <div className="newsHero__overlay" />
        </div>
        <div className="container newsHero__content">
          <h1 className="pageHero__title">The pursuit of smarter living</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="newsList" role="list">
            {NEWS.map((n) => (
              <a
                key={n.title}
                className="newsRow"
                href="#"
                onClick={(e) => e.preventDefault()}
                role="listitem"
              >
                <div className="newsRow__meta">
                  <div className="newsRow__source">{n.source}</div>
                  <div className="newsRow__date">{n.date}</div>
                </div>
                <div className="newsRow__title">{n.title}</div>
                <div className="newsRow__cta">Read more &gt;</div>
              </a>
            ))}
          </div>

          <div className="callout">
            <div>
              <div className="callout__title">Join the list</div>
              <div className="muted">Pre-launch availability · private tours</div>
            </div>
            <Link to="/contact" className="btn btn--primary" aria-label="Join list">
              Join the list
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

