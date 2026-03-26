import React, { useState } from 'react'
import ScenarioDisplay from './ScenarioDisplay'
import FeedbackOverlay from './FeedbackOverlay'

export default function QuizScreen({ questions, onComplete }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [answers, setAnswers] = useState([])

  const q = questions[current]
  const isLast = current === questions.length - 1
  const progress = ((current + (submitted ? 1 : 0)) / questions.length) * 100

  function handleSelect(id) {
    if (submitted) return
    setSelected(id)
  }

  function handleSubmit() {
    if (!selected || submitted) return
    const correct = selected === q.correct
    setSubmitted(true)
    setAnswers((prev) => [...prev, { chosen: selected, correct }])
  }

  function handleNext() {
    if (isLast) {
      onComplete([...answers])
    } else {
      setCurrent((c) => c + 1)
      setSelected(null)
      setSubmitted(false)
    }
  }

  function getOptionClass(optId) {
    if (!submitted) return `option-btn${selected === optId ? ' selected' : ''}`
    if (optId === q.correct) return 'option-btn correct'
    if (optId === selected && selected !== q.correct) return 'option-btn wrong'
    return 'option-btn disabled'
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4" style={{ background: 'var(--eq-bg)' }}>
      <div className="w-full max-w-2xl space-y-5">

        <div className="flex justify-center mb-2">
          <img src="/logo.png" alt="eQualitie" className="h-7 object-contain" />
        </div>

        <div className="flex items-center justify-between text-xs" style={{ color: 'var(--eq-text-sub)' }}>
          <span className="font-medium">{q.icon} {q.category}</span>
          <span>
            Question <span className="font-bold" style={{ color: 'var(--eq-text)' }}>{current + 1}</span> of {questions.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-1 rounded-full overflow-hidden" style={{ background: 'var(--eq-track)' }}>
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%`, background: 'var(--eq-orange)' }}
          />
        </div>

        <div className="animate-slide-up">
          <ScenarioDisplay scenario={q.scenario} />
        </div>

        <h2 className="font-semibold text-base leading-snug" style={{ color: 'var(--eq-text)' }}>
          {q.question}
        </h2>

        <div className="animate-slide-up space-y-2.5">
          {!submitted ? (
            <>
              {q.options.map((opt) => (
                <button key={opt.id} className={getOptionClass(opt.id)} onClick={() => handleSelect(opt.id)}>
                  <span className="font-mono text-xs mr-2 uppercase" style={{ color: 'var(--eq-blue)' }}>
                    {opt.id}.
                  </span>
                  {opt.text}
                </button>
              ))}
              <button onClick={handleSubmit} disabled={!selected} className="btn-primary mt-1">
                Submit Answer
              </button>
            </>
          ) : (
            <>
              {q.options.map((opt) => (
                <div key={opt.id} className={getOptionClass(opt.id)}>
                  <span className="font-mono text-xs mr-2 uppercase" style={{ color: 'var(--eq-blue)' }}>
                    {opt.id}.
                  </span>
                  {opt.text}
                  {opt.id === q.correct && (
                    <span className="ml-2 text-xs font-semibold" style={{ color: '#065f46' }}>← Correct</span>
                  )}
                </div>
              ))}
              <FeedbackOverlay
                isCorrect={selected === q.correct}
                explanation={q.explanation}
                tip={q.tip}
                onNext={handleNext}
                isLast={isLast}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
