import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext.jsx'
import NavBar from './components/NavBar.jsx'
import Login from './pages/Login.jsx'
import ProfileSetup from './pages/ProfileSetup.jsx'
import Home from './pages/Home.jsx'
import Topics from './pages/Topics.jsx'
import Admin from './pages/Admin.jsx'
import MyProfile from './pages/MyProfile.jsx'

function RequireAuth({ children, needsProfile = true, adminOnly = false }) {
  const { isLoggedIn, profile, isAdmin } = useApp()
  if (!isLoggedIn) return <Navigate to="/" replace />
  if (needsProfile && !profile) return <Navigate to="/profile" replace />
  if (adminOnly && !isAdmin) return <Navigate to="/home" replace />
  return children
}

export default function App() {
  const { isLoggedIn, profile } = useApp()

  return (
    <div className="app-shell">
      {isLoggedIn && profile && <NavBar />}
      <Routes>
        <Route
          path="/"
          element={isLoggedIn ? <Navigate to={profile ? '/home' : '/profile'} replace /> : <Login />}
        />
        <Route
          path="/profile"
          element={
            <RequireAuth needsProfile={false}>
              <ProfileSetup />
            </RequireAuth>
          }
        />
        <Route
          path="/home"
          element={
            <RequireAuth>
              <Home />
            </RequireAuth>
          }
        />
        <Route
          path="/topics"
          element={
            <RequireAuth>
              <Topics />
            </RequireAuth>
          }
        />
        <Route
          path="/me"
          element={
            <RequireAuth>
              <MyProfile />
            </RequireAuth>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireAuth adminOnly>
              <Admin />
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
