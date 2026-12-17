import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ScrubVideo from './components/ScrubVideo'

const HOME = '/hero.mp4?v=4'

export default function App() {
  return (
    <>
      <ScrubVideo src={HOME} playing={false} muted />
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  )
}
