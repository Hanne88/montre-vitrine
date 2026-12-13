import { useEffect, useState } from 'react'

export const FRAME_COUNT = 40
export const frameSrc = (i) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`

/** Précharge les 40 images, dans l'ordre numérique. */
export function useFrames() {
  const [frames, setFrames] = useState(null)
  const [progress, setProgress] = useState(0)
  const [failed, setFailed] = useState(0)

  useEffect(() => {
    let cancelled = false
    let done = 0
    let errors = 0

    const imgs = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image()
      img.decoding = 'async'
      const finish = (ok) => {
        if (cancelled) return
        done += 1
        if (!ok) {
          errors += 1
          setFailed(errors)
        }
        setProgress(done / FRAME_COUNT)
        // Une image manquante ne doit pas bloquer tout le site.
        if (done === FRAME_COUNT && errors < FRAME_COUNT) setFrames(imgs)
      }
      img.onload = () => finish(true)
      img.onerror = () => finish(false)
      img.src = frameSrc(i)
      return img
    })

    return () => { cancelled = true }
  }, [])

  return { frames, progress, failed }
}
