import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { initials } from '../data/mockData'

const TABS = [
  { id: 'overview', label: 'Обзор' },
  { id: 'slots', label: 'Слоты' },
  { id: 'matching', label: 'Матчинг' },
  { id: 'employees', label: 'Сотрудники' },
  { id: 'invites', label: 'Инвайты' },
]

export default function Admin() {
  const [tab, setTab] = useState('overview')

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Панель администратора</h1>
        <p className="page-subtitle">Управляйте слотами, матчингом, сотрудниками и приглашениями.</p>
      </div>

      <div className="admin-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={'admin-tab' + (tab === t.id ? ' admin-tab-active' : '')}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="admin-content">
        {tab === 'overview' && <Overview />}
        {tab === 'slots' && <Slots />}
        {tab === 'matching' && <Matching />}
        {tab === 'employees' && <Employees />}
        {tab === 'invites' && <Invites />}
      </div>
    </div>
  )
}

function Overview() {
  const { employees, slots, matches, invites } = useApp()

  const filledProfiles = employees.filter(e => e.profileComplete).length
  const totalJoined = slots.morning.joined.length + slots.evening.joined.length
  const pendingInvites = invites.filter(i => i.status !== 'Принят').length

  const cards = [
    { label: 'Всего сотрудников', value: employees.length, hint: `${filledProfiles} с заполненной анкетой` },
    { label: 'Участников в слотах сегодня', value: totalJoined, hint: 'Утро + вечер' },
    { label: 'Встреч создано', value: matches.length, hint: 'За текущую сессию' },
    { label: 'Инвайтов в ожидании', value: pendingInvites, hint: `Всего отправлено: ${invites.length}` },
  ]

  return (
    <div className="overview-grid">
      {cards.map(c => (
        <div className="stat-card" key={c.label}>
          <div className="stat-card-value">{c.value}</div>
          <div className="stat-card-label">{c.label}</div>
          <div className="stat-card-hint">{c.hint}</div>
        </div>
      ))}
    </div>
  )
}

function Slots() {
  const { slots } = useApp()
  const [caps, setCaps] = useState({ morning: slots.morning.capacity, evening: slots.evening.capacity })

  return (
    <div className="admin-table-card">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Слот</th>
            <th>Время</th>
            <th>Записано</th>
            <th>Вместимость</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(slots).map(slot => (
            <tr key={slot.id}>
              <td>{slot.id === 'morning' ? 'Утренний кофе' : 'Вечерний кофе'}</td>
              <td>{slot.label}</td>
              <td>{slot.joined.length}</td>
              <td>
                <input
                  type="number"
                  className="field-input small"
                  value={caps[slot.id]}
                  min={0}
                  onChange={e => setCaps(prev => ({ ...prev, [slot.id]: Number(e.target.value) }))}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="table-note">Изменение вместимости в демо-версии не сохраняется в базе — это визуальный пример настройки.</p>
    </div>
  )
}

function Matching() {
  const { slots, runAdminMatching, employees } = useApp()
  const [results, setResults] = useState(null)
  const [selectedSlot, setSelectedSlot] = useState('morning')

  function handleRun() {
    const pairs = runAdminMatching(selectedSlot)
    setResults({ slotId: selectedSlot, pairs })
  }

  return (
    <div className="matching-panel">
      <div className="matching-controls">
        <select className="field-input small" value={selectedSlot} onChange={e => setSelectedSlot(e.target.value)}>
          <option value="morning">Утренний слот ({slots.morning.joined.length} чел.)</option>
          <option value="evening">Вечерний слот ({slots.evening.joined.length} чел.)</option>
        </select>
        <button className="btn btn-primary" onClick={handleRun}>Запустить матчинг</button>
      </div>

      {results && (
        <div className="pairs-grid">
          {results.pairs.length === 0 && <p className="empty-state">В выбранном слоте пока нет участников.</p>}
          {results.pairs.map(([a, b, meetLink], idx) => (
            <div className="pair-card" key={idx}>
              <div className="pair-people">
                <PersonChip person={a} />
                <span className="pair-plus">+</span>
                {b ? <PersonChip person={b} /> : <span className="pair-solo">Без пары в этот раз</span>}
              </div>
              {meetLink && <a className="pair-meet-link" href={meetLink} target="_blank" rel="noreferrer">🎥 {meetLink.replace('https://', '')}</a>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function PersonChip({ person }) {
  return (
    <div className="person-chip">
      <div className="avatar avatar-sm" style={{ background: person.avatarColor }}>{initials(person.name)}</div>
      <div>
        <div className="person-chip-name">{person.name}</div>
        <div className="person-chip-role">{person.department}</div>
      </div>
    </div>
  )
}

function Employees() {
  const { employees } = useApp()
  return (
    <div className="admin-table-card">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Сотрудник</th>
            <th>Отдел</th>
            <th>Должность</th>
            <th>Анкета</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>
                <div className="table-person">
                  <div className="avatar avatar-sm" style={{ background: emp.avatarColor }}>{initials(emp.name)}</div>
                  {emp.name}
                </div>
              </td>
              <td>{emp.department}</td>
              <td>{emp.position}</td>
              <td>
                <span className={'badge ' + (emp.profileComplete ? 'badge-success' : 'badge-muted')}>
                  {emp.profileComplete ? 'Заполнена' : 'Не заполнена'}
                </span>
              </td>
              <td>
                <span className={'badge ' + (emp.online ? 'badge-live' : 'badge-muted')}>
                  {emp.online ? 'Онлайн' : 'Офлайн'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Invites() {
  const { invites, addInvite } = useApp()
  const [value, setValue] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    const trimmed = value.trim().toLowerCase()
    if (!trimmed || !trimmed.includes('@')) return
    addInvite(trimmed)
    setValue('')
  }

  const statusClass = status => {
    if (status === 'Принят') return 'badge-success'
    if (status === 'Ожидает') return 'badge-warning'
    return 'badge-muted'
  }

  return (
    <div className="admin-table-card">
      <form className="invite-form" onSubmit={handleAdd}>
        <input
          className="field-input"
          placeholder="novyi.sotrudnik@firstswgroup.com"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Отправить инвайт</button>
      </form>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Дата отправки</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {invites.map(inv => (
            <tr key={inv.id}>
              <td>{inv.email}</td>
              <td>{inv.sentDate}</td>
              <td><span className={'badge ' + statusClass(inv.status)}>{inv.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
