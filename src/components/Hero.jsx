import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export default function Hero({ ready }) {
  const videoRef = useRef(null)

  // Respecte « réduire les animations » : on garde l'image fixe.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
    }
  }, [])

  return (
    <section id="top" className="relative h-dvh min-h-[600px] overflow-hidden">
      {/* Vidéo plein écran, façon « cover » en conservant le ratio 16:9 */}
      <div className="absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 aspect-video w-[max(100%,177.78dvh)] -translate-x-1/2 -translate-y-1/2 lg:-translate-x-[40%] lg:[mask-image:linear-gradient(to_right,transparent,black_22%)]"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src="/videos/hero.mp4"
            poster="/videos/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Chronographe Hanne HN posé sur une ardoise noire"
          />
          {/* Cache le filigrane de la vidéo (haut droite) */}
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 h-[14%] w-[26%] bg-[#07080a] [mask-image:radial-gradient(ellipse_at_top_right,black_55%,transparent_100%)]"
          />
        </div>
      </div>

      {/* Fondus : lisibilité du texte + raccord avec la suite du site */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{ background: 'linear-gradient(to top, var(--frame-bg), transparent)' }}
      />

      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end gap-6 px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24 xl:px-16"
        initial={{ opacity: 0, y: 18 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[11px] uppercase tracking-[0.32em] text-silver/80">
          Chronographe · Acier
        </p>
        <h1 className="max-w-[12ch] font-display text-[clamp(3rem,7vw,5.6rem)] font-medium leading-[0.92] tracking-tight text-white">
          L'excellence dans chaque détail.
        </h1>
        <p className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
          Une lecture nette, un boîtier tenu, un module où chaque pièce a sa place.
          Conçue pour rester lisible, au poignet comme dans le temps.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#scroll-animation"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-silver"
          >
            Explorer
            <ArrowDown size={16} />
          </a>
          <a
            href="#mecanisme"
            className="inline-flex min-h-11 items-center rounded-full px-4 text-sm text-white/75 transition-colors hover:text-white"
          >
            Voir le mécanisme
          </a>
        </div>
      </motion.div>
    </section>
  )
}
