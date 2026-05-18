import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { HelpCircle, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Tooltip({ tip }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0, placement: 'top' })
  const triggerRef = useRef(null)
  const tooltipRef = useRef(null)

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    const tipWidth = 280
    const tipHeight = 110
    const margin = 8
    const viewportW = window.innerWidth
    const viewportH = window.innerHeight

    let placement = 'top'
    let top = rect.top - tipHeight - margin
    if (top < 8) {
      placement = 'bottom'
      top = rect.bottom + margin
    }
    let left = rect.left + rect.width / 2 - tipWidth / 2
    if (left < 8) left = 8
    if (left + tipWidth > viewportW - 8) left = viewportW - tipWidth - 8
    if (top + tipHeight > viewportH - 8) top = viewportH - tipHeight - 8
    setPos({ top: top + window.scrollY, left: left + window.scrollX, placement })
  }, [open])

  useEffect(() => {
    if (!open) return
    const onScroll = () => setOpen(false)
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const onDocClick = (e) => {
      if (
        tooltipRef.current && !tooltipRef.current.contains(e.target) &&
        triggerRef.current && !triggerRef.current.contains(e.target)
      ) {
        setOpen(false)
      }
    }
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDocClick)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDocClick)
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v) }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={(e) => {
          // Keep open if cursor moves toward the tooltip
          const related = e.relatedTarget
          if (related && tooltipRef.current && related instanceof Node && tooltipRef.current.contains(related)) return
          setOpen(false)
        }}
        aria-label="Astuce d'examen"
        className="inline-flex items-center justify-center align-baseline mx-0.5 text-cyber-primary hover:text-cyber-primaryDark opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
      >
        <HelpCircle size={16} strokeWidth={2.2} />
      </button>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={tooltipRef}
              initial={{ opacity: 0, y: pos.placement === 'top' ? 4 : -4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.1 } }}
              transition={{ duration: 0.15 }}
              style={{ position: 'absolute', top: pos.top, left: pos.left, width: 280, zIndex: 9999 }}
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              className="pointer-events-auto"
            >
              <div className="bg-cyber-dark text-cyber-darkText rounded-lg shadow-2xl border border-slate-700 p-3.5 text-sm leading-snug relative">
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-1.5 right-1.5 text-slate-400 hover:text-white p-0.5 md:hidden"
                  aria-label="Fermer"
                >
                  <X size={14} />
                </button>
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 shrink-0 text-cyber-primary">
                    <HelpCircle size={15} />
                  </div>
                  <p className="text-slate-200 pr-3">{tip}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
