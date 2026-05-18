import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ChevronRight, Trophy, RotateCcw, Home, Sparkles } from 'lucide-react'

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

function QCM({ q, selected, onSelect, locked }) {
  return (
    <div className="space-y-2.5">
      {q.options.map((opt, i) => {
        const isCorrect = i === q.answer
        const isSelected = selected === i
        const showAsCorrect = locked && isCorrect
        const showAsWrong = locked && isSelected && !isCorrect
        return (
          <button
            key={i}
            onClick={() => !locked && onSelect(i)}
            disabled={locked}
            className={[
              'w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border transition-all',
              showAsCorrect ? 'border-cyber-success bg-emerald-50' :
              showAsWrong ? 'border-cyber-error bg-red-50' :
              isSelected ? 'border-cyber-primary bg-cyber-primaryLight' :
              'border-cyber-border bg-white hover:border-cyber-primary/40 hover:bg-cyber-bg',
              locked ? 'cursor-default' : 'cursor-pointer',
            ].join(' ')}
          >
            <div className={[
              'w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-bold',
              showAsCorrect ? 'border-cyber-success bg-cyber-success text-white' :
              showAsWrong ? 'border-cyber-error bg-cyber-error text-white' :
              isSelected ? 'border-cyber-primary bg-cyber-primary text-white' :
              'border-cyber-border text-cyber-textSoft',
            ].join(' ')}>
              {showAsCorrect ? <Check size={13} /> : showAsWrong ? <X size={13} /> : String.fromCharCode(65 + i)}
            </div>
            <span className="text-sm text-cyber-text">{opt}</span>
          </button>
        )
      })}
    </div>
  )
}

