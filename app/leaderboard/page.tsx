"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<any[]>([])

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const results = JSON.parse(localStorage.getItem("userResults") || "[]")

    // Calculate average scores for each user
    const userStats = users.map((user) => {
      const userResults = results.filter((r: any) => r.userId === user.id)
      const totalTests = userResults.length
      const avgScore =
        totalTests > 0 ? Math.round(userResults.reduce((sum: number, r: any) => sum + r.score, 0) / totalTests) : 0

      return {
        ...user,
        avgScore,
        totalTests,
        totalCorrect: userResults.reduce((sum: number, r: any) => sum + r.correctCount, 0),
      }
    })

    // Sort by average score
    const sorted = userStats.sort((a, b) => b.avgScore - a.avgScore)
    setLeaderboard(sorted)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
      <Navbar />

      <main className="flex-1 px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Reyting Jadvali</h1>
          <p className="text-muted-foreground mb-12">Eng yaxshi o'quvchilarni ko'rish</p>

          <div className="glass-effect backdrop-blur-md rounded-2xl border border-border overflow-hidden">
            {leaderboard.length === 0 ? (
              <div className="p-12 text-center text-muted-foreground">Hali natija yo'q</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary/10 border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">O'rin</th>
                      <th className="px-6 py-4 text-left font-semibold">Ism</th>
                      <th className="px-6 py-4 text-left font-semibold">O'rtacha Ball</th>
                      <th className="px-6 py-4 text-left font-semibold">Testlar</th>
                      <th className="px-6 py-4 text-left font-semibold">To'g'ri Javoblar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((user, index) => (
                      <tr key={user.id} className="border-b border-border/50 hover:bg-primary/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent text-white font-bold">
                            {index + 1}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold">{user.name}</td>
                        <td className="px-6 py-4">
                          <span className="text-lg font-bold gradient-text">{user.avgScore}%</span>
                        </td>
                        <td className="px-6 py-4">{user.totalTests}</td>
                        <td className="px-6 py-4">{user.totalCorrect}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
