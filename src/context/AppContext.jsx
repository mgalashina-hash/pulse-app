import { createContext, useContext, useMemo, useState } from 'react'
import { makeEmployees, makeInvites, ADMIN_EMAIL } from '../data/mockData'

const AppContext = createContext(null)

function generateMeetLink() {
  return 'https://meet.new'
}

export function AppProvider({ children }) {
  const [email, setEmail] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [profile, setProfile] = useState(null)

  const [employees, setEmployees] = useState(() => makeEmployees())
  const [invites, setInvites] = useState(() => makeInvites())

  const [slots, setSlots] = useState({
    morning: { id: 'morning', label: '10:00–11:00 МСК', capacity: 40, joined: [] },
    evening: { id: 'evening', label: '16:00–17:00 МСК', capacity: 40, joined: [] },
  })

  const [matches, setMatches] = useState([])
  const [matchHistory, setMatchHistory] = useState([])

  function login(loginEmail) {
    setEmail(loginEmail)
    setIsLoggedIn(true)
  }

  function logout() {
    setIsLoggedIn(false)
    setEmail('')
    setProfile(null)
  }

  function saveProfile(data) {
    setProfile({ ...data, email })
  }

  function joinSlot(slotId) {
    setSlots(prev => {
      const slot = prev[slotId]
      if (slot.joined.includes(email)) return prev
      return { ...prev, [slotId]: { ...slot, joined: [...slot.joined, email] } }
    })
  }

  function leaveSlot(slotId) {
    setSlots(prev => {
      const slot = prev[slotId]
      return { ...prev, [slotId]: { ...slot, joined: slot.joined.filter(e => e !== email) } }
    })
    setMatches(prev => prev.filter(m => !(m.slotId === slotId && m.forEmail === email)))
  }

  function createMatch(slotId) {
    const candidates = employees.filter(e => e.email !== email)
    const partner = candidates[Math.floor(Math.random() * candidates.length) % candidates.length]
    const match = {
      id: `${slotId}-${Date.now() % 100000}`,
      slotId,
      forEmail: email,
      partner,
      meetLink: generateMeetLink(),
      createdAt: new Date().toISOString(),
    }
    setMatches(prev => [...prev.filter(m => !(m.slotId === slotId && m.forEmail === email)), match])
    setMatchHistory(prev => [...prev, match])
    return match
  }

  function runAdminMatching(slotId) {
    const participants = slots[slotId].joined
    const pool = employees.filter(e => participants.includes(e.email))
    const shuffled = [...pool]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = i % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    const pairs = []
    for (let i = 0; i < shuffled.length - 1; i += 2) {
      pairs.push([shuffled[i], shuffled[i + 1], generateMeetLink()])
    }
    if (shuffled.length % 2 === 1) {
      pairs.push([shuffled[shuffled.length - 1], null, null])
    }
    return pairs
  }

  function addInvite(inviteEmail) {
    setInvites(prev => [
      { id: prev.length + 1, email: inviteEmail, status: 'Отправлен', sentDate: new Date().toISOString().slice(0, 10) },
      ...prev,
    ])
  }

  const onlineCount = useMemo(() => employees.filter(e => e.online).length + (isLoggedIn ? 1 : 0), [employees, isLoggedIn])
  const isAdmin = email === ADMIN_EMAIL

  const value = {
    email, isLoggedIn, profile, employees, invites, slots, matches, matchHistory, onlineCount, isAdmin,
    login, logout, saveProfile, joinSlot, leaveSlot, createMatch, runAdminMatching, addInvite,
    setEmployees,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
