export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null

  const userStr = localStorage.getItem("currentUser")
  if (!userStr) return null

  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function setCurrentUser(user: User | null) {
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user))
  } else {
    localStorage.removeItem("currentUser")
  }
}

export function getAllUsers(): User[] {
  if (typeof window === "undefined") return []

  const usersStr = localStorage.getItem("users")
  if (!usersStr) return []

  try {
    return JSON.parse(usersStr)
  } catch {
    return []
  }
}

export function saveUser(user: User) {
  const users = getAllUsers()
  const existingIndex = users.findIndex((u) => u.email === user.email)

  if (existingIndex >= 0) {
    users[existingIndex] = user
  } else {
    users.push(user)
  }

  localStorage.setItem("users", JSON.stringify(users))
}

export function validateCredentials(email: string, password: string): User | null {
  const passwordsStr = localStorage.getItem("passwords")
  if (!passwordsStr) return null

  try {
    const passwords = JSON.parse(passwordsStr)
    const storedPassword = passwords[email]

    if (storedPassword === password) {
      const users = getAllUsers()
      return users.find((u) => u.email === email) || null
    }
  } catch {
    return null
  }

  return null
}

export function registerUser(email: string, password: string, name: string): User {
  const user: User = {
    id: crypto.randomUUID(),
    email,
    name,
    createdAt: new Date().toISOString(),
  }

  saveUser(user)

  const passwordsStr = localStorage.getItem("passwords") || "{}"
  const passwords = JSON.parse(passwordsStr)
  passwords[email] = password
  localStorage.setItem("passwords", JSON.stringify(passwords))

  return user
}

export function logout() {
  setCurrentUser(null)
}
