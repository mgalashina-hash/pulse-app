import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { DEPARTMENTS, POSITIONS, INTERESTS_POOL, MEETING_FORMATS } from '../data/mockData'

const MAX_INTERESTS = 5

export default function ProfileSetup() {
  const { saveProfile, email } = useApp()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [position, setPosition] = useState(POSITIONS[0])
  const [department, setDepartment] = useState(DEPARTMENTS[0])
  const [interests, setInterests] = useState([])
  const [funFact, setFunFact] = useState('')
  const [meetingFormat, setMeetingFormat] = useState(MEETING_FORMATS[0])
  const [error, setError] = useState('')

  function toggleInterest(interest) {
    setInterests(prev => {
      if (prev.includes(interest)) return prev.filter(i => i !== interest)
      if (prev.length >= MAX_INTERESTS) return prev
      return [...prev, interest]
    })
  }

  function handleSubmit(e) {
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
    navigate('/home')
  }

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <h1 className="auth-title">Заполните анкету</h1>
        <p className="auth-subtitle">Вошли как <strong>{email}</strong>. Эта информация поможет находить интересных собеседников.</p>

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="form-row two-col">
            <div>
              <label className="field-label">Имя и фамилия</label>
              <input className="field-input" value={name} onChange={e => setName(e.target.value)} placeholder="Мария Галашина" />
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
              placeholder="Например: пробежал(а) марафон, знаю 4 языка, коллекционирую виниловые пластинки…"
              value={funFact}
              onChange={e => setFunFact(e.target.value)}
            />
          </div>

          {error && <div className="field-error">{error}</div>}

          <button className="btn btn-primary btn-block" type="submit">Сохранить и продолжить</button>
        </form>
      </div>
    </div>
  )
}
