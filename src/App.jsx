import React, { useState, useCallback } from 'react'
import StartScreen from './components/StartScreen'
import QuizScreen from './components/QuizScreen'
import ResultsScreen from './components/ResultsScreen'
import { getShuffledQuestions } from './data/questions'

function newSession() {
  return crypto.randomUUID()
}

function loadSession() {
  try {
    const raw = sessionStorage.getItem('phishing_quiz_session')
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

function saveSession(data) {
  sessionStorage.setItem('phishing_quiz_session', JSON.stringify(data))
}

function clearSession() {
  sessionStorage.removeItem('phishing_quiz_session')
}

export default function App() {
  const [screen, setScreen] = useState(() => {
    // Resume an in-progress session if the user refreshed mid-quiz
    const session = loadSession()
    if (session?.screen === 'results') return 'results'
    return 'start'
  })

  const [sessionId, setSessionId] = useState(() => {
    return loadSession()?.sessionId || newSession()
  })

  const [questions, setQuestions] = useState(() => {
    const session = loadSession()
    const sid = session?.sessionId || newSession()
    return getShuffledQuestions(sid)
  })

  const [answers, setAnswers] = useState(() => {
    return loadSession()?.answers || []
  })

  const handleStart = useCallback(() => {
    const sid = newSession()
    const qs = getShuffledQuestions(sid)
    setSessionId(sid)
    setQuestions(qs)
    setAnswers([])
    saveSession({ sessionId: sid, screen: 'quiz' })
    setScreen('quiz')
  }, [])

  const handleComplete = useCallback((finalAnswers) => {
    setAnswers(finalAnswers)
    saveSession({ sessionId, answers: finalAnswers, screen: 'results' })
    setScreen('results')
  }, [sessionId])

  const handleRestart = useCallback(() => {
    clearSession()
    setScreen('start')
  }, [])

  if (screen === 'start') return <StartScreen onStart={handleStart} />
  if (screen === 'quiz')
    return <QuizScreen questions={questions} onComplete={handleComplete} />
  if (screen === 'results')
    return <ResultsScreen answers={answers} questions={questions} onRestart={handleRestart} />

  return null
}
