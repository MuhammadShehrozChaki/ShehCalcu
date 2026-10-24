import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { ToolsHub } from './components/ToolsHub.jsx'
import { Benefits } from './components/Benefits.jsx'
import { SeoContent } from './components/SeoContent.jsx'
import { FAQ } from './components/FAQ.jsx'
import { Footer } from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#tools">
        Skip to calculators
      </a>
      <Header />
      <main>
        <Hero />
        <ToolsHub />
        <Benefits />
        <SeoContent />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
