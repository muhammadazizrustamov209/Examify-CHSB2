"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Results() {
  const router = useRouter()
  const params = useParams()
  const testId = params.id as string

  const [result, setResult] = useState<any>(null)
  const [test, setTest] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    if (!user) {
      router.push("/login")
      return
    }

    const allTests = JSON.parse(localStorage.getItem("tests") || "[]")
    const foundTest = allTests.find((t: any) => t.id === testId)

    if (foundTest) {
      setTest(foundTest)
    }

    const userResults = JSON.parse(localStorage.getItem("userResults") || "[]")
    const testResult = userResults.find((r: any) => r.testId === testId)

    if (testResult) {
      setResult(testResult)
    }

    setLoading(false)
  }, [testId, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Natijalar yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  if (!result || !test) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
        <Navbar />
        <main className="flex-1 px-4 py-20 flex items-center justify-center">
          <div className="max-w-4xl mx-auto w-full">
            <div className="glass-effect-light backdrop-blur-md p-12 rounded-2xl border border-border text-center">
              <h1 className="text-3xl font-bold mb-6">Natija Topilmadi</h1>
              <p className="text-muted-foreground mb-8">Bu test uchun natija mavjud emas</p>
              <button
                onClick={() => router.push("/tests")}
                className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                Testlarga Qaytish
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (result.disqualified) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
        <Navbar />
        <main className="flex-1 px-4 py-20 flex items-center justify-center">
          <div className="max-w-4xl mx-auto w-full">
            <div className="glass-effect-light backdrop-blur-md p-12 rounded-2xl border border-border text-center">
              <h1 className="text-5xl font-bold text-red-400 mb-6">Test Bekor Qilindi!</h1>
              <p className="text-xl text-muted-foreground mb-8">Siz qoidani buzdingiz. Test natijasi saqlanmadi.</p>
              <button
                onClick={() => router.push("/tests")}
                className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                Testlarga Qaytish
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
      <Navbar />

      <main className="flex-1 px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="glass-effect-light backdrop-blur-md p-12 rounded-2xl border border-border text-center mb-8 hover-lift">
            <h1 className="text-5xl font-bold gradient-text mb-6">Tabriklaymiz!</h1>

            <div className="mb-8">
              <div className="text-8xl font-bold mb-4">
                <span className="gradient-text">{result.score}%</span>
              </div>
              <p className="text-2xl font-semibold mb-2">{result.testName}</p>
              <p className="text-muted-foreground text-lg">
                {result.correctCount} ta to'g'ri / {result.totalQuestions} ta savol
              </p>
            </div>

            <button
              onClick={() => router.push("/tests")}
              className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all button-glow"
            >
              Testlarga Qaytish
            </button>
          </div>

          {/* Detailed Results */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-6">Batafsil Natijalar</h2>

            {result.results &&
              result.results.map((item: any, index: number) => {
                const question = test.questions && test.questions[index]

                if (!question) {
                  return (
                    <div
                      key={index}
                      className="glass-effect-light backdrop-blur-md p-6 rounded-xl border-l-4 border-yellow-500 bg-yellow-500/5"
                    >
                      <p className="text-muted-foreground">Savol ma'lumotlari topilmadi</p>
                    </div>
                  )
                }

                return (
                  <div
                    key={index}
                    className={`glass-effect-light backdrop-blur-md p-6 rounded-xl border-l-4 hover-lift ${
                      item.isCorrect ? "border-green-500 bg-green-500/5" : "border-red-500 bg-red-500/5"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`text-3xl font-bold ${item.isCorrect ? "text-green-400" : "text-red-400"}`}>
                        {item.isCorrect ? "✓" : "✗"}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold mb-2">
                          Savol {index + 1}: {question.question}
                        </p>

                        {question.image && (
                          <div className="mb-3">
                            <img
                              src={question.image || "/placeholder.svg"}
                              alt="Question"
                              className="max-w-full h-32 rounded-lg object-contain"
                            />
                          </div>
                        )}

                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Sizning javob:</span>{" "}
                            <span
                              className={item.isCorrect ? "text-green-400 font-semibold" : "text-red-400 font-semibold"}
                            >
                              {item.userAnswer !== undefined && item.userAnswer !== -1
                                ? question.options[item.userAnswer]
                                : "Javob berilmadi"}
                            </span>
                          </div>

                          {!item.isCorrect && (
                            <div>
                              <span className="text-muted-foreground">To'g'ri javob:</span>{" "}
                              <span className="text-green-400 font-semibold">
                                {question.options[question.correctAnswer]}
                              </span>
                            </div>
                          )}

                          {question.explanation && (
                            <div className="mt-3 p-3 bg-primary/20 rounded border border-primary/50">
                              <p className="text-muted-foreground">
                                <strong>Izoh:</strong> {question.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
