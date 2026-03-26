import React, { useMemo } from 'react'

const CORRECT_MESSAGES = [
  'Correct! Nice catch! 🎯',
  'Spot on! 🎯',
  'Right — you spotted it.',
  'Exactly right. Well done.',
]
const WRONG_MESSAGES = [
  "Not quite — this one's worth studying.",
  'Incorrect — a common trap. Read on.',
  "That one catches a lot of people.",
  "Tricky — here's what to look for.",
]

export default function FeedbackOverlay({ isCorrect, explanation, tip, onNext, isLast }) {
  const message = useMemo(
    () => isCorrect
      ? CORRECT_MESSAGES[Math.floor(Math.random() * CORRECT_MESSAGES.length)]
      : WRONG_MESSAGES[Math.floor(Math.random() * WRONG_MESSAGES.length)],
    [isCorrect]
  )

  return (
    <div className="animate-fade-in space-y-3 mt-1">
      <div className="rounded-xl p-4" style={{
        background: isCorrect ? 'rgba(5,150,105,0.06)' : 'rgba(220,53,69,0.06)',
        border: `1px solid ${isCorrect ? 'rgba(5,150,105,0.3)' : 'rgba(220,53,69,0.3)'}`,
      }}>
        <div className="flex items-start gap-3">
          <span className="text-xl shrink-0 mt-0.5">{isCorrect ? '✅' : '❌'}</span>
          <div>
            <p className="font-bold text-sm mb-1" style={{ color: isCorrect ? '#065f46' : '#991b1b' }}>
              {message}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--eq-text)' }}>
              {explanation}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl p-4" style={{
        background: 'rgba(12,74,110,0.05)',
        border: '1px solid rgba(12,74,110,0.14)',
      }}>
        <span className="text-base shrink-0">💡</span>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--eq-text-mid)' }}>
          <span className="font-semibold" style={{ color: 'var(--eq-text)' }}>Pro tip: </span>
          {tip}
        </p>
      </div>

      <button onClick={onNext} className="btn-primary mt-2">
        {isLast ? 'See My Results →' : 'Next Question →'}
      </button>
    </div>
  )
}
