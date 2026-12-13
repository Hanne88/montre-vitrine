import { useCallback, useEffect, useRef } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion'
import { FRAME_COUNT } from '../hooks/useFrames'

const CAPTIONS = [
  { at: 0.0, text: "L'art de la précision." },
  { at: 0.25, text: 'Chaque détail compte.' },
  { at: 0.5, text: 'La précision au cœur du mécanisme.' },
  { at: 0.75, text: 'Une ingénierie sans compromis.' },
  { at: 0.95, text: "L'excellence, jusque dans l'invisible." },
]

function Caption({ progress, at, text }) {
  const first = at === 0
  const last = at >= 0.95
  const input = first
    ? [0, 0.06, 0.12]
    : last
      ? [at - 0.08, at - 0.03, 1]
      : [at - 0.08, at - 0.03, at + 0.03, at + 0.08]
  const output = first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]

  const opacity = useTransform(progress, input, output)
  const y = useTransform(progress, input, first ? [0, 0, -10] : last ? [10, 0, 0] : [10, 0, 0, -10])

  return (
    <motion.p
      style={{ opacity, y }}
      className="absolute inset-0 flex items-center justify-center px-5 text-center font-display text-[clamp(1.45rem,3.2vw,2.35rem)] font-medium leading-tight text-white sm:px-10"
    >
      {text}
    </motion.p>
  )
}

export default function WatchScrollAnimation({ frames }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const currentIndex = useRef(0)
  const rafId = useRef(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })
  const barScale = useTransform(progress, [0, 1], [0, 1])

  const draw = useCallback(
    (index) => {
      const canvas = canvasRef.current
      const img = frames?.[index]
      if (!canvas || !img || !img.naturalWidth) return
      const ctx = canvas.getContext('2d')
      const { width: cw, height: ch } = canvas

      ctx.clearRect(0, 0, cw, ch)
      const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
    },
    [frames]
  )

  const schedule = useCallback(
    (index) => {
      cancelAnimationFrame(rafId.current)
      rafId.current = requestAnimationFrame(() => draw(index))
    },
    [draw]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      draw(currentIndex.current)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => { ro.disconnect(); cancelAnimationFrame(rafId.current) }
  }, [draw])

  useMotionValueEvent(progress, 'change', (p) => {
    const clamped = Math.min(1, Math.max(0, p))
    const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(clamped * (FRAME_COUNT - 1))))
    if (index !== currentIndex.current) {
      currentIndex.current = index
      schedule(index)
    }
  })

  return (
    <section id="scroll-animation" ref={containerRef} className="relative h-[200vh] sm:h-[300vh] lg:h-[300vh]">
      <div className="sticky top-0 flex h-dvh flex-col">
        <div className="flex min-h-0 flex-1 flex-col pt-16">
          <canvas ref={canvasRef} className="block min-h-0 w-full flex-1" aria-label="Décomposition de la montre au défilement" />
        </div>

        <div className="relative shrink-0 border-t border-white/10 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="h-px w-full bg-white/10">
            <motion.div style={{ scaleX: barScale }} className="h-full w-full origin-left bg-silver" />
          </div>
          <div className="relative h-[6.25rem] sm:h-28">
            {CAPTIONS.map((c) => (
              <Caption key={c.at} progress={progress} {...c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
