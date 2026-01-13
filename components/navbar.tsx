"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState("")
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    if (user) {
      const userData = JSON.parse(user)
      setIsLoggedIn(true)
      setUserName(userData.name)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    setIsLoggedIn(false)
    router.push("/")
    setIsOpen(false)
  }

  return (
    <nav className="glass-effect backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-2xl gradient-text hover:scale-110 transition-transform"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              📚
            </div>
            CHSB
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/tests" className="text-foreground hover:text-accent transition-colors">
              Testlar
            </Link>
            <Link href="/subjects" className="text-foreground hover:text-accent transition-colors">
              Fanlar
            </Link>
            {isLoggedIn && (
              <Link href="/results" className="text-foreground hover:text-accent transition-colors">
                Natijalar
              </Link>
            )}
            <Link href="/leaderboard" className="text-foreground hover:text-accent transition-colors">
              Reyting
            </Link>
            <Link href="/rules" className="text-foreground hover:text-accent transition-colors">
              Qoidalar
            </Link>
          </div>

          {/* Auth Buttons / User Menu */}
          <div className="hidden md:flex gap-4 items-center">
            {isLoggedIn ? (
              <>
                <Link href="/profile" className="text-foreground hover:text-accent transition-colors">
                  {userName}
                </Link>
                <button
                  onClick={() => router.push("/admin")}
                  className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors text-sm"
                >
                  Admin
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-sm"
                >
                  Chiqish
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
                >
                  Kirish
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                >
                  Ro'yxatdan O'tish
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <Link href="/tests" className="block py-2 px-4 text-foreground hover:bg-primary/10 rounded">
              Testlar
            </Link>
            <Link href="/subjects" className="block py-2 px-4 text-foreground hover:bg-primary/10 rounded">
              Fanlar
            </Link>
            {isLoggedIn && (
              <Link href="/results" className="block py-2 px-4 text-foreground hover:bg-primary/10 rounded">
                Natijalar
              </Link>
            )}
            <Link href="/leaderboard" className="block py-2 px-4 text-foreground hover:bg-primary/10 rounded">
              Reyting
            </Link>
            <Link href="/rules" className="block py-2 px-4 text-foreground hover:bg-primary/10 rounded">
              Qoidalar
            </Link>
            {isLoggedIn && (
              <>
                <Link href="/profile" className="block py-2 px-4 text-foreground hover:bg-primary/10 rounded">
                  {userName}
                </Link>
                <Link href="/admin" className="block py-2 px-4 text-foreground hover:bg-primary/10 rounded">
                  Admin
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-2 px-4 text-accent hover:bg-accent/10 rounded"
                >
                  Chiqish
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
