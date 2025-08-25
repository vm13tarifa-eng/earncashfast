"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface Transaction {
  id: string
  type: "earn" | "withdraw" | "bonus"
  amount: number
  description: string
  date: Date
  status: "completed" | "pending" | "failed"
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: Date
}

interface User {
  id: string
  email: string
  name: string
  balance: number
  totalEarned: number
  tasksCompleted: number
  level: number
  joinedAt: Date
  transactions: Transaction[]
  achievements: Achievement[]
  referralCode: string
  referrals: number
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void
  updateUserStats: (earnedAmount: number) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const defaultAchievements: Achievement[] = [
    {
      id: "1",
      title: "Primer Paso",
      description: "Completa tu primera tarea",
      icon: "🎯",
      unlocked: false,
    },
    {
      id: "2",
      title: "Ganador Constante",
      description: "Completa 5 tareas",
      icon: "🏆",
      unlocked: false,
    },
    {
      id: "3",
      title: "Experto en Recompensas",
      description: "Gana más de €50",
      icon: "💰",
      unlocked: false,
    },
    {
      id: "4",
      title: "Madrugador",
      description: "Completa una tarea antes de las 8 AM",
      icon: "🌅",
      unlocked: false,
    },
    {
      id: "5",
      title: "Referidor Pro",
      description: "Refiere a 3 amigos",
      icon: "👥",
      unlocked: false,
    },
  ]

  useEffect(() => {
    // Check if user is logged in on mount
    const savedUser = localStorage.getItem("earncashfast_user")
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser)
      // Ensure user has all required fields
      const completeUser: User = {
        ...parsedUser,
        totalEarned: parsedUser.totalEarned || 0,
        tasksCompleted: parsedUser.tasksCompleted || 0,
        level: parsedUser.level || 1,
        joinedAt: parsedUser.joinedAt ? new Date(parsedUser.joinedAt) : new Date(),
        transactions: parsedUser.transactions || [],
        achievements: parsedUser.achievements || defaultAchievements,
        referralCode: parsedUser.referralCode || generateReferralCode(),
        referrals: parsedUser.referrals || 0,
      }
      setUser(completeUser)
    }
    setIsLoading(false)
  }, [])

  const generateReferralCode = () => {
    return Math.random().toString(36).substr(2, 8).toUpperCase()
  }

  const calculateLevel = (tasksCompleted: number) => {
    return Math.floor(tasksCompleted / 10) + 1
  }

  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    if (!user) return

    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date(),
    }

    const updatedUser = {
      ...user,
      transactions: [newTransaction, ...user.transactions],
    }

    setUser(updatedUser)
    localStorage.setItem("earncashfast_user", JSON.stringify(updatedUser))
  }

  const updateUserStats = (earnedAmount: number) => {
    if (!user) return

    const newTasksCompleted = user.tasksCompleted + 1
    const newLevel = calculateLevel(newTasksCompleted)
    const leveledUp = newLevel > user.level

    const updatedUser = {
      ...user,
      balance: user.balance + earnedAmount,
      totalEarned: user.totalEarned + earnedAmount,
      tasksCompleted: newTasksCompleted,
      level: newLevel,
    }

    // Check for achievements
    const updatedAchievements = user.achievements.map((achievement) => {
      if (achievement.unlocked) return achievement

      let shouldUnlock = false
      switch (achievement.id) {
        case "1": // First task
          shouldUnlock = updatedUser.tasksCompleted >= 1
          break
        case "2": // 5 tasks
          shouldUnlock = updatedUser.tasksCompleted >= 5
          break
        case "3": // €50 earned
          shouldUnlock = updatedUser.totalEarned >= 50
          break
        case "5": // 3 referrals
          shouldUnlock = updatedUser.referrals >= 3
          break
      }

      if (shouldUnlock) {
        return { ...achievement, unlocked: true, unlockedAt: new Date() }
      }
      return achievement
    })

    updatedUser.achievements = updatedAchievements

    setUser(updatedUser)
    localStorage.setItem("earncashfast_user", JSON.stringify(updatedUser))

    // Add transaction for the earning
    addTransaction({
      type: "earn",
      amount: earnedAmount,
      description: "Tarea completada",
      status: "completed",
    })

    // Add level up bonus
    if (leveledUp) {
      const levelBonus = newLevel * 2 // €2 per level
      updatedUser.balance += levelBonus
      addTransaction({
        type: "bonus",
        amount: levelBonus,
        description: `¡Subiste al nivel ${newLevel}!`,
        status: "completed",
      })
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simple validation - in real app this would be server-side
    if (email && password.length >= 6) {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split("@")[0],
        balance: 0,
        totalEarned: 0,
        tasksCompleted: 0,
        level: 1,
        joinedAt: new Date(),
        transactions: [],
        achievements: defaultAchievements,
        referralCode: generateReferralCode(),
        referrals: 0,
      }

      setUser(newUser)
      localStorage.setItem("earncashfast_user", JSON.stringify(newUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simple validation
    if (email && password.length >= 6 && name) {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        balance: 0.1, // 100 coins = €0.10
        totalEarned: 0.1,
        tasksCompleted: 0,
        level: 1,
        joinedAt: new Date(),
        transactions: [
          {
            id: "welcome",
            type: "bonus",
            amount: 0.1,
            description: "¡Bono de bienvenida: 100 monedas!",
            date: new Date(),
            status: "completed",
          },
        ],
        achievements: defaultAchievements,
        referralCode: generateReferralCode(),
        referrals: 0,
      }

      setUser(newUser)
      localStorage.setItem("earncashfast_user", JSON.stringify(newUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("earncashfast_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        addTransaction,
        updateUserStats,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
