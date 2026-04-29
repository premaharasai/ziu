import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'

interface LoaderProps {
  onComplete: () => void
}

const EXIT_DURATION = 600

export default function Loader({ onComplete }: LoaderProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const [videoFailed, setVideoFailed] = useState(false)
  const completedRef = useRef(false)

  const finish = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    setProgress(100)
    setTimeout(() => {
      setVisible(false)
      setTimeout(onComplete, EXIT_DURATION)
    }, 150)
  }, [onComplete])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Hard deadline: if nothing plays within 6 s, show fallback then exit
    const hardDeadline = setTimeout(() => {
      setVideoFailed(true)
      setTimeout(finish, 1500)
    }, 6000)

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress(Math.round((video.currentTime / video.duration) * 100))
      }
    }

    const handleEnded = () => {
      clearTimeout(hardDeadline)
      finish()
    }

    // When the video element itself errors (all sources failed)
    const handleError = () => {
      clearTimeout(hardDeadline)
      setVideoFailed(true)
      setTimeout(finish, 1500)
    }

    // Detect when no source can be loaded (fires before error on some browsers)
    const handleEmptied = () => {
      // video.error will be set if the browser truly can't load anything
    }

    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('ended', handleEnded)
    video.addEventListener('error', handleError)
    video.addEventListener('emptied', handleEmptied)

    // If the video has no playable sources, readyState stays 0 and no events fire.
    // Poll after 1.5 s; if still nothing loaded, switch to fallback.
    const checkPlayable = setTimeout(() => {
      if (video.readyState === 0 && !completedRef.current) {
        clearTimeout(hardDeadline)
        setVideoFailed(true)
        setTimeout(finish, 1500)
      }
    }, 1500)

    return () => {
      clearTimeout(hardDeadline)
      clearTimeout(checkPlayable)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('ended', handleEnded)
      video.removeEventListener('error', handleError)
      video.removeEventListener('emptied', handleEmptied)
    }
  }, [finish])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: EXIT_DURATION / 1000, ease: [0.7, 0, 0.3, 1] }}
        >
          {videoFailed ? (
            <motion.img
              src="/logos/ziu-monogram-black.png"
              alt="Ziu Studio"
              className="w-24 h-24 object-contain"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
            />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-contain"
            >
              <source src="/loader/ziu-loader.webm" type="video/webm" />
              <source src="/loader/ziu-loader.mp4" type="video/mp4" />
              <source src="/loader/ziu-loader.mov" type="video/quicktime" />
            </video>
          )}

          <div className="absolute bottom-8 left-8">
            <span className="eyebrow text-raisin tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>

          <div className="absolute bottom-8 right-8">
            <span className="eyebrow text-raisin">ZIU — STUDIO</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
