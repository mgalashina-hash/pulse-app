import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { initials } from '../data/mockData'

export default function NavBar() {
  const { profile, logout, onlineCount, isAdmin } = useApp()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">Pulse</span>
        <span className="navbar-dot" />
      </div>
      <nav className="navbar-links">
        <NavLink to="/home" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          Главная
        </NavLink>
        <NavLink to="/topics" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          Темы
        </NavLink>
        <NavLink to="/me" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          Мой профиль
        </NavLink>
        {isAdmin && (
          <NavLink to="/admin" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
            Админ-панель
          </NavLink>
        )}
      </nav>
      <div className="navbar-right">
        <span className="online-pill">
          <span className="online-dot" /> {onlineCount} онлайн
        </span>
        <NavLink to="/me" className="navbar-avatar" title={profile?.name}>
          {initials(profile?.name || '?')}
        </NavLink>
        <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Выйти</button>
      </div>
    </header>
  )
}
