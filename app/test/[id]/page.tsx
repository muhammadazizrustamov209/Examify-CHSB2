"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  image?: string
  explanation?: string
  subject?: string
}

interface Test {
  id: string
  name: string
  questions: Question[]
  timeLimit: number
  subject?: string
}

export default function TakingTest() {
  const router = useRouter()
  const params = useParams()
  const testId = params.id as string

  const [test, setTest] = useState<Test | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [cheatingAttempts, setCheatingAttempts] = useState(0)
  const [isPageVisible, setIsPageVisible] = useState(true)

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    if (!user) {
      router.push("/login")
      return
    }

    const allTests = JSON.parse(localStorage.getItem("tests") || "[]")
    const foundTest = allTests.find((t: any) => t.id === testId)

    if (!foundTest) {
      router.push("/tests")
      return
    }

    setTest(foundTest)
    setTimeLeft(foundTest.timeLimit * 60)
    setAnswers(new Array(foundTest.questions.length).fill(-1))

    const enterFullScreen = async () => {
      try {
        await document.documentElement.requestFullscreen()
      } catch (err) {
        console.log("[v0] Fullscreen not available")
      }
    }
    enterFullScreen()
  }, [testId, router])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setCheatingAttempts((prev) => {
          const newAttempts = prev + 1
          if (newAttempts >= 2) {
            handleDisqualify()
            return newAttempts
          }
          return newAttempts
        })
      }
      setIsPageVisible(!document.hidden)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.shiftKey && e.key === "J") ||
        (e.ctrlKey && e.shiftKey && e.key === "C")
      ) {
        e.preventDefault()
        handleDisqualify()
      }
    }

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault()
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("contextmenu", handleContextMenu)
    document.addEventListener("copy", handleCopy)

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("contextmenu", handleContextMenu)
      document.removeEventListener("copy", handleCopy)
    }
  }, [cheatingAttempts])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleFinishTest()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [test])

  const handleDisqualify = () => {
    setIsFinished(true)
    const result = {
      testId: test?.id,
      testName: test?.name,
      userId: JSON.parse(localStorage.getItem("currentUser") || "{}").id,
      score: 0,
      correctCount: 0,
      wrongCount: test?.questions.length || 0,
      totalQuestions: test?.questions.length || 0,
      date: new Date().toISOString(),
      results: [],
      disqualified: true,
    }
    const userResults = JSON.parse(localStorage.getItem("userResults") || "[]")
    userResults.push(result)
    localStorage.setItem("userResults", JSON.stringify(userResults))

    alert("Siz qoidani buzdingiz! Test bekor qilindi.")
    router.push("/tests")
  }

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = optionIndex
    setAnswers(newAnswers)
  }

  const handleNextQuestion = () => {
    if (test && currentQuestion < test.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleFinishTest = () => {
    if (!test) return

    let correctCount = 0
    const results: any[] = []

    test.questions.forEach((question, index) => {
      const isCorrect = answers[index] === question.correctAnswer
      if (isCorrect) correctCount++

      results.push({
        questionId: question.id,
        userAnswer: answers[index],
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation,
      })
    })

    const score = Math.round((correctCount / test.questions.length) * 100)
    const result = {
      testId: test.id,
      testName: test.name,
      userId: JSON.parse(localStorage.getItem("currentUser") || "{}").id,
      score,
      correctCount,
      wrongCount: test.questions.length - correctCount,
      totalQuestions: test.questions.length,
      date: new Date().toISOString(),
      results,
    }

    const userResults = JSON.parse(localStorage.getItem("userResults") || "[]")
    userResults.push(result)
    localStorage.setItem("userResults", JSON.stringify(userResults))

    router.push(`/results/${test.id}?score=${score}&correct=${correctCount}`)
  }

  if (!test) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Testni yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  const question = test.questions[currentQuestion]
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/10 to-background flex flex-col">
      {/* Header */}
      <div className="glass-effect backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold gradient-text">{test.name}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div
              className={`text-2xl font-bold font-mono ${timeLeft < 300 ? "text-red-400 animate-pulse" : "text-accent"}`}
            >
              {minutes}:{seconds.toString().padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 py-8 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Question Area */}
          <div className="lg:col-span-3">
            <div className="glass-effect-light backdrop-blur-md p-8 rounded-2xl border border-border hover-lift">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-muted-foreground">
                    Savol {currentQuestion + 1}/{test.questions.length}
                  </span>
                  <div className="h-2 bg-muted rounded-full w-48">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                      style={{ width: `${((currentQuestion + 1) / test.questions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-8">{question.question}</h2>

              {question.image && (
                <div className="mb-8">
                  <img
                    src={question.image || "/placeholder.svg"}
                    alt="Question"
                    className="max-w-full h-64 rounded-lg object-contain"
                  />
                </div>
              )}

              <div className="space-y-3 mb-8">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      answers[currentQuestion] === index
                        ? "border-accent bg-accent/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          answers[currentQuestion] === index ? "border-accent bg-accent" : "border-border"
                        }`}
                      >
                        {answers[currentQuestion] === index && (
                          <div className="w-2 h-2 bg-background rounded-full"></div>
                        )}
                      </div>
                      <span>{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handlePrevQuestion}
                  disabled={currentQuestion === 0}
                  className="px-6 py-2 border border-primary text-primary rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/10 transition-all"
                >
                  ← Oldingi
                </button>

                {currentQuestion === test.questions.length - 1 ? (
                  <button
                    onClick={handleFinishTest}
                    className="px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all ml-auto button-glow font-semibold"
                  >
                    Testni Yakunlash
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all ml-auto button-glow font-semibold"
                  >
                    Keyingi →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Navigation */}
          <div className="glass-effect-light backdrop-blur-md p-6 rounded-2xl border border-border h-fit sticky top-24">
            <h3 className="font-semibold mb-4">Savollar</h3>
            <div className="grid grid-cols-4 gap-2">
              {test.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`aspect-square rounded-lg font-semibold transition-all ${
                    currentQuestion === index
                      ? "bg-gradient-to-br from-primary to-accent text-white"
                      : answers[index] === -1
                        ? "bg-muted text-muted-foreground"
                        : "bg-green-500/20 text-green-400"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <div className="text-sm text-muted-foreground space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-muted rounded"></div>
                  <span>Javob yoq</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500/50 rounded"></div>
                  <span>Javob bor</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
