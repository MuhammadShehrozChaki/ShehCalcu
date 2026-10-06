import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Calculator } from './components/Calculator.jsx'
import { HowItWorks } from './components/HowItWorks.jsx'
import { Features } from './components/Features.jsx'
import { SeoContent } from './components/SeoContent.jsx'
import { FAQ } from './components/FAQ.jsx'
import { Footer } from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#calculator">
        Skip to calculator
      </a>
      <Header />
      <main>
        <Hero />
        <Calculator />
        <HowItWorks />
        <Features />
        <SeoContent />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
