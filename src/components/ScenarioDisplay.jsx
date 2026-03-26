import React from 'react'

const chrome = (
  <div className="flex items-center gap-1.5 px-4 py-2.5" style={{ background: '#f1f5f9', borderBottom: '1px solid #e2e8f0' }}>
    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
  </div>
)

const cardStyle = { background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 12, boxShadow: '0 1px 6px rgba(12,74,110,0.08)' }

// ── Email ─────────────────────────────────────────────────────────────────────
function EmailScenario({ scenario }) {
  return (
    <div className="email-mock overflow-hidden shadow-xl" style={cardStyle}>
      {chrome}
      <div className="p-5 space-y-3">
        <div className="space-y-1.5 text-sm pb-3" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <div className="flex gap-2">
            <span className="w-14 shrink-0 text-slate-400">From:</span>
            <span className="text-slate-800">
              {scenario.from.display}{' '}
              <span
                className="font-mono text-xs px-1.5 py-0.5 rounded"
                style={{ color: '#991b1b', background: 'rgba(220,53,69,0.08)', border: '1px solid rgba(220,53,69,0.2)' }}
              >
                &lt;{scenario.from.address}&gt;
              </span>
            </span>
          </div>
          <div className="flex gap-2">
            <span className="w-14 shrink-0 text-slate-400">Subject:</span>
            <span className="font-semibold text-slate-800">{scenario.subject}</span>
          </div>
        </div>

        <div className="space-y-2 text-sm leading-relaxed text-slate-600">
          {scenario.body.map((line, i) => <p key={i}>{line}</p>)}
        </div>

        {scenario.urgencyNote && (
          <div className="text-xs font-medium px-3 py-1.5 rounded" style={{ color: '#92400e', background: 'rgba(217,119,6,0.08)', border: '1px solid rgba(217,119,6,0.2)' }}>
            ⏱ {scenario.urgencyNote}
          </div>
        )}

        {scenario.cta && (
          <div className="pt-1">
            <button className="px-5 py-2 rounded-lg text-sm font-medium text-white cursor-default" style={{ background: 'var(--eq-orange)' }}>
              {scenario.cta}
            </button>
          </div>
        )}

        {scenario.attachment && (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg mt-1" style={{ background: '#fef2f2', border: '1px solid rgba(220,53,69,0.2)' }}>
            <span className="text-xl">📄</span>
            <div>
              <p className="text-sm font-mono" style={{ color: '#991b1b' }}>{scenario.attachment.name}</p>
              <p className="text-xs text-slate-400">{scenario.attachment.size}</p>
            </div>
          </div>
        )}

        {scenario.hasQR && (
          <div className="flex justify-center mt-2">
            <div className="bg-white p-3 rounded-lg inline-block">
              <QRCodePlaceholder />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function QRCodePlaceholder() {
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    [1,0,1,0,1,1,1,1,1,0,1,1,1,0,1,0,1],
    [0,1,0,0,0,1,0,1,0,0,0,1,0,1,0,1,0],
    [1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1],
    [0,0,0,0,0,0,0,0,1,0,1,1,0,1,1,0,0],
    [1,1,1,1,1,1,1,0,1,1,0,0,1,0,1,1,0],
    [1,0,0,0,0,0,1,0,0,0,1,1,0,1,0,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,0],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,1,0],
    [1,1,1,1,1,1,1,0,1,0,1,1,0,0,0,1,1],
  ]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(17, 7px)', gap: 1 }}>
      {pattern.flat().map((cell, i) => (
        <div key={i} style={{ width: 7, height: 7, backgroundColor: cell ? '#000' : '#fff' }} />
      ))}
    </div>
  )
}

// ── Link ──────────────────────────────────────────────────────────────────────
function LinkScenario({ scenario }) {
  return (
    <div className="space-y-3">
      <div className="overflow-hidden shadow-xl" style={cardStyle}>
        {chrome}
        <div className="p-4 space-y-2 text-sm">
          <p className="text-xs" style={{ color: '#4a6678' }}>{scenario.emailSender}</p>
          <p className="font-semibold" style={{ color: '#e0f2fe' }}>{scenario.emailSubject}</p>
          <p className="mt-2" style={{ color: '#93c5fd' }}>
            Your account requires immediate attention. Please{' '}
            <span className="underline cursor-default" style={{ color: '#4199fd' }}>{scenario.linkText}</span>.
          </p>
        </div>
      </div>
      <div className="rounded-lg p-3" style={{ background: '#fffbeb', border: '1px solid rgba(217,119,6,0.25)' }}>
        <p className="text-xs font-medium mb-1.5" style={{ color: '#92400e' }}>🖱 Hovering over link — browser status bar shows:</p>
        <p className="font-mono text-xs break-all px-3 py-2 rounded" style={{ color: '#1e293b', background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
          {scenario.hoveredUrl}
        </p>
      </div>
    </div>
  )
}

// ── SMS ───────────────────────────────────────────────────────────────────────
function SmsScenario({ scenario }) {
  return (
    <div className="max-w-xs mx-auto">
      <div className="overflow-hidden shadow-sm" style={{ ...cardStyle, borderRadius: 20 }}>
        <div className="px-4 py-3 flex items-center justify-between" style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <span className="text-sm text-blue-600">‹ Messages</span>
          <span className="text-sm font-semibold text-slate-800">{scenario.sender}</span>
          <div className="w-12" />
        </div>
        <div className="p-4 space-y-3 min-h-28 bg-white">
          {scenario.messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.incoming ? 'justify-start' : 'justify-end'}`}>
              <div
                className="max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed"
                style={msg.incoming
                  ? { background: '#e2e8f0', color: '#1e293b', borderTopLeftRadius: 4 }
                  : { background: 'var(--eq-orange)', color: '#fff', borderTopRightRadius: 4 }}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        <div className="px-3 py-2 flex items-center gap-2" style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
          <div className="flex-1 rounded-full px-4 py-1.5 text-xs text-slate-400 bg-white border border-slate-200">iMessage</div>
          <span className="text-blue-500" style={{ fontSize: 20 }}>↑</span>
        </div>
      </div>
    </div>
  )
}

// ── Webpage ───────────────────────────────────────────────────────────────────
function WebpageScenario({ scenario }) {
  return (
    <div className="overflow-hidden shadow-xl" style={cardStyle}>
      <div style={{ background: 'rgba(12,74,110,0.5)', borderBottom: '1px solid rgba(65,153,253,0.2)', padding: '8px 12px' }}>
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(220,53,69,0.6)' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(253,176,34,0.6)' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(0,183,85,0.6)' }} />
        </div>
        <div className="flex items-center gap-2 rounded-lg px-3 py-1.5" style={{ background: 'rgba(9,21,37,0.7)', border: '1px solid rgba(65,153,253,0.2)' }}>
          {scenario.hasLock && <span className="text-xs" style={{ color: '#00b755' }}>🔒</span>}
          <span className="font-mono text-xs truncate" style={{ color: '#bae6fd' }}>{scenario.url}</span>
        </div>
      </div>
      <div className="bg-white p-8 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="w-5 h-5 bg-red-500" /><div className="w-5 h-5 bg-green-500" />
            <div className="w-5 h-5 bg-blue-600" /><div className="w-5 h-5 bg-yellow-400" />
          </div>
          <span className="text-slate-800 font-semibold text-lg">Microsoft</span>
        </div>
        <p className="text-slate-600 text-sm">Sign in</p>
        <input readOnly placeholder="Email, phone, or Skype"
          className="w-full max-w-xs border border-slate-300 rounded px-3 py-2 text-sm text-slate-700 bg-slate-50" />
        <button className="w-full max-w-xs px-4 py-2 bg-blue-600 text-white text-sm rounded cursor-default">Next</button>
        <p className="text-xs text-slate-400">No account? Create one!</p>
      </div>
    </div>
  )
}

// ── Phone ─────────────────────────────────────────────────────────────────────
function PhoneScenario({ scenario }) {
  return (
    <div className="max-w-sm mx-auto space-y-3">
      <div className="p-5 text-center space-y-2 rounded-xl" style={cardStyle}>
        <div className="text-4xl">📲</div>
        <p className="text-xs uppercase tracking-wide text-slate-400">Incoming Call</p>
        <p className="font-semibold text-slate-800">{scenario.callerDisplay}</p>
      </div>
      <div className="p-4 space-y-3 rounded-xl" style={cardStyle}>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {scenario.callerDisplay === 'Scenario' ? 'Scenario' : 'Call transcript'}
        </p>
        {scenario.transcript.map((line, i) => (
          <div key={i} className="flex gap-2.5">
            <span className="shrink-0 text-xs font-semibold w-16 pt-0.5" style={{ color: 'var(--eq-blue)' }}>{line.speaker}:</span>
            <p className="text-sm leading-relaxed text-slate-600">"{line.text}"</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── LinkedIn ──────────────────────────────────────────────────────────────────
function LinkedInScenario({ scenario }) {
  const { profile } = scenario
  return (
    <div className="overflow-hidden shadow-xl rounded-xl">
      <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: '#0a66c2' }}>
        <span className="text-white font-bold text-lg tracking-tight">in</span>
        <span className="text-white text-xs opacity-70">LinkedIn</span>
      </div>
      <div className="p-4 flex items-center gap-3 bg-white" style={{ borderBottom: '1px solid #e5e7eb' }}>
        <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0" style={{ background: 'linear-gradient(135deg, #0a66c2, #0c4a6e)' }}>
          {profile.name[0]}
        </div>
        <div>
          <p className="font-semibold text-slate-800 text-sm">{profile.name}</p>
          <p className="text-slate-500 text-xs">{profile.title}</p>
          <p className="text-xs mt-0.5" style={{ color: '#0a66c2' }}>{profile.mutual}</p>
        </div>
      </div>
      <div className="p-4 bg-slate-50">
        <p className="text-xs font-medium text-slate-400 mb-2">Direct Message</p>
        <div className="bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-700 leading-relaxed">
          {profile.message}
        </div>
      </div>
      <div className="px-4 py-3 bg-white flex gap-2" style={{ borderTop: '1px solid #e5e7eb' }}>
        <div className="flex-1 border border-slate-300 rounded-full px-3 py-1.5 text-xs text-slate-400">Write a message…</div>
        <button className="text-xs font-semibold cursor-default" style={{ color: '#0a66c2' }}>Send</button>
      </div>
    </div>
  )
}

// ── Export ────────────────────────────────────────────────────────────────────
export default function ScenarioDisplay({ scenario }) {
  switch (scenario.type) {
    case 'email':    return <EmailScenario    scenario={scenario} />
    case 'link':     return <LinkScenario     scenario={scenario} />
    case 'sms':      return <SmsScenario      scenario={scenario} />
    case 'webpage':  return <WebpageScenario  scenario={scenario} />
    case 'phone':    return <PhoneScenario    scenario={scenario} />
    case 'linkedin': return <LinkedInScenario scenario={scenario} />
    default:         return null
  }
}
