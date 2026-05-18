import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, RotateCcw, Sparkles, BookOpen } from 'lucide-react'
import { chapters, generalContext } from '../data/chapters.js'
import useProgress from '../hooks/useProgress.js'
import ChapterCard from '../components/Home/ChapterCard.jsx'
import ProgressBar from '../components/UI/ProgressBar.jsx'
import ConfirmModal from '../components/UI/ConfirmModal.jsx'

export default function Home() {
  const { progress, resetAll } = useProgress()
  const [expanded, setExpanded] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const completedCount = chapters.filter((c) => progress[c.id]?.completed).length
  const globalPct = Math.round((completedCount / chapters.length) * 100)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 bg-cyber-primaryLight text-cyber-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
          <Sparkles size={13} />
          BTS SIO — Révisions interactives
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-cyber-text tracking-tight">
          Cyber Review
        </h1>
        <p className="text-cyber-textSoft text-lg mt-3 max-w-2xl mx-auto">
          {generalContext.intro}
        </p>

        <div className="mt-5 flex justify-center">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 text-sm font-medium text-cyber-primary hover:text-cyber-primaryDark transition-colors"
          >
            <BookOpen size={16} />
            En savoir plus
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown size={16} />
            </motion.span>
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-6 mx-auto max-w-3xl bg-white border border-cyber-border rounded-2xl p-6 text-left shadow-card">
                <div className="grid sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-cyber-text mb-1">Matière</div>
                    <p className="text-cyber-textSoft">{generalContext.subject}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-cyber-text mb-1">Objectif</div>
                    <p className="text-cyber-textSoft">{generalContext.objective}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-cyber-text mb-1">Organisation</div>
                    <p className="text-cyber-textSoft">{generalContext.organization}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Global progress */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white border border-cyber-border rounded-2xl p-5 sm:p-6 shadow-card mb-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
          <div>
            <div className="font-semibold text-cyber-text">Progression globale</div>
            <div className="text-sm text-cyber-textSoft">
              {completedCount} chapitre{completedCount > 1 ? 's' : ''} terminé{completedCount > 1 ? 's' : ''} sur {chapters.length}
            </div>
          </div>
          <div className="text-2xl font-extrabold text-cyber-primary tabular-nums">{globalPct}%</div>
        </div>
        <ProgressBar value={globalPct} height="h-2.5" tone={globalPct === 100 ? 'success' : 'primary'} />
      </motion.div>

      {/* Chapter grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((c, i) => (
          <ChapterCard key={c.id} chapter={c} progress={progress[c.id]} index={i} />
        ))}
      </div>

      {/* Reset */}
      <div className="text-center mt-12">
        <button
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-2 text-sm text-cyber-textSoft hover:text-cyber-error transition-colors"
        >
          <RotateCcw size={14} />
          Réinitialiser ma progression
        </button>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Réinitialiser la progression ?"
        message="Toutes vos étapes lues, scores de quiz et chapitres complétés seront effacés. Cette action est irréversible."
        confirmLabel="Tout réinitialiser"
        cancelLabel="Annuler"
        tone="danger"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => { resetAll(); setConfirmOpen(false) }}
      />
    </div>
  )
}
