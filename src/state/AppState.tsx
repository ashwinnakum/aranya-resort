import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

/**
 * Frontend-only "backend": users and bookings live in localStorage.
 * Passwords are NOT stored securely — this is a demo, never do this in production.
 */

export interface User {
  name: string
  email: string
  phone?: string
  joinedAt: string
}

export interface Booking {
  id: string
  villaSlug: string
  checkIn: string
  checkOut: string
  guests: number
  nights: number
  total: number
  addOns: string[]
  guestName: string
  email: string
  phone: string
  requests?: string
  createdAt: string
  status: "confirmed" | "cancelled"
}

interface StoredUser extends User {
  password: string
}

interface AppState {
  user: User | null
  bookings: Booking[]
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string }
  register: (data: { name: string; email: string; password: string; phone?: string }) => { ok: true } | { ok: false; error: string }
  logout: () => void
  addBooking: (b: Omit<Booking, "id" | "createdAt" | "status">) => Booking
  cancelBooking: (id: string) => void
}

const USERS_KEY = "aranya:users:v1"
const SESSION_KEY = "aranya:session:v1"
const BOOKINGS_KEY = "aranya:bookings:v1"

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage blocked: keep working in memory
  }
}

const Ctx = createContext<AppState | null>(null)

/** Booking reference like "ARN-7K4Q2". */
const bookingRef = () => `ARN-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => read<User | null>(SESSION_KEY, null))
  const [bookings, setBookings] = useState<Booking[]>(() => read<Booking[]>(BOOKINGS_KEY, []))

  useEffect(() => write(SESSION_KEY, user), [user])
  useEffect(() => write(BOOKINGS_KEY, bookings), [bookings])

  const login = useCallback<AppState["login"]>((email, password) => {
    const users = read<StoredUser[]>(USERS_KEY, [])
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!found || found.password !== password) return { ok: false, error: "That email and password do not match an account." }
    const { password: _pw, ...safe } = found
    void _pw
    setUser(safe)
    return { ok: true }
  }, [])

  const register = useCallback<AppState["register"]>((data) => {
    const users = read<StoredUser[]>(USERS_KEY, [])
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase()))
      return { ok: false, error: "An account with this email already exists. Try signing in." }
    const stored: StoredUser = { ...data, joinedAt: new Date().toISOString() }
    write(USERS_KEY, [...users, stored])
    const { password: _pw, ...safe } = stored
    void _pw
    setUser(safe)
    return { ok: true }
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const addBooking = useCallback<AppState["addBooking"]>((b) => {
    const booking: Booking = { ...b, id: bookingRef(), createdAt: new Date().toISOString(), status: "confirmed" }
    setBookings((prev) => [booking, ...prev])
    return booking
  }, [])

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)))
  }, [])

  const value = useMemo(
    () => ({ user, bookings, login, register, logout, addBooking, cancelBooking }),
    [user, bookings, login, register, logout, addBooking, cancelBooking]
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider")
  return ctx
}
