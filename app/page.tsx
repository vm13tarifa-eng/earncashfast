"use client"

import type React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Star, Globe, User, LogOut } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function HomePage() {
  const { user, logout, register, isLoading } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [registering, setRegistering] = useState(false)

  const handleQuickRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setRegistering(true)
    const success = await register(email, "defaultpass123", email.split("@")[0])
    if (success) {
      router.push("/dashboard")
    }
    setRegistering(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">$</span>
                </div>
                <span className="font-serif font-black text-2xl text-foreground">EARNCASHFAST</span>
              </Link>
              <nav className="hidden md:flex items-center space-x-6">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Gane
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Retiro
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="hidden md:flex items-center space-x-2">
                <Globe className="w-4 h-4" />
                <span>ES</span>
              </Button>
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span className="text-sm">{user.name}</span>
                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                      €{user.balance.toFixed(2)}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
                    Dashboard
                  </Button>
                  <Button variant="ghost" size="sm" onClick={logout}>
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <Button variant="ghost" size="sm" onClick={() => router.push("/login")}>
                    Acceder
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => router.push("/register")}>
                    Registrate
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-serif font-black text-4xl md:text-5xl lg:text-6xl leading-tight">
                Recibe <span className="text-primary">pagos</span> por probar
                <br />
                aplicaciones, juegos y encuestas
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <span>Gana hasta</span>
                  <Badge variant="secondary" className="bg-primary text-primary-foreground font-bold">
                    57€
                  </Badge>
                  <span>por oferta</span>
                </div>
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="border-primary text-primary">
                    834
                  </Badge>
                  <span>ofertas disponibles ahora</span>
                </div>
              </div>
            </div>

            {/* Task Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">N</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground">Netflix</h3>
                      <p className="text-sm text-muted-foreground">Suscríbete un mes de prueba</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg text-primary">€5.00</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">4.8</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">🎲</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground">Dice Dreams</h3>
                      <p className="text-sm text-muted-foreground">Alcanza el nivel 10</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg text-primary">€57.00</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">5.0</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">📱</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground">TikTok</h3>
                      <p className="text-sm text-muted-foreground">Regístrate</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg text-primary">€2.00</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">4.5</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trustpilot */}
            <div className="flex items-center space-x-4">
              <span className="text-muted-foreground">Mira nuestras 210,113 reseñas en</span>
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-green-500 text-green-500" />
                  ))}
                </div>
                <span className="font-bold text-green-500">Trustpilot</span>
              </div>
            </div>
          </div>

          {/* Right Registration Form */}
          <div className="lg:pl-8">
            {user ? (
              <Card className="bg-card border-border shadow-xl">
                <CardContent className="p-8">
                  <div className="text-center space-y-6">
                    <div>
                      <h2 className="font-serif font-bold text-2xl text-card-foreground mb-2">
                        ¡Bienvenido, {user.name}!
                      </h2>
                      <p className="text-muted-foreground">Tu saldo actual</p>
                      <div className="text-4xl font-bold text-primary mt-2">€{user.balance.toFixed(2)}</div>
                    </div>
                    <Button
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3"
                      onClick={() => router.push("/dashboard")}
                    >
                      Ver Tareas Disponibles
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-card border-border shadow-xl">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="text-center">
                      <h2 className="font-serif font-bold text-2xl text-card-foreground mb-2">Regístrate gratis</h2>
                    </div>

                    <form onSubmit={handleQuickRegister} className="space-y-4">
                      <Input
                        type="email"
                        placeholder="Introducir email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-input border-border text-card-foreground placeholder:text-muted-foreground"
                        required
                      />
                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3"
                        disabled={registering}
                      >
                        {registering ? "Registrando..." : "Empieza a ganar ahora"}
                      </Button>
                    </form>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="bg-card px-2 text-muted-foreground">OR</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        className="w-full bg-white hover:bg-gray-50 text-gray-900 border-border"
                      >
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          />
                        </svg>
                        Inscríbete con Google
                      </Button>

                      <Button
                        variant="outline"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                      >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        Inscríbete con Facebook
                      </Button>

                      <Button variant="outline" className="w-full bg-black hover:bg-gray-900 text-white border-black">
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.024-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z" />
                        </svg>
                        Inscríbete con Apple
                      </Button>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-primary">78683+</span> registros en las últimas 24 horas
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
