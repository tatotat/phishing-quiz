import React from 'react'
import ScoreGauge, { getLevel } from './ScoreGauge'

const LEVEL_MESSAGES = {
  'High Risk':
    "You're highly vulnerable to phishing attacks right now. The good news: awareness is the first step. Study the areas below and consider sharing this quiz with your team.",
  'At Risk':
    "You caught some but phishers only need one opening. Focus on the categories you missed — they represent real attack vectors used against organisations daily.",
  Cautious:
    "You have a decent baseline but there are gaps. Review the missed categories and share this with colleagues — phishing defence is a team effort.",
  Aware:
    "Strong awareness. You spot most attacks. Polish the edges on your missed categories and you'll be a valuable first line of defence.",
  Expert:
    "Outstanding — a perfect score across a technically demanding set of scenarios. Consider helping train your colleagues.",
}

const CATEGORY_ADVICE = {
  'Email Spoofing':           'Always inspect the raw email address, not just the display name. Click the sender name to reveal it.',
  'Suspicious Links':         "Hover before clicking. Parse URLs right-to-left from the first '/' to find the real domain.",
  'Business Email Compromise':'Never process financial requests via email alone. Call the requester on a pre-established number.',
  'Smishing (SMS Phishing)':  "Never click links in unexpected SMS messages. Navigate to carrier sites directly.",
  'Credential Harvesting':    "Bookmark real login pages. HTTPS only means encrypted — it doesn't mean legitimate.",
  'Malicious Attachments':    "Enable file extensions in Windows Explorer. Never open unexpected attachments, especially .exe, .js, .docm.",
  'Vishing (Voice Phishing)': 'Caller ID can be spoofed. Hang up and call back using a number from your official directory.',
  'Social Engineering':       'Treat all requests for infrastructure details as security-sensitive. Report them to your security team.',
  'QR Code Phishing':         "QR codes hide their URL. Use a scanner that previews the URL before opening. Verify via a separate channel.",
  'Password Reset Scams':     "Navigate directly to services — never click email links to 'secure' your account.",
  'OAuth & App Permissions':  'Scrutinise every OAuth scope. Excessive permissions are a red flag even on real OAuth screens.',
  'DNS & Certificate Attacks':'Monitor Certificate Transparency logs for unexpected certs issued for your domains.',
  'Email Header Forgery':     'Check raw headers for SPF=fail, DKIM=fail, and mismatched Return-Path when acting on security emails.',
  'Homograph & Unicode Attacks': 'Copy suspicious URLs into a punycode decoder to reveal hidden Unicode substitutions.',
  'Advanced Malware Delivery':'Disable macros globally in Office. Real e-signature services never use .docm files.',
  'Spear Phishing':           'Personalised context is a red flag, not a green light. Navigate independently regardless of apparent legitimacy.',
  'Supply Chain Attacks':     "Run 'npm audit' and 'npm ls <pkg>' regularly. Use Snyk or Socket.dev for continuous monitoring.",
  'Browser & Extension Attacks': 'Never sideload extensions via Developer Mode. Install only from the official browser Web Store.',
  'Cloud Service Phishing':   'Consent screens on real OAuth hosts can still be malicious. Verify the requesting app identity independently.',
  'MFA Bypass Techniques':    'TOTP and SMS MFA are vulnerable to AiTM and SIM-swap. Migrate critical accounts to FIDO2/passkeys.',
}

