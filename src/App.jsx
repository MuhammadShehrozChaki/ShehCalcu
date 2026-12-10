import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { ToolsHub } from './components/ToolsHub.jsx'
import { SeoContent } from './components/SeoContent.jsx'
import { FAQ } from './components/FAQ.jsx'
import { Footer } from './components/Footer.jsx'
import { PageToolContext, useToolRoute } from './lib/useToolRoute.js'

export default function App() {
  const { pageToolId, selectedId, navigate } = useToolRoute()

  return (
    <PageToolContext.Provider value={pageToolId}>
      <a className="skip-link" href="#tools">
        Skip to calculators
      </a>
      <Header />
      <main>
        {/* On a calculator's own page its heading is the h1, so the general intro is left out. */}
        {pageToolId ? null : <Hero />}
        <ToolsHub selectedId={selectedId} onSelect={navigate} />
        <SeoContent pageToolId={pageToolId} />
        <FAQ />
      </main>
      <Footer />
    </PageToolContext.Provider>
  )
}