function TF({ q, selected, onSelect, locked }) {
  const options = [
    { label: 'Vrai', value: true },
    { label: 'Faux', value: false },
  ]
  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((opt) => {
        const isCorrect = opt.value === q.answer
        const isSelected = selected === opt.value
        const showAsCorrect = locked && isCorrect
        const showAsWrong = locked && isSelected && !isCorrect
        return (
          <button
            key={opt.label}
            onClick={() => !locked && onSelect(opt.value)}
            disabled={locked}
            className={[
              'px-5 py-4 rounded-xl border-2 font-semibold transition-all',
              showAsCorrect ? 'border-cyber-success bg-emerald-50 text-cyber-success' :
              showAsWrong ? 'border-cyber-error bg-red-50 text-cyber-error' :
              isSelected ? 'border-cyber-primary bg-cyber-primaryLight text-cyber-primary' :
              'border-cyber-border bg-white text-cyber-text hover:border-cyber-primary/50',
              locked ? 'cursor-default' : 'cursor-pointer',
            ].join(' ')}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

function Match({ q, selected, onSelect, locked }) {
  // selected is an object { defId: termId }
  const shuffledDefs = useMemo(() => shuffle(q.defs), [q])
  const value = selected ?? {}

  const handlePick = (defId, termId) => {
    if (locked) return
    const next = { ...value }
    // Ensure each term is unique
    Object.keys(next).forEach((k) => {
      if (next[k] === termId) delete next[k]
    })
    next[defId] = termId
    onSelect(next)
  }

  return (
    <div className="space-y-3">
      {shuffledDefs.map((d) => {
        const chosen = value[d.id]
        const isCorrect = chosen === d.id
        return (
          <div key={d.id} className={[
            'rounded-xl border p-4 transition-all',
            locked ? (isCorrect ? 'border-cyber-success bg-emerald-50' : 'border-cyber-error bg-red-50') : 'border-cyber-border bg-white',
          ].join(' ')}>
            <div className="text-sm text-cyber-text mb-2.5 leading-relaxed">{d.text}</div>
            <div className="flex flex-wrap gap-2">
              {q.terms.map((t) => {
                const isPicked = chosen === t.id
                const correctChoice = locked && isPicked && d.id === t.id
                const wrongChoice = locked && isPicked && d.id !== t.id
                return (
                  <button
                    key={t.id}
                    onClick={() => handlePick(d.id, t.id)}
                    disabled={locked}
                    className={[
                      'px-3 py-1.5 rounded-lg text-sm font-medium border transition-all',
                      correctChoice ? 'border-cyber-success bg-cyber-success text-white' :
                      wrongChoice ? 'border-cyber-error bg-cyber-error text-white' :
                      isPicked ? 'border-cyber-primary bg-cyber-primary text-white' :
                      'border-cyber-border bg-white text-cyber-text hover:border-cyber-primary/50',
                      locked ? 'cursor-default' : 'cursor-pointer',
                    ].join(' ')}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function isMatchCorrect(q, selected) {
  if (!selected) return false
  return q.defs.every((d) => selected[d.id] === d.id)
}

function isAnswerCorrect(q, selected) {
  if (q.type === 'qcm') return selected === q.answer
  if (q.type === 'tf') return selected === q.answer
  if (q.type === 'match') return isMatchCorrect(q, selected)
  return false
}

function isAnswered(q, selected) {
  if (q.type === 'qcm') return Number.isInteger(selected)
  if (q.type === 'tf') return typeof selected === 'boolean'
  if (q.type === 'match') return selected && q.defs.every((d) => selected[d.id] != null)
  return false
}

export default function Quiz({ quiz, onFinish, onReviewSteps, onViewRecap, onHome }) {
  const [step, setStep] = useState('intro') // intro | playing | done
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [locked, setLocked] = useState(false)

  const q = quiz[index]
  const selected = answers[index]
  const allLocked = locked
  const correct = isAnswerCorrect(q, selected)

  const score = quiz.reduce((acc, qq, i) => acc + (isAnswerCorrect(qq, answers[i]) ? 1 : 0), 0)

  const handleValidate = () => {
    setLocked(true)
  }

  const handleNext = () => {
    if (index < quiz.length - 1) {
      setIndex(index + 1)
      setLocked(false)
    } else {
      setStep('done')
      onFinish?.(score)
    }
  }

  const handleRetry = () => {
    setIndex(0)
    setAnswers({})
    setLocked(false)
    setStep('playing')
  }

  if (step === 'intro') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-cyber-border rounded-2xl p-8 sm:p-10 shadow-card text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyber-accent/10 text-cyber-accent mb-5">
          <Sparkles size={28} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-cyber-text mb-2">C'est l'heure du Quiz !</h2>
        <p className="text-cyber-textSoft mb-6 max-w-md mx-auto">
          5 questions pour valider votre compréhension du chapitre. Feedback immédiat à chaque réponse.
        </p>
        <button
          onClick={() => setStep('playing')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-cyber-primary hover:bg-cyber-primaryDark text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition-all"
        >
          Démarrer le quiz
          <ChevronRight size={16} />
        </button>
      </motion.div>
    )
  }

  if (step === 'done') {
    let message = ''
    let tone = 'text-cyber-text'
    if (score === quiz.length) { message = 'Parfait ! Ce chapitre est maîtrisé.'; tone = 'text-cyber-success' }
    else if (score >= 3) { message = 'Bien joué, mais revois les points manqués.'; tone = 'text-cyber-warning' }
    else { message = 'Ce chapitre mérite une relecture attentive.'; tone = 'text-cyber-error' }

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-cyber-border rounded-2xl p-8 shadow-card text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyber-primaryLight text-cyber-primary mb-4">
          <Trophy size={28} />
        </div>
        <div className="text-sm font-medium text-cyber-textSoft uppercase tracking-wider">Résultat</div>
        <div className="text-6xl font-extrabold text-cyber-text my-2 tabular-nums">
          {score}<span className="text-cyber-textSoft text-3xl font-bold">/{quiz.length}</span>
        </div>
        <p className={`font-semibold ${tone} mb-6`}>{message}</p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleRetry}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg border border-cyber-border bg-white hover:bg-cyber-bg font-medium text-sm"
          >
            <RotateCcw size={15} />
            Refaire le quiz
          </button>
          <button
            onClick={onReviewSteps}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg border border-cyber-border bg-white hover:bg-cyber-bg font-medium text-sm"
          >
            Revoir les étapes
          </button>
          <button
            onClick={onViewRecap}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-cyber-primary hover:bg-cyber-primaryDark text-white font-semibold text-sm shadow-sm"
          >
            Voir le récap'
            <ChevronRight size={15} />
          </button>
          <button
            onClick={onHome}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg border border-cyber-border bg-white hover:bg-cyber-bg font-medium text-sm"
          >
            <Home size={15} />
            Accueil
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-white border border-cyber-border rounded-2xl p-6 sm:p-8 shadow-card"
    >
      <div className="flex items-center justify-between mb-1 text-xs font-mono uppercase tracking-wider text-cyber-textSoft">
        <span>Question {index + 1} / {quiz.length}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyber-primaryLight text-cyber-primary">
          {q.type === 'qcm' ? 'QCM' : q.type === 'tf' ? 'Vrai / Faux' : 'Association'}
        </span>
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-cyber-text mb-6 leading-snug">{q.question}</h3>

      <div className="mb-6">
        {q.type === 'qcm' && (
          <QCM q={q} selected={selected} onSelect={(i) => setAnswers({ ...answers, [index]: i })} locked={allLocked} />
        )}
        {q.type === 'tf' && (
          <TF q={q} selected={selected} onSelect={(v) => setAnswers({ ...answers, [index]: v })} locked={allLocked} />
        )}
        {q.type === 'match' && (
          <Match q={q} selected={selected} onSelect={(v) => setAnswers({ ...answers, [index]: v })} locked={allLocked} />
        )}
      </div>

      <AnimatePresence>
        {allLocked && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mb-5 rounded-xl border-l-4 p-4 ${correct ? 'border-cyber-success bg-emerald-50' : 'border-cyber-error bg-red-50'}`}
          >
            <div className={`font-semibold mb-1 flex items-center gap-1.5 ${correct ? 'text-cyber-success' : 'text-cyber-error'}`}>
              {correct ? <Check size={16} /> : <X size={16} />}
              {correct ? 'Bonne réponse !' : 'Réponse incorrecte'}
            </div>
            <p className="text-sm text-cyber-text leading-relaxed">{q.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        {!allLocked ? (
          <button
            onClick={handleValidate}
            disabled={!isAnswered(q, selected)}
            className={[
              'inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all',
              isAnswered(q, selected)
                ? 'bg-cyber-primary hover:bg-cyber-primaryDark text-white shadow-sm'
                : 'bg-cyber-border text-cyber-textSoft cursor-not-allowed',
            ].join(' ')}
          >
            Valider ma réponse
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-cyber-primary hover:bg-cyber-primaryDark text-white font-semibold text-sm shadow-sm"
          >
            {index < quiz.length - 1 ? 'Question suivante' : 'Voir mon score'}
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </motion.div>
  )
}
