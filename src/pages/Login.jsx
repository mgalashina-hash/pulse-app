import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

const ALLOWED_DOMAIN = '@firstswgroup.com'

export default function Login() {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const { login } = useApp()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim().toLowerCase()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(trimmed)) {
      setError('Введите корректный email в формате имя@компания.ru')
      return
    }
    if (!trimmed.endsWith(ALLOWED_DOMAIN)) {
      setError('Доступ только для сотрудников SWC')
      return
    }
    setError('')
    login(trimmed)
    navigate('/profile')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="logo-mark">P</span>
          <span className="logo-word">Pulse</span>
        </div>
        <h1 className="auth-title">Добро пожаловать</h1>
        <p className="auth-subtitle">
          Внутренний портал компании. Войдите по корпоративной почте, чтобы участвовать в Random Coffee.
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="email">Корпоративная почта</label>
          <input
            id="email"
            className="field-input"
            type="email"
            placeholder="ivan.ivanov@firstswgroup.com"
            value={value}
            onChange={e => setValue(e.target.value)}
            autoFocus
          />
          {error && <div className="field-error">{error}</div>}
          <button className="btn btn-primary btn-block" type="submit">Войти</button>
        </form>
        <p className="auth-hint">Демо: используйте любую почту вида <code>имя@firstswgroup.com</code></p>
      </div>
    </div>
  )
}
