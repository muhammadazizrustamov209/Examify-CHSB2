"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Profile() {
  const [user, setUser] = useState<any>(null)
  const [results, setResults] = useState<any[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", password: "", newPassword: "", confirmPassword: "" })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser")
    if (!currentUser) {
      router.push("/login")
      return
    }

    const userData = JSON.parse(currentUser)
    setUser(userData)
    setFormData({ name: userData.name, email: userData.email, password: "", newPassword: "", confirmPassword: "" })

    const userResults = JSON.parse(localStorage.getItem("userResults") || "[]")
    const filteredResults = userResults.filter((r: any) => r.userId === userData.id)
    setResults(filteredResults)
  }, [router])

  const handleSave = () => {
    setError("")
    setSuccess("")

    if (!formData.name) {
      setError("Ism bo'sh bo'lmasligi kerak")
      return
    }

    if (formData.newPassword) {
      if (formData.password !== user.password) {
        setError("Joriy parol noto'g'ri")
        return
      }

      if (formData.newPassword.length < 6) {
        setError("Yangi parol kamida 6 ta belgi bo'lishi kerak")
        return
      }

      if (formData.newPassword !== formData.confirmPassword) {
        setError("Parollar mos kelmadi")
        return
      }
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]")

    if (formData.email !== user.email && users.find((u: any) => u.email === formData.email)) {
      setError("Bu email allaqachon ro'yxatdan o'tgan")
      return
    }

    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
      password: formData.newPassword || user.password,
    }

    const updatedUsers = users.map((u: any) => (u.id === user.id ? updatedUser : u))

    localStorage.setItem("users", JSON.stringify(updatedUsers))
    localStorage.setItem("currentUser", JSON.stringify(updatedUser))

    setUser(updatedUser)
    setIsEditing(false)
    setSuccess("Profil muvaffaqiyatli yangilandi!")
  }

  if (!user) {
    return null
  }

  const avgScore = results.length > 0 ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length) : 0

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
      <Navbar />

      <main className="flex-1 px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="glass-effect-light backdrop-blur-md p-8 rounded-2xl border border-border mb-8 hover-lift">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold gradient-text mb-2">{user.name}</h1>
                <p className="text-muted-foreground">{user.email}</p>
                {user.isAdmin && <p className="text-purple-400 font-semibold mt-2">👑 Admin</p>}
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all font-semibold"
              >
                {isEditing ? "Bekor Qilish" : "Tahrirlash"}
              </button>
            </div>

            {isEditing && (
              <form className="space-y-4 border-t border-border pt-6">
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm animate-slide-in-up">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm animate-slide-in-up">
                    {success}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold mb-2">Ism</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Joriy Parol</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Parolni kiriting"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Yangi Parol (ixtiyoriy)</label>
                  <input
                    type="password"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>

                {formData.newPassword && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Parolni Tasdiqlang</label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSave}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all button-glow"
                >
                  O'zgartirishlarni Saqlash
                </button>
              </form>
            )}
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="glass-effect-light backdrop-blur-md p-6 rounded-xl border border-border text-center hover-lift">
              <div className="text-4xl font-bold gradient-text mb-2">{results.length}</div>
              <p className="text-muted-foreground">Testlar Yechilgan</p>
            </div>
            <div className="glass-effect-light backdrop-blur-md p-6 rounded-xl border border-border text-center hover-lift">
              <div className="text-4xl font-bold gradient-text mb-2">{avgScore}%</div>
              <p className="text-muted-foreground">O'rtacha Ball</p>
            </div>
            <div className="glass-effect-light backdrop-blur-md p-6 rounded-xl border border-border text-center hover-lift">
              <div className="text-4xl font-bold gradient-text mb-2">
                {results.reduce((sum, r) => sum + r.correctCount, 0)}
              </div>
              <p className="text-muted-foreground">To'g'ri Javoblar</p>
            </div>
          </div>

          {/* Recent Results */}
          <div className="glass-effect-light backdrop-blur-md p-8 rounded-2xl border border-border">
            <h2 className="text-2xl font-bold mb-6">So'nggi Natijalar</h2>

            {results.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">Hali test yechilmadi</p>
            ) : (
              <div className="space-y-3">
                {results
                  .slice(-10)
                  .reverse()
                  .map((result, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center p-4 bg-primary/5 rounded-lg border border-border/50 hover:border-accent/50 transition-all"
                    >
                      <div>
                        <p className="font-semibold">{result.testName}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(result.date).toLocaleDateString("uz")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold gradient-text">{result.score}%</p>
                        <p className="text-sm text-muted-foreground">
                          {result.correctCount}/{result.totalQuestions}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
