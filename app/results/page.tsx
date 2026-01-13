"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface TestResult {
  id: string
  testId: string
  testName: string
  subject: string
  score: number
  maxScore: number
  percentage: number
  correctAnswers: number
  wrongAnswers: number
  unanswered: number
  date: string
  disqualified: boolean
  answers: number[]
}

interface User {
  id: string
  email: string
  fullName: string
}

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<TestResult[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<"date" | "score">("date")

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser")
    if (!currentUser) {
      router.push("/login")
      return
    }

    const userData = JSON.parse(currentUser)
    setUser(userData)

    const allResults = JSON.parse(localStorage.getItem("testResults") || "[]")
    const userResults = allResults.filter((r: TestResult) => r.userId === userData.id)

    setResults(userResults)
    setLoading(false)
  }, [router])

  const sortedResults = [...results].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    } else {
      return b.percentage - a.percentage
    }
  })

  const averageScore =
    results.length > 0 ? (results.reduce((sum, r) => sum + r.percentage, 0) / results.length).toFixed(1) : 0

  const totalTests = results.length
  const passedTests = results.filter((r) => r.percentage >= 50 && !r.disqualified).length

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 flex items-center justify-center">
        <div className="text-white">Yuklanyapti...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Natijalar</h1>
          <p className="text-blue-200">Sizning test natijalaringiz</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <div className="text-blue-200 text-sm mb-2">Jami testlar</div>
            <div className="text-3xl font-bold text-white">{totalTests}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <div className="text-blue-200 text-sm mb-2">O'tgan testlar</div>
            <div className="text-3xl font-bold text-green-400">{passedTests}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <div className="text-blue-200 text-sm mb-2">O'rtacha baho</div>
            <div className="text-3xl font-bold text-purple-400">{averageScore}%</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <div className="text-blue-200 text-sm mb-2">Muvaffaqiyat darajasi</div>
            <div className="text-3xl font-bold text-yellow-400">
              {totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(0) : 0}%
            </div>
          </div>
        </div>

        {/* Sort and Filter */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setSortBy("date")}
            className={`px-4 py-2 rounded-lg transition-all ${
              sortBy === "date" ? "bg-purple-600 text-white" : "bg-white/10 text-blue-200 hover:bg-white/20"
            } border border-white/20`}
          >
            Sana bo'yicha
          </button>
          <button
            onClick={() => setSortBy("score")}
            className={`px-4 py-2 rounded-lg transition-all ${
              sortBy === "score" ? "bg-purple-600 text-white" : "bg-white/10 text-blue-200 hover:bg-white/20"
            } border border-white/20`}
          >
            Ball bo'yicha
          </button>
        </div>

        {/* Results List */}
        {sortedResults.length > 0 ? (
          <div className="space-y-4">
            {sortedResults.map((result) => (
              <Link key={result.id} href={`/results/${result.id}`}>
                <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 hover:border-purple-400 hover:bg-white/20 transition-all cursor-pointer">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{result.testName}</h3>
                      <p className="text-blue-200 text-sm mb-3">
                        {result.subject} - {new Date(result.date).toLocaleDateString("uz-UZ")}
                      </p>

                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="text-green-400">
                          <span className="text-blue-200">To'g'ri: </span>
                          {result.correctAnswers}
                        </div>
                        <div className="text-red-400">
                          <span className="text-blue-200">Noto'g'ri: </span>
                          {result.wrongAnswers}
                        </div>
                        <div className="text-yellow-400">
                          <span className="text-blue-200">Javob berilmagan: </span>
                          {result.unanswered}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-3xl font-bold text-white">{result.percentage}%</div>
                        <div className="text-blue-200 text-sm">
                          {result.score}/{result.maxScore}
                        </div>
                      </div>

                      {result.disqualified ? (
                        <div className="px-4 py-2 bg-red-500/20 border border-red-500 rounded-lg text-red-400 font-semibold text-sm">
                          Chetlatilgan
                        </div>
                      ) : result.percentage >= 50 ? (
                        <div className="px-4 py-2 bg-green-500/20 border border-green-500 rounded-lg text-green-400 font-semibold text-sm">
                          O'tgan
                        </div>
                      ) : (
                        <div className="px-4 py-2 bg-red-500/20 border border-red-500 rounded-lg text-red-400 font-semibold text-sm">
                          O'tmagan
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4 bg-black/20 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        result.percentage >= 70
                          ? "bg-green-500"
                          : result.percentage >= 50
                            ? "bg-yellow-500"
                            : "bg-red-500"
                      }`}
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-12 border border-white/20 text-center">
            <p className="text-blue-200 text-lg mb-4">Sizda hali natija yo'q</p>
            <Link href="/tests">
              <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all">
                Testni yechishni boshlash
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
