"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    grade: "9",
  })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!formData.name || !formData.email || !formData.password) {
      setError("Barcha maydonlarni to'ldiring")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Parollar mos kelmadi")
      return
    }

    if (formData.password.length < 6) {
      setError("Parol kamida 6 ta belgi bo'lishi kerak")
      return
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.find((u: any) => u.email === formData.email)) {
      setError("Bu email allaqachon ro'yxatdan o'tgan")
      return
    }

    const newUser = {
      ...formData,
      id: Date.now().toString(),
      isAdmin: false,
      isBlocked: false,
      createdAt: new Date().toISOString(),
    }

    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    localStorage.setItem("currentUser", JSON.stringify(newUser))

    router.push("/tests")
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          <div className="glass-effect-light backdrop-blur-md p-8 rounded-2xl border border-border hover-lift">
            <h1 className="text-3xl font-bold mb-2 gradient-text animate-slide-in-down">Ro'yxatdan O'tish</h1>
            <p className="text-muted-foreground mb-8">Yangi hisob yarating</p>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm animate-slide-in-up">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm animate-slide-in-up">
                {success}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold">Ism</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Sizning ismingiz"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold">Sinf</label>
                <select
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                >
                  {[...Array(11)].map((_, i) => (
                    <option key={i + 1} value={String(i + 1)}>
                      {i + 1}-sinf
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold">Parol</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold">Parolni Tasdiqlang</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all button-glow"
              >
                Ro'yxatdan O'tish
              </button>
            </form>

            <div className="mt-8 text-center border-t border-border pt-6">
              <p className="text-muted-foreground mb-4">Allaqachon hisobing bor?</p>
              <Link href="/login" className="text-accent hover:text-accent/80 font-semibold transition-colors">
                Kirish
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
