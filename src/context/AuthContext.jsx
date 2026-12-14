import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const SESSION_KEY = 'goc_session'
const ADMIN_NAME = 'Oreange3'
const ADMIN_PASSWORD = 'MyDad'
const TESTER_NAME = 'tester3'
const TESTER_PASSWORD = '123321'

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.username !== 'string') return null
    const username = parsed.username
    if (!username) return null
    if (username === TESTER_NAME) {
      if (parsed.tester !== true) return null
      return { username, admin: false, tester: true }
    }
    const admin = username === ADMIN_NAME && parsed.admin === true
    return { username, admin, tester: false }
  } catch {
    return null
  }
}

function storeSession(session) {
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ username: session.username, admin: session.admin, tester: session.tester === true }),
  )
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession)

  const login = useCallback((username, password) => {
    const name = typeof username === 'string' ? username.trim() : ''
    if (!name) return { ok: false, error: 'Type a username.' }

    if (name === ADMIN_NAME) {
      if (password !== ADMIN_PASSWORD) {
        return { ok: false, error: 'Wrong password.' }
      }
      const session = { username: name, admin: true, tester: false }
      try {
        storeSession(session)
      } catch {
        return { ok: false, error: 'This browser could not save the login.' }
      }
      setUser(session)
      return { ok: true }
    }

    if (name === TESTER_NAME) {
      if (password !== TESTER_PASSWORD) {
        return { ok: false, error: 'Wrong password.' }
      }
      const session = { username: name, admin: false, tester: true }
      try {
        storeSession(session)
      } catch {
        return { ok: false, error: 'This browser could not save the login.' }
      }
      setUser(session)
      return { ok: true, tester: true }
    }

    const session = { username: name, admin: false, tester: false }
    try {
      storeSession(session)
    } catch {
      return { ok: false, error: 'This browser could not save the login.' }
    }
    setUser(session)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isGuest: !user,
      isAdmin: Boolean(user && user.username === ADMIN_NAME && user.admin),
      isTester: Boolean(user && user.username === TESTER_NAME && user.tester),
      login,
      logout,
    }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
