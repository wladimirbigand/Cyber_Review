import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Fingerprint, FileSignature, Lock, KeyRound, CheckCircle2, ChevronRight } from 'lucide-react'
import ProgressBar from '../UI/ProgressBar.jsx'

const iconMap = { Shield, Fingerprint, FileSignature, Lock, KeyRound }

export default function ChapterCard({ chapter, progress, index }) {
  const Icon = iconMap[chapter.icon] || Shield
  const totalSteps = chapter.steps.length
  const stepsRead = progress?.stepsRead?.length ?? 0
  const pct = Math.round((stepsRead / totalSteps) * 100)
  const completed = progress?.completed

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
    >
      <Link
        to={`/chapitre/${chapter.id}`}
        className="group block bg-white border border-cyber-border rounded-2xl p-6 shadow-card hover:shadow-cardHover transition-all duration-300 h-full relative overflow-hidden"
      >
        {completed && (
          <div className="absolute top-4 right-4 inline-flex items-center gap-1 bg-emerald-50 text-cyber-success text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-100">
            <CheckCircle2 size={13} />
            Complété
          </div>
        )}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-xl bg-cyber-primaryLight text-cyber-primary flex items-center justify-center shrink-0 group-hover:bg-cyber-primary group-hover:text-white transition-colors duration-300">
            <Icon size={22} strokeWidth={2} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-mono text-xs text-cyber-textSoft tracking-wider mb-1">CHAPITRE {String(chapter.id).padStart(2, '0')}</div>
            <h3 className="font-bold text-cyber-text text-lg leading-tight">{chapter.title}</h3>
          </div>
        </div>

        <p className="text-sm text-cyber-textSoft leading-relaxed mb-5 line-clamp-3">{chapter.objective}</p>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-cyber-textSoft font-medium">Progression</span>
            <span className="text-cyber-text font-semibold tabular-nums">{stepsRead} / {totalSteps} étapes</span>
          </div>
          <ProgressBar value={pct} tone={completed ? 'success' : 'primary'} />
        </div>

        <div className="mt-5 flex items-center justify-end text-sm font-medium text-cyber-primary group-hover:gap-2 transition-all">
          <span>Ouvrir</span>
          <ChevronRight size={16} className="ml-1 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </Link>
    </motion.div>
  )
}
