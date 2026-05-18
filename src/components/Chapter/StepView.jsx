import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react'
import StepContent from './StepContent.jsx'

const READ_DELAY_MS = 5000

export default function StepView({ step, stepIndex, totalSteps, onPrev, onNext, isLast }) {
  const [remaining, setRemaining] = useState(READ_DELAY_MS / 1000)

  useEffect(() => {
    setRemaining(READ_DELAY_MS / 1000)
    const start = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - start
      const left = Math.max(0, Math.ceil((READ_DELAY_MS - elapsed) / 1000))
      setRemaining(left)
      if (elapsed >= READ_DELAY_MS) clearInterval(interval)
    }, 200)
    return () => clearInterval(interval)
  }, [stepIndex])

  const unlocked = remaining === 0

  return (
    <motion.article
      key={stepIndex}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-cyber-border rounded-2xl p-6 sm:p-8 shadow-card"
    >
      <div className="flex items-center gap-3 mb-2 text-xs font-mono uppercase tracking-wider text-cyber-textSoft">
        <span>Étape {stepIndex + 1} / {totalSteps}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-cyber-text mb-6 leading-tight">
        {step.title}
      </h2>

      <StepContent step={step} />

      <div className="mt-8 pt-6 border-t border-cyber-border flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <button
          onClick={onPrev}
          disabled={stepIndex === 0}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-cyber-text bg-white border border-cyber-border hover:bg-cyber-bg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
          Étape précédente
        </button>

        <button
          onClick={onNext}
          disabled={!unlocked}
          className={[
            'inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all',
            unlocked
              ? 'bg-cyber-primary hover:bg-cyber-primaryDark text-white shadow-sm hover:shadow-md'
              : 'bg-cyber-border text-cyber-textSoft cursor-not-allowed',
          ].join(' ')}
        >
          {unlocked ? (
            <>
              {isLast ? 'Aller au quiz' : 'Étape suivante'}
              <ChevronRight size={16} />
            </>
          ) : (
            <>
              <Lock size={14} />
              Prenez le temps de lire… ({remaining}s)
            </>
          )}
        </button>
      </div>
    </motion.article>
  )
}
