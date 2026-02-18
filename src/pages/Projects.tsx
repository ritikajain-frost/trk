import p1 from '../assets/Project1.webp'
import p2 from '../assets/Project2.webp'
import p3 from '../assets/Project3.webp'
import { Link } from '../lib/router'

type Project = {
  name: string
  location: string
  status: 'Now selling' | 'Coming soon' | 'Delivered'
  type: string
  image: string
}

const PROJECTS: Project[] = [
  {
    name: 'Harbor Heights',
    location: 'Waterfront District',
    status: 'Now selling',
    type: 'Premium residences',
    image: p1,
  },
  {
    name: 'Avenue Gardens',
    location: 'City Core',
    status: 'Delivered',
    type: 'Courtyard living',
    image: p2,
  },
  {
    name: 'Skyline Lofts',
    location: 'Arts District',
    status: 'Coming soon',
    type: 'Loft collection',
    image: p3,
  },
]

function StatusPill({ status }: { status: Project['status'] }) {
  const tone =
    status === 'Now selling' ? 'pill--good' : status === 'Delivered' ? 'pill--neutral' : 'pill--warn'
  return <div className={`pill ${tone}`}>{status}</div>
}

export function Projects() {
  return (
    <div className="page projectsPage">
      {/* <div className="container projectsIntro">
        <h1 className="projectsIntro__title">The pursuit of smarter living.</h1>
      </div> */}

      <div className="projectsStack" aria-label="Projects">
        {PROJECTS.map((p) => (
          <Link key={p.name} to="/contact" className="projectHero" aria-label={`Enquire about ${p.name}`}>
            <div className="projectHero__media" aria-hidden="true">
              <img src={p.image} alt="" loading="lazy" />
              <div className="projectHero__overlay" />
            </div>

            <div className="projectHero__content">
              <div className="projectHero__top">
                <StatusPill status={p.status} />
              </div>
              <div className="projectHero__bottom">
                <div className="projectHero__title">{p.name}</div>
                <div className="projectHero__meta">{p.location}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="container">
        <div className="projectsBottom">
          <Link to="/contact" className="btn btn--primary" aria-label="Enquire about projects">
            Enquire
          </Link>
          <div className="muted">Sales · partnerships · media</div>
        </div>
      </div>
    </div>
  )
}

