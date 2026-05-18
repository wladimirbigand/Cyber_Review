import { useEffect, useMemo, useState } from 'react'
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { chapters } from '../data/chapters.js'
import useProgress from '../hooks/useProgress.js'
import StepView from '../components/Chapter/StepView.jsx'
import Stepper from '../components/Chapter/Stepper.jsx'
import Quiz from '../components/Quiz/Quiz.jsx'
import Recap from '../components/Recap/Recap.jsx'

// Phases:
//  - step (0..n-1)        : view step #i
//  - phase === 'quiz'     : quiz
//  - phase === 'recap'    : recap

export default function ChapterPage() {
  const { chapterId } = useParams()
  const navigate = useNavigate()
  const chapter = chapters.find((c) => String(c.id) === String(chapterId))
  const { progress, setCurrentStep, markStepRead, setQuizScore } = useProgress()

  if (!chapter) return <Navigate to="/" replace />

  const totalSteps = chapter.steps.length
  const initialStep = Math.min(progress[chapter.id]?.currentStep ?? 0, totalSteps + 1)
  // currentStep semantics:
  //  0..totalSteps-1 -> step view
  //  totalSteps      -> quiz
  //  totalSteps + 1  -> recap
  const [stepIndex, setStepIndex] = useState(initialStep)

  useEffect(() => {
    setCurrentStep(chapter.id, stepIndex)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [stepIndex, chapter.id, setCurrentStep])

  const inSteps = stepIndex < totalSteps
  const inQuiz = stepIndex === totalSteps
  const inRecap = stepIndex === totalSteps + 1

  const goNext = () => {
    if (inSteps) {
      markStepRead(chapter.id, stepIndex)
    }
    setStepIndex((s) => Math.min(s + 1, totalSteps + 1))
  }
  const goPrev = () => setStepIndex((s) => Math.max(0, s - 1))

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-cyber-textSoft mb-5 flex items-center gap-1.5 no-print">
        <Link to="/" className="hover:text-cyber-primary inline-flex items-center gap-1">
          <Home size={14} />
          Accueil
        </Link>
        <ChevronRight size={14} />
        <span className="text-cyber-text font-medium">Chapitre {chapter.id}</span>
      </nav>

      {/* Chapter header */}
      <header className="mb-6 sm:mb-8">
        <div className="font-mono text-xs text-cyber-textSoft tracking-wider mb-1">
          CHAPITRE {String(chapter.id).padStart(2, '0')}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-cyber-text leading-tight">
          {chapter.title}
        </h1>
        <p className="text-cyber-textSoft mt-2 leading-relaxed">{chapter.objective}</p>
      </header>

      {/* Stepper */}
      <div className="mb-6 no-print">
        <Stepper steps={chapter.steps} current={stepIndex} hasQuiz={true} />
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {inSteps && (
          <StepView
            key={`step-${stepIndex}`}
            step={chapter.steps[stepIndex]}
            stepIndex={stepIndex}
            totalSteps={totalSteps}
            onPrev={goPrev}
            onNext={goNext}
            isLast={stepIndex === totalSteps - 1}
          />
        )}
        {inQuiz && (
          <Quiz
            key="quiz"
            quiz={chapter.quiz}
            onFinish={(score) => {
              setQuizScore(chapter.id, score)
            }}
            onReviewSteps={() => setStepIndex(0)}
            onViewRecap={() => setStepIndex(totalSteps + 1)}
            onHome={() => navigate('/')}
          />
        )}
        {inRecap && (
          <Recap
            key="recap"
            chapter={chapter}
            onHome={() => navigate('/')}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
