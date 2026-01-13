"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const user = users.find((u: any) => u.email === email && u.password === password)

      if (!user) {
        setError("Email yoki parol noto'g'ri")
        setIsLoading(false)
        return
      }

      if (user.isBlocked) {
        setError("Sizning akkauntingiz bloklangan")
        setIsLoading(false)
        return
      }

      localStorage.setItem("currentUser", JSON.stringify(user))
      router.push(user.isAdmin ? "/admin" : "/tests")
    }, 500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          <div className="glass-effect-light backdrop-blur-md p-8 rounded-2xl border border-border hover-lift">
            <h1 className="text-3xl font-bold mb-2 gradient-text animate-slide-in-down">Kirish</h1>
            <p className="text-muted-foreground mb-8">O'z hisobingizga kirish</p>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm animate-slide-in-up">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-semibold">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold">Parol</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 button-glow"
              >
                {isLoading ? "Yuklanmoqda..." : "Kirish"}
              </button>
            </form>

            <div className="mt-8 text-center border-t border-border pt-6">
              <p className="text-muted-foreground mb-4">Hisobingiz yo'qmi?</p>
              <Link href="/register" className="text-accent hover:text-accent/80 font-semibold transition-colors">
                Ro'yxatdan o'tish
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