export default function ResultsScreen({ answers, questions, onRestart }) {
  const score = answers.filter((a) => a.correct).length
  const total = questions.length
  const level = getLevel(score)

  const byCategory = {}
  questions.forEach((q, i) => {
    if (!byCategory[q.category]) byCategory[q.category] = { correct: 0, total: 0 }
    byCategory[q.category].total++
    if (answers[i]?.correct) byCategory[q.category].correct++
  })

  const missed  = Object.entries(byCategory).filter(([, v]) => v.correct < v.total).sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
  const perfect = Object.entries(byCategory).filter(([, v]) => v.correct === v.total)

  const cardStyle = { background: 'var(--eq-card)', border: '1px solid var(--eq-border)', borderRadius: 16, boxShadow: '0 1px 8px rgba(12,74,110,0.07)' }
  const divStyle  = { borderColor: 'var(--eq-border)' }

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4" style={{ background: 'var(--eq-bg)' }}>
      <div className="w-full max-w-2xl space-y-5 animate-slide-up">

        {/* Logo */}
        <div className="flex justify-center mb-1">
          <img src="/logo.png" alt="eQualitie" className="h-8 object-contain opacity-80" />
        </div>

        <div className="text-center">
          <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: 'var(--eq-blue)' }}>Quiz Complete</p>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--eq-text)' }}>Your Phishing Awareness Score</h1>
        </div>

        {/* Gauge card */}
        <div className="rounded-2xl p-6 flex flex-col items-center gap-4" style={cardStyle}>
          <ScoreGauge score={score} total={total} />
          <p className="text-sm text-center max-w-md leading-relaxed" style={{ color: 'var(--eq-text-mid)' }}>
            {LEVEL_MESSAGES[level.label]}
          </p>
        </div>

        {/* Per-question review */}
        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          <div className="px-5 py-3" style={{ borderBottom: '1px solid rgba(65,153,253,0.18)' }}>
            <h2 className="font-semibold text-sm" style={{ color: 'var(--eq-text)' }}>Question Review</h2>
          </div>
          <div>
            {questions.map((q, i) => {
              const ans = answers[i]
              const isCorrect = ans?.correct
              const chosen  = q.options.find((o) => o.id === ans?.chosen)
              const correct = q.options.find((o) => o.id === q.correct)
              return (
                <div key={q.id} className="px-5 py-4" style={{ borderBottom: '1px solid rgba(65,153,253,0.1)' }}>
                  <div className="flex items-start gap-2.5">
                    <span className="text-base shrink-0 mt-0.5">{isCorrect ? '✅' : '❌'}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-snug" style={{ color: 'var(--eq-text-mid)' }}>
                        <span className="mr-1.5" style={{ color: 'var(--eq-blue)' }}>Q{i + 1}.</span>
                        {q.question}
                      </p>
                      {!isCorrect && (
                        <div className="mt-1.5 space-y-0.5">
                          <p className="text-xs" style={{ color: '#991b1b' }}>Your answer: {chosen?.text || 'No answer'}</p>
                          <p className="text-xs" style={{ color: '#065f46' }}>Correct: {correct?.text}</p>
                        </div>
                      )}
                    </div>
                    <span className="text-xs shrink-0 px-2 py-0.5 rounded-full" style={{ background: 'rgba(12,74,110,0.08)', color: 'var(--eq-blue)' }}>
                      {q.icon} {q.category}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Areas to improve */}
        {missed.length > 0 && (
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            <div className="px-5 py-3 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(65,153,253,0.18)' }}>
              <span style={{ color: 'var(--eq-orange)' }}>⚠️</span>
              <h2 className="font-semibold text-sm" style={{ color: 'var(--eq-text)' }}>Areas to Strengthen</h2>
            </div>
            <div>
              {missed.map(([cat, stats]) => (
                <div key={cat} className="px-5 py-4 space-y-2" style={{ borderBottom: '1px solid rgba(65,153,253,0.1)' }}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold" style={{ color: 'var(--eq-text)' }}>{cat}</span>
                    <span className="text-xs" style={{ color: 'var(--eq-text-sub)' }}>{stats.correct}/{stats.total} correct</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(12,74,110,0.1)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${(stats.correct / stats.total) * 100}%`, background: 'var(--eq-orange)' }}
                    />
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--eq-text-sub)' }}>
                    {CATEGORY_ADVICE[cat]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Strong areas */}
        {perfect.length > 0 && (
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            <div className="px-5 py-3 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(65,153,253,0.18)' }}>
              <span style={{ color: '#00b755' }}>🛡</span>
              <h2 className="font-semibold text-sm" style={{ color: 'var(--eq-text)' }}>Strong Areas</h2>
            </div>
            <div className="px-5 py-4 flex flex-wrap gap-2">
              {perfect.map(([cat]) => (
                <span key={cat} className="text-xs font-medium px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(0,183,85,0.1)', border: '1px solid rgba(0,183,85,0.3)', color: '#6ee7b7' }}>
                  ✓ {cat}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* General advice */}
        <div className="rounded-2xl p-5 space-y-3" style={cardStyle}>
          <h2 className="font-semibold text-sm flex items-center gap-2" style={{ color: 'var(--eq-text)' }}>
            📚 Keep Learning
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--eq-text-sub)' }}>
            <li>• Report suspicious emails to your security team — don't just delete them</li>
            <li>• Enable phishing-resistant MFA (FIDO2/passkeys) on all critical accounts</li>
            <li>• Use a password manager — unique credentials per service limit blast radius</li>
            <li>• Verify all urgent financial or credential requests via a separate trusted channel</li>
            <li>• Share this quiz with colleagues — phishing awareness is a collective defence</li>
          </ul>
        </div>

        <button onClick={onRestart} className="btn-secondary">
          Retake Quiz — New Question Selection
        </button>
      </div>
    </div>
  )
}
