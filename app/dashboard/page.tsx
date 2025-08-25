"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Star,
  ArrowLeft,
  Coins,
  TrendingUp,
  Search,
  Filter,
  CheckCircle,
  Clock,
  Loader2,
  Award,
  User,
} from "lucide-react"

interface Task {
  id: number
  title: string
  description: string
  reward: number
  rating: number
  icon: string
  color: string
  category: string
  difficulty: "easy" | "medium" | "hard"
  timeEstimate: string
  completed?: boolean
}

export default function DashboardPage() {
  const { user, logout, updateUserStats } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [completingTask, setCompletingTask] = useState<number | null>(null)
  const [completedTasks, setCompletedTasks] = useState<number[]>([])

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) {
    return <div>Cargando...</div>
  }

  const availableTasks: Task[] = [
    {
      id: 1,
      title: "Netflix",
      description: "Suscríbete un mes de prueba",
      reward: 5.0,
      rating: 4.8,
      icon: "🎬",
      color: "bg-red-600",
      category: "streaming",
      difficulty: "easy",
      timeEstimate: "5 min",
    },
    {
      id: 2,
      title: "Dice Dreams",
      description: "Alcanza el nivel 10",
      reward: 57.0,
      rating: 5.0,
      icon: "🎲",
      color: "bg-orange-500",
      category: "gaming",
      difficulty: "hard",
      timeEstimate: "2-3 horas",
    },
    {
      id: 3,
      title: "TikTok",
      description: "Regístrate y usa por 3 días",
      reward: 2.0,
      rating: 4.5,
      icon: "📱",
      color: "bg-black",
      category: "social",
      difficulty: "easy",
      timeEstimate: "10 min",
    },
    {
      id: 4,
      title: "Spotify Premium",
      description: "Prueba gratuita de 30 días",
      reward: 8.5,
      rating: 4.9,
      icon: "🎵",
      color: "bg-green-600",
      category: "streaming",
      difficulty: "easy",
      timeEstimate: "5 min",
    },
    {
      id: 5,
      title: "Encuesta de Mercado",
      description: "Completa encuesta de 15 minutos",
      reward: 3.25,
      rating: 4.2,
      icon: "📊",
      color: "bg-blue-600",
      category: "survey",
      difficulty: "easy",
      timeEstimate: "15 min",
    },
    {
      id: 6,
      title: "Amazon Prime",
      description: "Prueba gratuita de 30 días",
      reward: 12.0,
      rating: 4.7,
      icon: "📦",
      color: "bg-yellow-600",
      category: "shopping",
      difficulty: "easy",
      timeEstimate: "5 min",
    },
    {
      id: 7,
      title: "Duolingo",
      description: "Completa 7 días de lecciones",
      reward: 15.0,
      rating: 4.6,
      icon: "🦉",
      color: "bg-green-500",
      category: "education",
      difficulty: "medium",
      timeEstimate: "1 semana",
    },
    {
      id: 8,
      title: "Encuesta Alimentaria",
      description: "Responde sobre tus hábitos alimentarios",
      reward: 4.75,
      rating: 4.3,
      icon: "🍎",
      color: "bg-red-500",
      category: "survey",
      difficulty: "easy",
      timeEstimate: "10 min",
    },
  ]

  const filteredTasks = availableTasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || task.category === categoryFilter
    const notCompleted = !completedTasks.includes(task.id)
    return matchesSearch && matchesCategory && notCompleted
  })

  const handleCompleteTask = async (taskId: number, reward: number) => {
    setCompletingTask(taskId)

    // Simulate task completion process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    updateUserStats(reward)

    // Mark task as completed
    setCompletedTasks((prev) => [...prev, taskId])
    setCompletingTask(null)

    // Force page refresh to update balance in header
    window.location.reload()
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-500/10 text-green-500"
      case "medium":
        return "bg-yellow-500/10 text-yellow-500"
      case "hard":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  const categories = [
    { value: "all", label: "Todas las categorías" },
    { value: "streaming", label: "Streaming" },
    { value: "gaming", label: "Juegos" },
    { value: "social", label: "Redes Sociales" },
    { value: "survey", label: "Encuestas" },
    { value: "shopping", label: "Compras" },
    { value: "education", label: "Educación" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/")}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Inicio</span>
              </Button>
              <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">$</span>
                </div>
                <span className="font-serif font-black text-2xl text-foreground">EARNCASHFAST</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Saldo:</span>
                <Badge variant="secondary" className="bg-primary text-primary-foreground text-lg px-3 py-1">
                  €{user.balance.toFixed(2)}
                </Badge>
              </div>
              <Badge variant="outline" className="flex items-center space-x-1">
                <Award className="w-3 h-3" />
                <span>Nivel {user.level}</span>
              </Badge>
              <Button variant="outline" size="sm" onClick={() => router.push("/rewards")}>
                Recompensas
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/profile")}
                className="flex items-center space-x-1"
              >
                <User className="w-3 h-3" />
                <span>Perfil</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={logout}>
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">¡Hola, {user.name}! 👋</h1>
          <p className="text-muted-foreground text-lg">Aquí tienes las mejores tareas para ganar dinero hoy</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Coins className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Saldo Total</p>
                  <p className="text-2xl font-bold text-primary">€{user.balance.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500/10 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completadas</p>
                  <p className="text-2xl font-bold">{completedTasks.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Disponibles</p>
                  <p className="text-2xl font-bold">{filteredTasks.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-yellow-500/10 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ganancia Hoy</p>
                  <p className="text-2xl font-bold">€{(completedTasks.length * 8.5).toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Buscar tareas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input border-border"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-64 bg-input border-border">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Available Tasks */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif font-bold text-2xl">Tareas Disponibles</h2>
            <Badge variant="outline" className="border-primary text-primary">
              {filteredTasks.length} tareas
            </Badge>
          </div>

          {filteredTasks.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-semibold text-xl mb-2">No se encontraron tareas</h3>
                <p className="text-muted-foreground">
                  {searchTerm || categoryFilter !== "all"
                    ? "Intenta cambiar los filtros de búsqueda"
                    : "¡Has completado todas las tareas disponibles!"}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTasks.map((task) => (
                <Card key={task.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div
                        className={`w-12 h-12 ${task.color} rounded-lg flex items-center justify-center text-white text-xl`}
                      >
                        {task.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-card-foreground">{task.title}</h3>
                        <p className="text-sm text-muted-foreground">{task.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <Badge className={getDifficultyColor(task.difficulty)} variant="secondary">
                        {task.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {task.timeEstimate}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="font-bold text-xl text-primary">€{task.reward.toFixed(2)}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{task.rating}</span>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-primary hover:bg-primary/90"
                      onClick={() => handleCompleteTask(task.id, task.reward)}
                      disabled={completingTask === task.id}
                    >
                      {completingTask === task.id ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Completando...
                        </>
                      ) : (
                        "Empezar Tarea"
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
