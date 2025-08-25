"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, User, Settings, Bell, Shield, Calendar, Edit, Save, Camera, Trash2 } from "lucide-react"

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState(user)
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    taskReminders: true,
    levelUp: true,
    referrals: true,
  })

  useEffect(() => {
    if (!user) {
      router.push("/login")
    } else {
      setEditedUser(user)
    }
  }, [user, router])

  if (!user) {
    return <div>Cargando...</div>
  }

  const handleSaveProfile = () => {
    if (editedUser) {
      localStorage.setItem("earncashfast_user", JSON.stringify(editedUser))
      setIsEditing(false)
      window.location.reload()
    }
  }

  const handleDeleteAccount = () => {
    if (confirm("¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.")) {
      localStorage.removeItem("earncashfast_user")
      router.push("/")
    }
  }

  const memberSince = user.joinedAt.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const recentTransactions = user.transactions.slice(0, 5)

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
              <Button variant="ghost" size="sm" onClick={logout}>
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">Mi Perfil</h1>
          <p className="text-muted-foreground text-lg">Gestiona tu información personal y configuraciones</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="settings">Configuración</TabsTrigger>
            <TabsTrigger value="activity">Actividad</TabsTrigger>
            <TabsTrigger value="security">Seguridad</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            {/* Profile Header */}
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                  <div className="relative">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-3xl font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-transparent"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <h2 className="font-serif font-bold text-2xl mb-2">{user.name}</h2>
                    <p className="text-muted-foreground mb-4">{user.email}</p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      <Badge variant="secondary" className="bg-primary text-primary-foreground">
                        Nivel {user.level}
                      </Badge>
                      <Badge variant="outline">{user.tasksCompleted} tareas completadas</Badge>
                      <Badge variant="outline">Miembro desde {memberSince}</Badge>
                    </div>
                  </div>

                  <Button
                    variant={isEditing ? "default" : "outline"}
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center space-x-2"
                  >
                    <Edit className="w-4 h-4" />
                    <span>{isEditing ? "Cancelar" : "Editar"}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Profile Information */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Información Personal</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input
                      id="name"
                      value={editedUser?.name || ""}
                      onChange={(e) => setEditedUser((prev) => (prev ? { ...prev, name: e.target.value } : null))}
                      disabled={!isEditing}
                      className="bg-input border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editedUser?.email || ""}
                      onChange={(e) => setEditedUser((prev) => (prev ? { ...prev, email: e.target.value } : null))}
                      disabled={!isEditing}
                      className="bg-input border-border"
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex justify-end space-x-4">
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleSaveProfile} className="flex items-center space-x-2">
                      <Save className="w-4 h-4" />
                      <span>Guardar Cambios</span>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">€{user.totalEarned.toFixed(2)}</div>
                  <p className="text-sm text-muted-foreground">Total Ganado</p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-500 mb-2">{user.tasksCompleted}</div>
                  <p className="text-sm text-muted-foreground">Tareas Completadas</p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-blue-500 mb-2">{user.referrals}</div>
                  <p className="text-sm text-muted-foreground">Referencias</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            {/* Notification Settings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Notificaciones</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Notificaciones por email</p>
                      <p className="text-sm text-muted-foreground">Recibe actualizaciones importantes por email</p>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, email: checked }))}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Recordatorios de tareas</p>
                      <p className="text-sm text-muted-foreground">
                        Te recordamos cuando hay nuevas tareas disponibles
                      </p>
                    </div>
                    <Switch
                      checked={notifications.taskReminders}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, taskReminders: checked }))}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Subidas de nivel</p>
                      <p className="text-sm text-muted-foreground">Notificaciones cuando subas de nivel</p>
                    </div>
                    <Switch
                      checked={notifications.levelUp}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, levelUp: checked }))}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Referencias</p>
                      <p className="text-sm text-muted-foreground">Notificaciones sobre tus referencias</p>
                    </div>
                    <Switch
                      checked={notifications.referrals}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, referrals: checked }))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Preferences */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Preferencias de Cuenta</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Código de referencia</Label>
                  <div className="flex items-center space-x-2">
                    <Input value={user.referralCode} disabled className="bg-muted" />
                    <Button variant="outline" size="sm">
                      Copiar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            {/* Recent Activity */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Actividad Reciente</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No hay actividad reciente</p>
                    </div>
                  ) : (
                    recentTransactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              transaction.type === "earn"
                                ? "bg-green-500/10"
                                : transaction.type === "withdraw"
                                  ? "bg-red-500/10"
                                  : "bg-blue-500/10"
                            }`}
                          >
                            {transaction.type === "earn" ? "💰" : transaction.type === "withdraw" ? "💸" : "🎁"}
                          </div>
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
                        <div className="text-right">
                          <span className={`font-bold ${transaction.amount > 0 ? "text-green-500" : "text-red-500"}`}>
                            {transaction.amount > 0 ? "+" : ""}€{Math.abs(transaction.amount).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Achievements Progress */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Progreso de Logros</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.achievements.slice(0, 4).map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 border border-border rounded-lg ${
                        achievement.unlocked ? "bg-primary/5" : "opacity-60"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-medium">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                        {achievement.unlocked && <Badge className="bg-primary text-primary-foreground">✓</Badge>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            {/* Account Security */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span>Seguridad de la Cuenta</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Cambiar Contraseña</h4>
                    <div className="space-y-3">
                      <Input type="password" placeholder="Contraseña actual" className="bg-input border-border" />
                      <Input type="password" placeholder="Nueva contraseña" className="bg-input border-border" />
                      <Input
                        type="password"
                        placeholder="Confirmar nueva contraseña"
                        className="bg-input border-border"
                      />
                      <Button>Actualizar Contraseña</Button>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2 text-red-500">Zona Peligrosa</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Una vez que elimines tu cuenta, no hay vuelta atrás. Por favor, ten cuidado.
                    </p>
                    <Button variant="destructive" onClick={handleDeleteAccount} className="flex items-center space-x-2">
                      <Trash2 className="w-4 h-4" />
                      <span>Eliminar Cuenta</span>
                    </Button>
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
