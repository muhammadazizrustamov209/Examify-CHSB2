"use client"

import React from "react"

declare global {
  interface Window {
    chsbInitialized?: boolean
  }
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  React.useEffect(() => {
    if (typeof window !== "undefined" && !window.chsbInitialized) {
      const existingTests = localStorage.getItem("tests")
      const existingAdmin = localStorage.getItem("users")

      if (!existingTests) {
        const sampleTests = [
          {
            id: "1",
            name: "Matematika - Algebra 1",
            subject: "Matematika",
            description: "Algebraik ifodalar va tenglamalar",
            icon: "📐",
            timeLimit: 60,
            questions: [
              {
                id: "1",
                question: "x + 5 = 12 tenglamani yeching",
                options: ["x = 5", "x = 7", "x = 12", "x = 17"],
                correctAnswer: 1,
                explanation: "x = 12 - 5 = 7",
              },
              {
                id: "2",
                question: "2x + 3 = 11 tenglamani yeching",
                options: ["x = 3", "x = 4", "x = 5", "x = 6"],
                correctAnswer: 2,
                explanation: "2x = 11 - 3 = 8, x = 8/2 = 4",
              },
              {
                id: "3",
                question: "x² = 25 tenglamaning yechimi nima?",
                options: ["x = 5", "x = -5", "x = ±5", "x = 0"],
                correctAnswer: 2,
                explanation: "x² = 25 da x = 5 yoki x = -5",
              },
            ],
          },
          {
            id: "2",
            name: "Fizika - Mexanika 1",
            subject: "Fizika",
            description: "Asosiy mexanika tushunchalari",
            icon: "⚛️",
            timeLimit: 60,
            questions: [
              {
                id: "1",
                question: "Tezlik nima?",
                options: ["Yo'lning vaqtga nisbati", "Vaqtning yo'lga nisbati", "Tezlanishning yo'lga nisbati"],
                correctAnswer: 0,
                explanation: "Tezlik = yo'l / vaqt formula bilan hisoblanadi",
              },
            ],
          },
          {
            id: "3",
            name: "Kimyo - Asosiylar 1",
            subject: "Kimyo",
            description: "Kimyaning asosiy tushunchalari",
            icon: "🧪",
            timeLimit: 60,
            questions: [
              {
                id: "1",
                question: "Atom nima?",
                options: ["Modaning eng kichik zarrachasi", "Molekulaning eng kichik zarrachasi"],
                correctAnswer: 0,
                explanation: "Atom - kimyoviy xossalarni saqlovchi modaning eng kichik zarrachasi",
              },
            ],
          },
        ]
        localStorage.setItem("tests", JSON.stringify(sampleTests))
      }

      if (!existingAdmin) {
        const defaultAdmin = {
          id: "admin-1",
          name: "Admin",
          email: "admin@chsb.uz",
          password: "Admin@123",
          grade: "12",
          isAdmin: true,
          isBlocked: false,
          createdAt: new Date().toISOString(),
        }
        localStorage.setItem("users", JSON.stringify([defaultAdmin]))
      }

      const subjects = localStorage.getItem("subjects")
      if (!subjects) {
        const defaultSubjects = [
          { name: "Matematika", icon: "📐", description: "Algebra, Geometriya, Trigonometriya" },
          { name: "Fizika", icon: "⚛️", description: "Mexanika, Elektromagnetizm, Termodinamika" },
          { name: "Kimyo", icon: "🧪", description: "Organik va Aorganik Kimyo" },
          { name: "Biologiya", icon: "🔬", description: "Zoologiya, Botanika, Ekologiya" },
          { name: "Ingliz Tili", icon: "🌐", description: "Grammar, Vocabulary, Speaking" },
          { name: "O'zbek Tili", icon: "📚", description: "Grammatika, Adabiyot, Stilistika" },
          { name: "Tarix", icon: "📖", description: "Eski va Yangi Tarix" },
          { name: "Geografiya", icon: "🗺️", description: "Fizik va Ijtimoiy Geografiya" },
        ]
        localStorage.setItem("subjects", JSON.stringify(defaultSubjects))
      }

      window.chsbInitialized = true
    }
  }, [])

  return <>{children}</>
}
