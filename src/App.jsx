import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useFrames } from './hooks/useFrames'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WatchScrollAnimation from './components/WatchScrollAnimation'
import {
  SavoirFaire,
  Mecanisme,
  DesignElegance,
  CallToAction,
  Footer,
} from './components/Sections'

/** Lit la couleur réelle du fond de l'image 001 pour raccorder le site sans démarcation. */
function sampleBackground(img) {
  try {
    const c = document.createElement('canvas')
    c.width = c.height = 1
    const ctx = c.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(img, 6, 6, 1, 1, 0, 0, 1, 1)
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
    document.documentElement.style.setProperty('--frame-bg', `rgb(${r}, ${g}, ${b})`)
  } catch { /* on garde #050505 */ }
}

export default function App() {
  const { frames, progress, failed } = useFrames()
  const ready = Boolean(frames)

  useEffect(() => {
    if (frames) sampleBackground(frames[0])
  }, [frames])

  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden'
  }, [ready])

  return (
    <>
      <AnimatePresence>
        {!ready && <LoadingScreen progress={progress} failed={failed} />}
      </AnimatePresence>

      {ready && (
        <>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
          >
            Aller au contenu
          </a>
          <Navbar />
          <main id="contenu">
            <Hero ready={ready} />
            <WatchScrollAnimation frames={frames} />
            <SavoirFaire />
            <Mecanisme />
            <DesignElegance />
            <CallToAction />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}
