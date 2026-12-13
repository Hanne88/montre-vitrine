import { motion } from 'framer-motion'

export default function LoadingScreen({ progress, failed }) {
  const pct = Math.round(progress * 100)
  const stuck = progress >= 1 && failed > 0

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      role="status"
      aria-live="polite"
    >
      <p className="font-display text-4xl tracking-wide text-white">Hanne</p>
      <p className="mt-2 text-[11px] tracking-[0.32em] text-white/45">HN</p>

      <div className="mt-10 h-px w-full max-w-[220px] bg-white/10" aria-hidden="true">
        <div
          className="h-full bg-silver transition-[width] duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-4 text-sm tabular-nums text-white/50">{pct} %</p>

      {stuck && (
        <div className="mt-8 flex max-w-sm flex-col items-center gap-4 text-center">
          <p className="text-sm leading-relaxed text-white/60">
            Les images de la montre n'ont pas pu être chargées. Vérifiez le dossier public/frames/.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-sm text-white"
          >
            Réessayer
          </button>
        </div>
      )}
    </motion.div>
  )
}
