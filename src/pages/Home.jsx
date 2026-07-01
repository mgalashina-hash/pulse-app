import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { initials, makeRecentMeetings, TEAM_QUOTE } from '../data/mockData'

const HOW_IT_WORKS_STEPS = [
  { icon: '🎯', title: 'Выбери слот', text: 'Присоединяйся к утреннему или вечернему окну кофе-брейка, когда удобно.' },
  { icon: '🤝', title: 'Получи пару', text: 'Система случайно подберёт коллегу из другого отдела для знакомства.' },
  { icon: '☕', title: 'Познакомься', text: 'Созвонитесь по ссылке Google Meet и обсудите пару тем из подборки.' },
]

function getMskHour() {
  const now = new Date()
  const utc = now.getTime() + now.getTimezoneOffset() * 60000
  const msk = new Date(utc + 3 * 3600000)
  return msk
}

export default function Home() {
  const { profile, email, slots, joinSlot, leaveSlot, createMatch, matches, onlineCount, employees } = useApp()
  const [matchingSlot, setMatchingSlot] = useState(null)
  const [copiedMatchId, setCopiedMatchId] = useState(null)

  const recentMeetings = useMemo(() => makeRecentMeetings(employees), [employees])

  const mskNow = useMemo(() => getMskHour(), [])
  const mskTimeLabel = mskNow.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })

  const slotDefs = [
    { ...slots.morning, startHour: 10, endHour: 11 },
    { ...slots.evening, startHour: 16, endHour: 17 },
  ]

  function isActiveWindow(startHour, endHour) {
    const h = mskNow.getHours()
    return h >= startHour && h < endHour
  }

  function handleJoin(slotId) {
    joinSlot(slotId)
  }

  function handleLeave(slotId) {
    leaveSlot(slotId)
  }

  function handleFindMatch(slotId) {
    setMatchingSlot(slotId)
    setTimeout(() => {
      createMatch(slotId)
      setMatchingSlot(null)
    }, 900)
  }

  const matchForSlot = slotId => matches.find(m => m.slotId === slotId && m.forEmail === email)

  function handleCopyLink(matchId, link) {
    navigator.clipboard?.writeText(link)
    setCopiedMatchId(matchId)
    setTimeout(() => setCopiedMatchId(null), 1500)
  }

  return (
    <div className="page">
      <section className="hero-card">
        <div>
          <p className="hero-eyebrow">Привет, {profile?.name?.split(' ')[0] || 'коллега'} 👋</p>
          <h1 className="hero-title">Random Coffee</h1>
          <p className="hero-subtitle">
            Знакомьтесь с коллегами из других отделов за чашкой кофе. Сейчас {mskTimeLabel} по МСК.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-chip">
            <span className="online-dot" />
            <span>{onlineCount} онлайн сейчас</span>
          </div>
        </div>
      </section>

      <section className="slots-grid">
        {slotDefs.map(slot => {
          const joinedCount = slot.joined.length
          const isJoined = slot.joined.includes(email)
          const active = isActiveWindow(slot.startHour, slot.endHour)
          const match = matchForSlot(slot.id)
          const isMatching = matchingSlot === slot.id

          return (
            <div className={'slot-card' + (active ? ' slot-active' : '')} key={slot.id}>
              <div className="slot-card-head">
                <div>
                  <h2 className="slot-time">{slot.label}</h2>
                  {active && <span className="badge badge-live">Сейчас идёт</span>}
                </div>
                <div className="slot-count">
                  <strong>{joinedCount}</strong>/{slot.capacity} участников
                </div>
              </div>

              <div className="slot-progress">
                <div className="slot-progress-bar" style={{ width: `${Math.min(100, (joinedCount / slot.capacity) * 100)}%` }} />
              </div>

              {!isJoined && !match && (
                <button className="btn btn-primary btn-block" onClick={() => handleJoin(slot.id)}>
                  Присоединиться к слоту
                </button>
              )}

              {isJoined && !match && (
                <div className="slot-actions">
                  <button className="btn btn-primary btn-block" disabled={isMatching} onClick={() => handleFindMatch(slot.id)}>
                    {isMatching ? 'Ищем пару…' : 'Войти в матчинг'}
                  </button>
                  <button className="btn btn-ghost btn-block" onClick={() => handleLeave(slot.id)}>
                    Покинуть слот
                  </button>
                </div>
              )}

              {match && (
                <div className="match-card">
                  <div className="match-card-head">
                    <div className="avatar" style={{ background: match.partner.avatarColor }}>
                      {initials(match.partner.name)}
                    </div>
                    <div>
                      <div className="match-name">{match.partner.name}</div>
                      <div className="match-role">{match.partner.position} · {match.partner.department}</div>
                    </div>
                  </div>
                  <p className="match-interests">
                    Интересы: {match.partner.interests.join(', ')}
                  </p>

                  <div className="meet-box">
                    <div className="meet-box-head">
                      <span className="meet-icon">🎥</span>
                      <div>
                        <div className="meet-label">Видеозвонок Google Meet</div>
                        <div className="meet-sub">Ссылка также отправлена {match.partner.name.split(' ')[0]}</div>
                      </div>
                    </div>
                    <div className="meet-link-row">
                      <span className="meet-link-text">{match.meetLink}</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleCopyLink(match.id, match.meetLink)}
                      >
                        {copiedMatchId === match.id ? 'Скопировано' : 'Копировать'}
                      </button>
                    </div>
                    <a className="btn btn-primary btn-block" href={match.meetLink} target="_blank" rel="noreferrer">
                      Присоединиться к звонку
                    </a>
                  </div>

                  <button className="btn btn-ghost btn-block" onClick={() => handleLeave(slot.id)}>
                    Отменить встречу
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </section>

      <section className="home-section">
        <h2 className="section-title">Как это работает</h2>
        <div className="steps-grid">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div className="step-card" key={step.title}>
              <div className="step-icon">{step.icon}</div>
              <div className="step-number">Шаг {idx + 1}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-text">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2 className="section-title">Последние встречи в компании</h2>
        <div className="recent-meetings-grid">
          {recentMeetings.map(meeting => (
            <div className="recent-meeting-card" key={meeting.id}>
              <div className="recent-meeting-avatars">
                <div className="avatar avatar-sm" style={{ background: meeting.a.avatarColor }}>
                  {initials(meeting.a.name)}
                </div>
                <div className="avatar avatar-sm recent-meeting-avatar-overlap" style={{ background: meeting.b.avatarColor }}>
                  {initials(meeting.b.name)}
                </div>
              </div>
              <p className="recent-meeting-names">
                {meeting.a.name.split(' ')[0]} &amp; {meeting.b.name.split(' ')[0]}
              </p>
              <p className="recent-meeting-departments">{meeting.a.department} · {meeting.b.department}</p>
              <span className="recent-meeting-time">{meeting.time}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="quote-card">
        <span className="quote-mark">“</span>
        <p className="quote-text">{TEAM_QUOTE.text}</p>
        <p className="quote-author">— {TEAM_QUOTE.author}</p>
      </section>
    </div>
  )
}
