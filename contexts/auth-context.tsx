"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { AuthContextType, User } from "@/types/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Données de test pour la démo
const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@ecole.fr",
    firstName: "Marie",
    lastName: "Dubois",
    role: "admin",
  },
  {
    id: "2",
    email: "tuteur@ecole.fr",
    firstName: "Pierre",
    lastName: "Martin",
    role: "tutor",
  },
  {
    id: "3",
    email: "etudiant@ecole.fr",
    firstName: "Sophie",
    lastName: "Bernard",
    role: "student",
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté au chargement
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulation d'une requête API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const foundUser = mockUsers.find((u) => u.email === email)
    if (foundUser && password === "password") {
      setUser(foundUser)
      localStorage.setItem("user", JSON.stringify(foundUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider")
  }
  return context
}
