"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Subjects() {
  const [subjects, setSubjects] = useState<any[]>([])
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [subjectTests, setSubjectTests] = useState<any[]>([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [allTests, setAllTests] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    setIsLoggedIn(!!user)

    const savedSubjects = localStorage.getItem("subjects")
    if (savedSubjects) {
      setSubjects(JSON.parse(savedSubjects))
    }

    const tests = JSON.parse(localStorage.getItem("tests") || "[]")
    setAllTests(tests)
  }, [])

  const handleSelectSubject = (subjectName: string) => {
    if (!isLoggedIn) {
      router.push("/login")
      return
    }
    setSelectedSubject(subjectName)
    const tests = allTests.filter((t) => t.subject === subjectName)
    setSubjectTests(tests)
  }

  const handleStartTest = (testId: string) => {
    router.push(`/test/${testId}`)
  }

  if (selectedSubject) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
        <Navbar />

        <main className="flex-1 px-4 py-20">
          <div className="max-w-7xl mx-auto">
            <button
              onClick={() => setSelectedSubject(null)}
              className="mb-6 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10"
            >
              ← Orqaga
            </button>

            <h1 className="text-4xl font-bold mb-2 gradient-text">{selectedSubject}</h1>
            <p className="text-muted-foreground mb-12">O'sha fanga aloqador testlar</p>

            {subjectTests.length === 0 ? (
              <div className="glass-effect backdrop-blur-md p-12 rounded-xl text-center border border-border">
                <p className="text-xl text-muted-foreground">Bu fan bo'yicha testlar yo'q</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjectTests.map((test) => (
                  <div
                    key={test.id}
                    className="glass-effect backdrop-blur-md p-6 rounded-xl border border-border hover:border-accent/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{test.name}</h3>
                        <p className="text-sm text-muted-foreground">{test.subject}</p>
                      </div>
                      <div className="text-3xl">{test.icon || "📝"}</div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4">{test.description}</p>

                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Savollar:</span>
                        <span className="font-semibold">{test.questions.length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Vaqt:</span>
                        <span className="font-semibold">{test.timeLimit} min</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartTest(test.id)}
                      className="w-full py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                    >
                      Testni Boshlash
                    </button>
                  </div>
                ))}
              </div>
            )}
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
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Fanlar</h1>
          <p className="text-muted-foreground mb-12">Fanni tanlang va o'sha fanga aloqador testlarni yeching</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <button
                key={subject.name}
                onClick={() => handleSelectSubject(subject.name)}
                className="glass-effect backdrop-blur-md p-6 rounded-2xl border border-border hover:border-accent/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:scale-105 text-left"
              >
                <div className="text-5xl mb-4">{subject.icon}</div>
                <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
                <p className="text-sm text-muted-foreground">{subject.description}</p>
              </button>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
