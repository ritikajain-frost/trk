import { Layout } from './components/Layout'
import { Route, Router } from './lib/router'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { News } from './pages/News'
import { Projects } from './pages/Projects'

export default function App() {
  return (
    <Router>
      <Layout>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
      </Layout>
    </Router>
  )
}
