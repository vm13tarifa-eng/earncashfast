"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Coins,
  TrendingUp,
  Award,
  Users,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Gift,
  Copy,
  Check,
  User,
} from "lucide-react"

export default function RewardsPage() {
  const { user, logout, addTransaction } = useAuth()
  const router = useRouter()
  const [copiedReferral, setCopiedReferral] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) {
    return <div>Cargando...</div>
  }

  const handleWithdraw = async (amount: number) => {
    if (user.balance >= amount) {
      addTransaction({
        type: "withdraw",
        amount: -amount,
        description: `Retiro a PayPal`,
        status: "pending",
      })

      // Update balance
      const updatedUser = { ...user, balance: user.balance - amount }
      localStorage.setItem("earncashfast_user", JSON.stringify(updatedUser))
      window.location.reload()
    }
  }

  const copyReferralCode = () => {
    navigator.clipboard.writeText(`https://earncashfast.com/ref/${user.referralCode}`)
    setCopiedReferral(true)
    setTimeout(() => setCopiedReferral(false), 2000)
  }

  const xpToNextLevel = user.level * 100 - user.xp
  const progressToNextLevel = ((user.xp % 100) / 100) * 100

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "earn":
        return <ArrowUpRight className="w-4 h-4 text-green-500" />
      case "withdraw":
        return <ArrowDownRight className="w-4 h-4 text-red-500" />
      case "bonus":
        return <Gift className="w-4 h-4 text-blue-500" />
      default:
        return <Coins className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500"
      case "failed":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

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
                onClick={() => router.push("/dashboard")}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Dashboard</span>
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
        <div className="mb-8">
          <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">Sistema de Recompensas</h1>
          <p className="text-muted-foreground text-lg">Gestiona tus ganancias, logros y referencias</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="transactions">Historial</TabsTrigger>
            <TabsTrigger value="achievements">Logros</TabsTrigger>
            <TabsTrigger value="referrals">Referencias</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Coins className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Saldo Actual</p>
                      <p className="text-2xl font-bold text-primary">€{user.balance.toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-green-500/10 rounded-lg">
                      <TrendingUp className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Ganado</p>
                      <p className="text-2xl font-bold">€{user.totalEarned.toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-500/10 rounded-lg">
                      <Award className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Nivel</p>
                      <p className="text-2xl font-bold">{user.level}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-purple-500/10 rounded-lg">
                      <Users className="w-6 h-6 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Referencias</p>
                      <p className="text-2xl font-bold">{user.referrals}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Level Progress */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>Progreso de Nivel</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Nivel {user.level}</span>
                    <span className="text-sm text-muted-foreground">
                      {user.xp} / {user.level * 100} XP
                    </span>
                  </div>
                  <Progress value={progressToNextLevel} className="h-3" />
                  <p className="text-sm text-muted-foreground">
                    Te faltan {xpToNextLevel} XP para alcanzar el nivel {user.level + 1}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Withdraw */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Retirar Fondos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[5, 10, 25, 50].map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      onClick={() => handleWithdraw(amount)}
                      disabled={user.balance < amount}
                      className="h-16 flex flex-col"
                    >
                      <span className="text-lg font-bold">€{amount}</span>
                      <span className="text-xs text-muted-foreground">PayPal</span>
                    </Button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Retiro mínimo: €5. Los fondos se procesarán en 24-48 horas.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Historial de Transacciones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {user.transactions.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No hay transacciones aún</p>
                    </div>
                  ) : (
                    user.transactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          {getTransactionIcon(transaction.type)}
                          <div>
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-muted-foreground">
                              {transaction.date.toLocaleDateString("es-ES", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`font-bold ${transaction.amount > 0 ? "text-green-500" : "text-red-500"}`}>
                            {transaction.amount > 0 ? "+" : ""}€{Math.abs(transaction.amount).toFixed(2)}
                          </span>
                          <Badge className={getStatusColor(transaction.status)} variant="secondary">
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {user.achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className={`bg-card border-border ${achievement.unlocked ? "ring-2 ring-primary/20" : "opacity-60"}`}
                >
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className="text-4xl">{achievement.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      {achievement.unlocked ? (
                        <Badge className="bg-primary text-primary-foreground">Desbloqueado</Badge>
                      ) : (
                        <Badge variant="outline">Bloqueado</Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="referrals" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Programa de Referencias</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-6 bg-primary/5 rounded-lg">
                  <h3 className="font-semibold text-xl mb-2">¡Gana €3 por cada amigo!</h3>
                  <p className="text-muted-foreground mb-4">
                    Invita a tus amigos y gana €3 cuando completen su primera tarea
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Tu código de referencia</label>
                    <div className="flex items-center space-x-2 mt-2">
                      <code className="flex-1 p-3 bg-muted rounded-lg font-mono">
                        https://earncashfast.com/ref/{user.referralCode}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={copyReferralCode}
                        className="flex items-center space-x-2 bg-transparent"
                      >
                        {copiedReferral ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        <span>{copiedReferral ? "Copiado" : "Copiar"}</span>
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-primary">{user.referrals}</div>
                      <div className="text-sm text-muted-foreground">Referencias Totales</div>
                    </div>
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-green-500">€{(user.referrals * 3).toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Ganado por Referencias</div>
                    </div>
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-blue-500">€3</div>
                      <div className="text-sm text-muted-foreground">Por Referencia</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
