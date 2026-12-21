import { SmoothScroll } from './components/SmoothScroll'
import { Nav } from './components/Nav'
import { Abstract, Hero, Marquee } from './components/Hero'
import { BuildLog } from './components/BuildLog'
import { Stack } from './components/Stack'
import { Results } from './components/Results'
import { Hardware } from './components/Hardware'
import { Gallery } from './components/Gallery'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Abstract />
        <BuildLog />
        <Stack />
        <Results />
        <Hardware />
        <Gallery />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
