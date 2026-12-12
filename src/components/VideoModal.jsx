import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function VideoModal({ src, title, onClose }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    videoRef.current?.play().catch(() => {})
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} demo video`}
      className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-4xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute bottom-full right-0 mb-2 p-1 text-white"
        >
          <X size={32} />
        </button>
        <video ref={videoRef} src={src} controls playsInline className="max-h-[80vh] w-full rounded-lg bg-black" />
      </div>
    </div>
  )
}
