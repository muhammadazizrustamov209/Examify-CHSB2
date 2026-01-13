"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function AdminPanel() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("dashboard")
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [questions, setQuestions] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [results, setResults] = useState<any[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  const [tests, setTests] = useState<any[]>([])

  const [newSubjectName, setNewSubjectName] = useState("")
  const [newSubjectIcon, setNewSubjectIcon] = useState("📚")
  const [newSubjectDesc, setNewSubjectDesc] = useState("")

  const [newQuestion, setNewQuestion] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    subject: "Matematika",
    image: "",
    explanation: "",
  })
  const [imagePreview, setImagePreview] = useState<string>("")
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [userResults, setUserResults] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    if (!user) {
      router.push("/login")
      return
    }

    const userData = JSON.parse(user)

    if (!userData.isAdmin) {
      router.push("/")
      return
    }

    setCurrentUser(userData)
    loadData()
  }, [router])

  const loadData = () => {
    setQuestions(JSON.parse(localStorage.getItem("questions") || "[]"))
    setUsers(JSON.parse(localStorage.getItem("users") || "[]"))
    setResults(JSON.parse(localStorage.getItem("userResults") || "[]"))
    setSubjects(JSON.parse(localStorage.getItem("subjects") || "[]"))
    setTests(JSON.parse(localStorage.getItem("tests") || "[]"))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setImagePreview(base64)
        setNewQuestion({ ...newQuestion, image: base64 })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault()

    if (!newQuestion.question || newQuestion.options.some((opt) => !opt)) {
      alert("Barcha maydonlarni to'ldiring")
      return
    }

    const questionData = {
      ...newQuestion,
      id: Date.now().toString(),
    }

    const updatedQuestions = [...questions, questionData]
    localStorage.setItem("questions", JSON.stringify(updatedQuestions))
    setQuestions(updatedQuestions)

    setNewQuestion({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      subject: "Matematika",
      image: "",
      explanation: "",
    })
    setImagePreview("")

    alert("Savol muvaffaqiyatli qo'shildi!")
  }

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newSubjectName || !newSubjectIcon || !newSubjectDesc) {
      alert("Barcha maydonlarni to'ldiring")
      return
    }

    const newSubject = {
      name: newSubjectName,
      icon: newSubjectIcon,
      description: newSubjectDesc,
    }

    const updatedSubjects = [...subjects, newSubject]
    localStorage.setItem("subjects", JSON.stringify(updatedSubjects))
    setSubjects(updatedSubjects)

    setNewSubjectName("")
    setNewSubjectIcon("📚")
    setNewSubjectDesc("")
    alert("Fan muvaffaqiyatli qo'shildi!")
  }

  const handleDeleteSubject = (subjectName: string) => {
    if (confirm(`"${subjectName}" fanini o'chirishga ishonchingiz komilmi?`)) {
      const updatedSubjects = subjects.filter((s) => s.name !== subjectName)
      localStorage.setItem("subjects", JSON.stringify(updatedSubjects))
      setSubjects(updatedSubjects)
      alert("Fan o'chirildi!")
    }
  }

  const handleDeleteQuestion = (id: string) => {
    if (confirm("Savolni o'chirishga ishonchingiz komilmi?")) {
      const filtered = questions.filter((q) => q.id !== id)
      localStorage.setItem("questions", JSON.stringify(filtered))
      setQuestions(filtered)
      alert("Savol o'chirildi!")
    }
  }

  const handleMakeAdmin = (userId: string) => {
    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, isAdmin: true } : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setUsers(updatedUsers)
    alert("Foydalanuvchi adminlikka ko'tarildi!")
  }

  const handleRemoveAdmin = (userId: string) => {
    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, isAdmin: false } : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setUsers(updatedUsers)
    alert("Admin huquqi olib tashlandi!")
  }

  const handleBlockUser = (userId: string) => {
    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, isBlocked: !u.isBlocked } : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setUsers(updatedUsers)
  }

  const handleDeleteUser = (userId: string) => {
    if (confirm("Foydalanuvchini o'chirishga ishonchingiz komilmi?")) {
      const filteredUsers = users.filter((u) => u.id !== userId)
      localStorage.setItem("users", JSON.stringify(filteredUsers))
      setUsers(filteredUsers)
      alert("Foydalanuvchi o'chirildi!")
    }
  }

  const handleViewUserResults = (user: any) => {
    setSelectedUser(user)
    const userTestResults = results.filter((r) => r.userId === user.id)
    setUserResults(userTestResults)
  }

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const subjectStats: Record<string, number> = {}
  subjects.forEach((subject) => {
    subjectStats[subject.name] = questions.filter((q) => q.subject === subject.name).length
  })

  if (!currentUser) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
      <Navbar />

      <main className="flex-1 px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 gradient-text">Admin Panel</h1>
            <p className="text-muted-foreground">Platforma boshqarish (admin: {currentUser.name})</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border pb-4 overflow-x-auto">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-6 py-2 font-semibold whitespace-nowrap transition-all ${
                activeTab === "dashboard"
                  ? "border-b-2 border-accent text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Bosh sahifa
            </button>
            <button
              onClick={() => setActiveTab("subjects")}
              className={`px-6 py-2 font-semibold whitespace-nowrap transition-all ${
                activeTab === "subjects"
                  ? "border-b-2 border-accent text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Fanlar
            </button>
            <button
              onClick={() => setActiveTab("questions")}
              className={`px-6 py-2 font-semibold whitespace-nowrap transition-all ${
                activeTab === "questions"
                  ? "border-b-2 border-accent text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Savollar
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`px-6 py-2 font-semibold whitespace-nowrap transition-all ${
                activeTab === "users"
                  ? "border-b-2 border-accent text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Foydalanuvchilar
            </button>
            <button
              onClick={() => setActiveTab("results")}
              className={`px-6 py-2 font-semibold whitespace-nowrap transition-all ${
                activeTab === "results"
                  ? "border-b-2 border-accent text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Natijalar
            </button>
          </div>

          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="glass-effect backdrop-blur-md p-6 rounded-lg border border-border">
                  <div className="text-3xl font-bold gradient-text mb-2">{questions.length}</div>
                  <p className="text-muted-foreground">Jami Savollar</p>
                </div>
                <div className="glass-effect backdrop-blur-md p-6 rounded-lg border border-border">
                  <div className="text-3xl font-bold gradient-text mb-2">{users.length}</div>
                  <p className="text-muted-foreground">Jami Foydalanuvchilar</p>
                </div>
                <div className="glass-effect backdrop-blur-md p-6 rounded-lg border border-border">
                  <div className="text-3xl font-bold gradient-text mb-2">{users.filter((u) => u.isAdmin).length}</div>
                  <p className="text-muted-foreground">Adminlar</p>
                </div>
                <div className="glass-effect backdrop-blur-md p-6 rounded-lg border border-border">
                  <div className="text-3xl font-bold gradient-text mb-2">{results.length}</div>
                  <p className="text-muted-foreground">Jami Natijalar</p>
                </div>
              </div>

              <div className="glass-effect backdrop-blur-md p-6 rounded-lg border border-border">
                <h3 className="text-xl font-bold mb-4">Fan bo'yicha Savollar</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(subjectStats).map(([subject, count]) => (
                    <div key={subject} className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <p className="text-sm font-medium">{subject}</p>
                      <p className="text-2xl font-bold gradient-text">{count}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "subjects" && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border h-fit">
                <h2 className="text-2xl font-bold mb-6">Yangi Fan Qo'shish</h2>
                <form onSubmit={handleAddSubject} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Fan nomi</label>
                    <input
                      type="text"
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                      placeholder="Masalan: Kimyo"
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Emoji/Icon</label>
                    <input
                      type="text"
                      value={newSubjectIcon}
                      onChange={(e) => setNewSubjectIcon(e.target.value)}
                      placeholder="🧪"
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Ta'rif</label>
                    <textarea
                      value={newSubjectDesc}
                      onChange={(e) => setNewSubjectDesc(e.target.value)}
                      placeholder="Fan haqida qisqa ta'rif"
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none h-20"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                  >
                    Fan Qo'shish
                  </button>
                </form>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Mavjud Fanlar</h2>
                {subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="glass-effect backdrop-blur-md p-4 rounded-lg border border-border flex justify-between items-center"
                  >
                    <div>
                      <p className="text-lg font-bold">
                        {subject.icon} {subject.name}
                      </p>
                      <p className="text-sm text-muted-foreground">{subject.description}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteSubject(subject.name)}
                      className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all"
                    >
                      O'chirish
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Questions Tab */}
          {activeTab === "questions" && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Add Question Form */}
              <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border h-fit">
                <h2 className="text-2xl font-bold mb-6">Yangi Savol Qo'shish</h2>

                <form onSubmit={handleAddQuestion} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Savol</label>
                    <textarea
                      value={newQuestion.question}
                      onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                      placeholder="Savolni yozing"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none h-24"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Fan</label>
                    <select
                      value={newQuestion.subject}
                      onChange={(e) => setNewQuestion({ ...newQuestion, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    >
                      {subjects.map((subject) => (
                        <option key={subject.name} value={subject.name}>
                          {subject.icon} {subject.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Rasm (ixtiyoriy)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg"
                    />
                    {imagePreview && (
                      <div className="mt-3">
                        <img
                          src={imagePreview || "/placeholder.svg"}
                          alt="Preview"
                          className="max-w-full h-32 rounded-lg object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {[0, 1, 2, 3].map((idx) => (
                    <div key={idx}>
                      <label className="block text-sm font-semibold mb-2">Javob {idx + 1}</label>
                      <input
                        type="text"
                        value={newQuestion.options[idx]}
                        onChange={(e) => {
                          const opts = [...newQuestion.options]
                          opts[idx] = e.target.value
                          setNewQuestion({ ...newQuestion, options: opts })
                        }}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                        required
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-sm font-semibold mb-2">To'g'ri Javob</label>
                    <select
                      value={newQuestion.correctAnswer}
                      onChange={(e) =>
                        setNewQuestion({ ...newQuestion, correctAnswer: Number.parseInt(e.target.value) })
                      }
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    >
                      {[0, 1, 2, 3].map((idx) => (
                        <option key={idx} value={idx}>
                          Javob {idx + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Izoh (ixtiyoriy)</label>
                    <textarea
                      value={newQuestion.explanation}
                      onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
                      placeholder="Javobning izohini yozing"
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none h-16"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all button-glow"
                  >
                    Savolni Qo'shish
                  </button>
                </form>
              </div>

              {/* Questions List */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Mavjud Savollar ({questions.length})</h2>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {questions.map((q) => (
                    <div
                      key={q.id}
                      className="glass-effect backdrop-blur-md p-4 rounded-lg border border-border hover-lift"
                    >
                      <p className="font-semibold mb-2 text-sm line-clamp-2">{q.question}</p>
                      <p className="text-xs text-muted-foreground mb-2">{q.subject}</p>
                      {q.image && <div className="text-xs text-accent mb-2">📷 Rasm mavjud</div>}
                      {q.explanation && <div className="text-xs text-green-400 mb-2">✓ Izoh mavjud</div>}
                      <button
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="text-xs px-3 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-all"
                      >
                        O'chirish
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div className="space-y-6">
              <div className="glass-effect backdrop-blur-md p-6 rounded-2xl border border-border">
                <div className="flex gap-4 mb-6">
                  <input
                    type="text"
                    placeholder="Ism yoki email bo'yicha qidirish..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr>
                        <th className="text-left py-3 px-4">Ism</th>
                        <th className="text-left py-3 px-4">Email</th>
                        <th className="text-left py-3 px-4">Sinf</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Amallar</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="text-center py-8 text-muted-foreground">
                            Foydalanuvchilar topilmadi
                          </td>
                        </tr>
                      ) : (
                        filteredUsers.map((user) => (
                          <tr key={user.id} className="border-b border-border/50 hover:bg-primary/5">
                            <td className="py-3 px-4">{user.name}</td>
                            <td className="py-3 px-4 text-xs">{user.email}</td>
                            <td className="py-3 px-4">{user.grade}-sinf</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2 flex-wrap">
                                {user.isAdmin && <span className="text-purple-400 text-xs font-semibold">Admin</span>}
                                {user.isBlocked && (
                                  <span className="text-red-400 text-xs font-semibold">Bloklangan</span>
                                )}
                                {!user.isAdmin && !user.isBlocked && (
                                  <span className="text-green-400 text-xs font-semibold">Faol</span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-1 flex-wrap">
                                <button
                                  onClick={() => handleViewUserResults(user)}
                                  className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/30"
                                >
                                  Natijalar
                                </button>
                                {!user.isAdmin && user.id !== currentUser.id && (
                                  <button
                                    onClick={() => handleMakeAdmin(user.id)}
                                    className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded hover:bg-purple-500/30"
                                  >
                                    Admin
                                  </button>
                                )}
                                {user.isAdmin && user.id !== currentUser.id && (
                                  <button
                                    onClick={() => handleRemoveAdmin(user.id)}
                                    className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30"
                                  >
                                    O'chirish
                                  </button>
                                )}
                                <button
                                  onClick={() => handleBlockUser(user.id)}
                                  className={`text-xs px-2 py-1 rounded ${
                                    user.isBlocked ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                                  }`}
                                >
                                  {user.isBlocked ? "Ochish" : "Blok"}
                                </button>
                                {user.id !== currentUser.id && (
                                  <button
                                    onClick={() => handleDeleteUser(user.id)}
                                    className="text-xs px-2 py-1 bg-red-700/20 text-red-500 rounded hover:bg-red-700/30"
                                  >
                                    Del
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* User Results Modal */}
              {selectedUser && (
                <div className="glass-effect backdrop-blur-md p-6 rounded-2xl border border-border">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">
                      {selectedUser.name} - Test Natijalari ({userResults.length})
                    </h3>
                    <button
                      onClick={() => setSelectedUser(null)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      ✕
                    </button>
                  </div>

                  {userResults.length === 0 ? (
                    <p className="text-muted-foreground">Bu foydalanuvchi hali test yechmadi</p>
                  ) : (
                    <div className="space-y-3">
                      {userResults.map((result, idx) => (
                        <div key={idx} className="p-3 bg-primary/5 rounded-lg border border-border/50">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-semibold">{result.testName}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(result.date).toLocaleDateString("uz")}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold gradient-text">{result.score}%</p>
                              <p className="text-xs text-muted-foreground">
                                {result.correctCount}/{result.totalQuestions}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Results Tab */}
          {activeTab === "results" && (
            <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border overflow-x-auto">
              <h2 className="text-2xl font-bold mb-6">Barcha Test Natijalari ({results.length})</h2>

              {results.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">Hali natijalar yo'q</p>
              ) : (
                <table className="w-full text-sm">
                  <thead className="border-b border-border">
                    <tr>
                      <th className="text-left py-3 px-4">Foydalanuvchi</th>
                      <th className="text-left py-3 px-4">Test</th>
                      <th className="text-left py-3 px-4">Ball</th>
                      <th className="text-left py-3 px-4">To'g'ri</th>
                      <th className="text-left py-3 px-4">Sana</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result, idx) => (
                      <tr key={idx} className="border-b border-border/50 hover:bg-primary/5">
                        <td className="py-3 px-4">{users.find((u) => u.id === result.userId)?.name || "Noma'lum"}</td>
                        <td className="py-3 px-4">{result.testName}</td>
                        <td className="py-3 px-4 font-bold gradient-text">{result.score}%</td>
                        <td className="py-3 px-4">
                          {result.correctCount}/{result.totalQuestions}
                        </td>
                        <td className="py-3 px-4">{new Date(result.date).toLocaleDateString("uz")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
