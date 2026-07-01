import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { DEPARTMENTS, POSITIONS, INTERESTS_POOL, MEETING_FORMATS, initials } from '../data/mockData'

const MAX_INTERESTS = 5

export default function MyProfile() {
  const { profile, email, saveProfile, matchHistory } = useApp()
  const [isEditing, setIsEditing] = useState(false)

  const [name, setName] = useState(profile.name)
  const [position, setPosition] = useState(profile.position)
  const [department, setDepartment] = useState(profile.department)
  const [interests, setInterests] = useState(profile.interests)
  const [funFact, setFunFact] = useState(profile.funFact)
  const [meetingFormat, setMeetingFormat] = useState(profile.meetingFormat)
  const [error, setError] = useState('')

  const myMatches = useMemo(() => matchHistory.filter(m => m.forEmail === email), [matchHistory, email])

  const departmentStats = useMemo(() => {
    const counts = {}
    myMatches.forEach(m => {
      const dep = m.partner.department
      counts[dep] = (counts[dep] || 0) + 1
    })
    return Object.entries(counts).sort((a, b) => b[1] - a[1])
  }, [myMatches])

  function startEditing() {
    setName(profile.name)
    setPosition(profile.position)
    setDepartment(profile.department)
    setInterests(profile.interests)
    setFunFact(profile.funFact)
    setMeetingFormat(profile.meetingFormat)
    setError('')
    setIsEditing(true)
  }

  function toggleInterest(interest) {
    setInterests(prev => {
      if (prev.includes(interest)) return prev.filter(i => i !== interest)
      if (prev.length >= MAX_INTERESTS) return prev
      return [...prev, interest]
    })
  }

  function handleSave(e) {
    e.preventDefault()
    if (!name.trim()) {
      setError('Укажите имя')
      return
    }
    if (interests.length === 0) {
      setError('Выберите хотя бы один интерес')
      return
    }
    setError('')
    saveProfile({ name: name.trim(), position, department, interests, funFact: funFact.trim(), meetingFormat })
    setIsEditing(false)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Мой профиль</h1>
        <p className="page-subtitle">Информация, которую видят коллеги при матчинге в Random Coffee.</p>
      </div>

      {!isEditing && (
        <div className="profile-view-card">
          <div className="profile-view-head">
            <div className="avatar profile-view-avatar" style={{ background: '#FF5C00' }}>
              {initials(profile.name)}
            </div>
            <div>
              <div className="profile-view-name">{profile.name}</div>
              <div className="profile-view-role">{profile.position} · {profile.department}</div>
              <div className="profile-view-email">{email}</div>
            </div>
            <button className="btn btn-primary" onClick={startEditing}>Редактировать</button>
          </div>

          <div className="profile-view-grid">
            <div className="profile-view-field">
              <div className="field-label">Интересы</div>
              <div className="chip-grid">
                {profile.interests.map(interest => (
                  <span className="chip chip-active" key={interest}>{interest}</span>
                ))}
              </div>
            </div>

            <div className="profile-view-field">
              <div className="field-label">Формат встречи</div>
              <p className="profile-view-text">{profile.meetingFormat}</p>
            </div>

            <div className="profile-view-field profile-view-field-wide">
              <div className="field-label">Интересный факт</div>
              <p className="profile-view-text">{profile.funFact || 'Не указан'}</p>
            </div>
          </div>
        </div>
      )}

      {isEditing && (
        <div className="profile-view-card">
          <form className="profile-form" onSubmit={handleSave}>
            <div className="form-row two-col">
              <div>
                <label className="field-label">Имя и фамилия</label>
                <input className="field-input" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div>
                <label className="field-label">Формат встречи</label>
                <select className="field-input" value={meetingFormat} onChange={e => setMeetingFormat(e.target.value)}>
                  {MEETING_FORMATS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row two-col">
              <div>
                <label className="field-label">Должность</label>
                <select className="field-input" value={position} onChange={e => setPosition(e.target.value)}>
                  {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="field-label">Отдел</label>
                <select className="field-input" value={department} onChange={e => setDepartment(e.target.value)}>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <label className="field-label">
                Интересы <span className="field-hint">(выберите до {MAX_INTERESTS}, выбрано {interests.length}/{MAX_INTERESTS})</span>
              </label>
              <div className="chip-grid">
                {INTERESTS_POOL.map(interest => {
                  const active = interests.includes(interest)
                  const disabled = !active && interests.length >= MAX_INTERESTS
                  return (
                    <button
                      type="button"
                      key={interest}
                      className={'chip' + (active ? ' chip-active' : '') + (disabled ? ' chip-disabled' : '')}
                      onClick={() => toggleInterest(interest)}
                      disabled={disabled}
                    >
                      {interest}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="form-row">
              <label className="field-label">Интересный факт о себе</label>
              <textarea
                className="field-input"
                rows={3}
                value={funFact}
                onChange={e => setFunFact(e.target.value)}
              />
            </div>

            {error && <div className="field-error">{error}</div>}

            <div className="profile-edit-actions">
              <button className="btn btn-primary" type="submit">Сохранить изменения</button>
              <button className="btn btn-ghost" type="button" onClick={() => setIsEditing(false)}>Отмена</button>
            </div>
          </form>
        </div>
      )}

      <div className="page-header profile-stats-header">
        <h2 className="page-title stats-title">Статистика встреч</h2>
      </div>

      <div className="overview-grid">
        <div className="stat-card">
          <div className="stat-card-value">{myMatches.length}</div>
          <div className="stat-card-label">Кофебрейков проведено</div>
          <div className="stat-card-hint">За текущую сессию</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-value">{departmentStats.length}</div>
          <div className="stat-card-label">Отделов охвачено</div>
          <div className="stat-card-hint">Разнообразие знакомств</div>
        </div>
      </div>

      {departmentStats.length > 0 && (
        <div className="admin-table-card dept-stats-card">
          <div className="field-label dept-stats-title">Встречи по отделам</div>
          <div className="dept-stats-list">
            {departmentStats.map(([dep, count]) => (
              <div className="dept-stat-row" key={dep}>
                <span className="dept-stat-name">{dep}</span>
                <div className="dept-stat-bar-track">
                  <div
                    className="dept-stat-bar"
                    style={{ width: `${(count / myMatches.length) * 100}%` }}
                  />
                </div>
                <span className="dept-stat-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {myMatches.length === 0 && (
        <p className="empty-state">Вы ещё не участвовали в Random Coffee. Зайдите на главную, чтобы найти первую пару.</p>
      )}
    </div>
  )
}
