import Hero from '@/components/Hero'
import About from '@/components/About'
import Capabilities from '@/components/Capabilities'
import Highlights from '@/components/Highlights'
import Contact from '@/components/Contact'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-dark">
      <Navigation />
      <Hero />
      <About />
      <Capabilities />
      <Highlights />
      <Contact />
    </main>
  )
}
