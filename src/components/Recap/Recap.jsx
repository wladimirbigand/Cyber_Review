import { motion } from 'framer-motion'
import { BookOpen, AlertTriangle, ListChecks, Printer, Home, Sparkles } from 'lucide-react'

export default function Recap({ chapter, onHome }) {
  const recap = chapter.recap

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-cyber-border rounded-2xl p-6 sm:p-8 shadow-card print-container"
    >
      <div className="flex items-start justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyber-primary bg-cyber-primaryLight px-2.5 py-1 rounded-full mb-2">
            <Sparkles size={12} />
            Récapitulatif
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-cyber-text leading-tight">
            Chapitre {chapter.id} — Récap'
          </h2>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-cyber-border bg-white hover:bg-cyber-bg text-sm font-medium text-cyber-text"
        >
          <Printer size={15} />
          Imprimer
        </button>
      </div>

      {/* Définitions */}
      <section className="mb-8">
        <h3 className="font-semibold text-cyber-text mb-3 flex items-center gap-2">
          <BookOpen size={17} className="text-cyber-primary" />
          Définitions clés
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {recap.definitions.map((d, i) => (
            <div key={i} className="rounded-xl border border-cyber-border bg-cyber-bg p-3.5">
              <div className="font-semibold text-cyber-text text-sm mb-0.5">{d.term}</div>
              <div className="text-sm text-cyber-textSoft leading-relaxed">{d.def}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pièges d'examen */}
      <section className="mb-8">
        <h3 className="font-semibold text-cyber-text mb-3 flex items-center gap-2">
          <AlertTriangle size={17} className="text-cyber-warning" />
          Pièges d'examen classiques
        </h3>
        <ul className="space-y-2">
          {recap.examTraps.map((t, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-cyber-text leading-relaxed">
              <span className="text-cyber-warning mt-1.5 shrink-0">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyber-warning" />
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Points clés */}
      <section className="mb-2">
        <h3 className="font-semibold text-cyber-text mb-3 flex items-center gap-2">
          <ListChecks size={17} className="text-cyber-success" />
          Points clés à retenir
        </h3>
        <div className="concept-block">
          <ul className="space-y-2.5">
            {recap.keyPoints.map((p, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed">
                <span className="text-cyber-primary mt-1.5 shrink-0">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyber-primary" />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="no-print mt-8 pt-6 border-t border-cyber-border flex justify-end">
        <button
          onClick={onHome}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-cyber-primary hover:bg-cyber-primaryDark text-white font-semibold text-sm shadow-sm"
        >
          <Home size={15} />
          Retour à l'accueil
        </button>
      </div>
    </motion.div>
  )
}
