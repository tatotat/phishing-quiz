import React from 'react'

export default function StartScreen({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
         style={{ background: 'var(--eq-bg)' }}>
      <div className="w-full max-w-lg space-y-8 animate-slide-up">

        <div className="flex justify-center">
          <img src="/logo.png" alt="eQualitie" className="h-10 object-contain" />
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--eq-text)' }}>
            Phishing Awareness Quiz
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--eq-text-mid)' }}>
            Can you spot the attack? Test your ability to identify advanced social engineering —
            the techniques used daily against organisations like yours.
          </p>
        </div>

        <div className="card p-5 space-y-3">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--eq-blue)' }}>What to expect</h2>
          <ul className="space-y-3">
            {[
              ['🧪', '10 questions drawn from a pool of 30', 'Different mix every attempt'],
              ['🎯', 'Technical-depth scenarios', 'Headers, homographs, OAuth, DNS tricks and more'],
              ['💬', 'Instant feedback per answer', 'Detailed explanation + pro tip'],
              ['📊', 'Scored results with risk gauge', 'Category breakdown and targeted advice'],
            ].map(([icon, title, sub]) => (
              <li key={title} className="flex items-start gap-3">
                <span className="text-lg shrink-0">{icon}</span>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--eq-text)' }}>{title}</p>
                  <p className="text-xs" style={{ color: 'var(--eq-text-sub)' }}>{sub}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-xs" style={{ color: 'var(--eq-text-mute)' }}>
          Educational simulation — no credentials or personal data collected.
        </p>

        <button onClick={onStart} className="btn-primary">
          Start Quiz →
        </button>
      </div>
    </div>
  )
}
