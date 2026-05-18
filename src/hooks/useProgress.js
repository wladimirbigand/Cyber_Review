import { useEffect, useState, useCallback } from 'react'
import { chapters } from '../data/chapters.js'

const STORAGE_KEY = 'cyber-review-progress-v1'

function defaultProgress() {
  const obj = {}
  chapters.forEach((c) => {
    obj[c.id] = {
      currentStep: 0,
      stepsRead: [],
      quizScore: null,
      completed: false,
    }
  })
  return obj
}

function loadProgress() {
  if (typeof window === 'undefined') return defaultProgress()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultProgress()
    const parsed = JSON.parse(raw)
    const def = defaultProgress()
    Object.keys(def).forEach((id) => {
      if (parsed[id]) def[id] = { ...def[id], ...parsed[id] }
    })
    return def
  } catch {
    return defaultProgress()
  }
}

export default function useProgress() {
  const [progress, setProgress] = useState(() => loadProgress())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore quota errors
    }
  }, [progress])

  const setCurrentStep = useCallback((chapterId, stepIndex) => {
    setProgress((prev) => ({
      ...prev,
      [chapterId]: { ...prev[chapterId], currentStep: stepIndex },
    }))
  }, [])

  const markStepRead = useCallback((chapterId, stepIndex) => {
    setProgress((prev) => {
      const cur = prev[chapterId]
      const read = new Set(cur.stepsRead)
      read.add(stepIndex)
      return {
        ...prev,
        [chapterId]: { ...cur, stepsRead: [...read].sort((a, b) => a - b) },
      }
    })
  }, [])

  const setQuizScore = useCallback((chapterId, score) => {
    setProgress((prev) => {
      const ch = chapters.find((c) => c.id === chapterId)
      const allStepsRead = ch ? prev[chapterId].stepsRead.length >= ch.steps.length : false
      return {
        ...prev,
        [chapterId]: {
          ...prev[chapterId],
          quizScore: score,
          completed: allStepsRead && score === ch.quiz.length,
        },
      }
    })
  }, [])

  const markCompleted = useCallback((chapterId) => {
    setProgress((prev) => ({
      ...prev,
      [chapterId]: { ...prev[chapterId], completed: true },
    }))
  }, [])

  const resetAll = useCallback(() => {
    const def = defaultProgress()
    setProgress(def)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }, [])

  return { progress, setCurrentStep, markStepRead, setQuizScore, markCompleted, resetAll }
}
