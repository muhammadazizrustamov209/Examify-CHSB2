"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    setIsLoggedIn(!!user)
    setIsLoading(false)

    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.length === 0) {
      const adminUser = {
        id: "admin-default",
        name: "Admin",
        email: "admin@chsb.uz",
        password: "Admin@123",
        grade: "12",
        isAdmin: true,
        isBlocked: false,
        createdAt: new Date().toISOString(),
      }
      users.push(adminUser)
      localStorage.setItem("users", JSON.stringify(users))
    }
  }, [])

  const handleStartTest = () => {
    if (isLoggedIn) {
      router.push("/tests")
    } else {
      router.push("/login")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-float-up"></div>
        <div
          className="absolute bottom-10 left-20 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl animate-float-up"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 right-1/4 w-72 h-72 bg-accent/20 rounded-full filter blur-3xl animate-float-up"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <Navbar />

      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
          <div className="relative z-10 max-w-6xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-slide-in-down">
              <span className="gradient-text">CHSB Test</span>
              <br />
              <span className="text-foreground">Tayyorlash Platformasi</span>
            </h1>

            <p className="text-lg md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-in-up">
              Maktab o'quvchilari uchun eng yaxshi test tayyorlash platformasi. Binafsha, ko'k ranglarida zamonaviy
              dizayn va barcha xususiyatlar bilan.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <button
                onClick={handleStartTest}
                className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 button-glow"
              >
                {isLoggedIn ? "Testlarni Ko'rish" : "Boshlamoq"}
              </button>
              <button
                onClick={() => router.push(isLoggedIn ? "/profile" : "/register")}
                className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
              >
                {isLoggedIn ? "Profilim" : "Ro'yxatdan O'tish"}
              </button>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6 mt-20">
              <div className="glass-effect-light p-8 rounded-xl backdrop-blur-md animate-fade-in hover-lift">
                <div className="text-5xl font-bold gradient-text mb-2">1000+</div>
                <p className="text-muted-foreground text-lg">Savol</p>
              </div>
              <div
                className="glass-effect-light p-8 rounded-xl backdrop-blur-md animate-fade-in hover-lift"
                style={{ animationDelay: "0.1s" }}
              >
                <div className="text-5xl font-bold gradient-text mb-2">50+</div>
                <p className="text-muted-foreground text-lg">Fanlar</p>
              </div>
              <div
                className="glass-effect-light p-8 rounded-xl backdrop-blur-md animate-fade-in hover-lift"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="text-5xl font-bold gradient-text mb-2">5000+</div>
                <p className="text-muted-foreground text-lg">O'quvchi</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-card/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Asosiy Xususiyatlar</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "⏱️", title: "Vaqt Bilan Cheklangan", desc: "60 daqiqa ichida testni yechib chiqish kerak" },
                { icon: "🎯", title: "Avtomatik Baholash", desc: "Testni yechib bo'lgandan keyin darhol natija" },
                { icon: "🔒", title: "Xavfsiz Tizim", desc: "Anti-cheating tizimi orqali adolatli natijalar" },
                { icon: "📊", title: "Reyting Jadvali", desc: "Boshqa o'quvchilar bilan raqobat qiling" },
                { icon: "📱", title: "Responsive Dizayn", desc: "Har qanday qurilmada to'g'ri ko'rinadi" },
                { icon: "✨", title: "Modern Interfeys", desc: "Zamonaviy dizayn va smooth animatsiyalar" },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="glass-effect-light p-8 rounded-xl backdrop-blur-md hover:scale-105 transition-transform duration-300 hover-lift"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-effect-light backdrop-blur-md p-12 rounded-2xl border border-border hover-lift">
              <h2 className="text-4xl font-bold mb-4 gradient-text">Shunga Tayyor Musiz?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Bugun ro'yxatdan o'ting va o'qishni boshlang. Bepul va bemorni!
              </p>
              <button
                onClick={() => router.push(isLoggedIn ? "/tests" : "/register")}
                className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all button-glow"
              >
                {isLoggedIn ? "Testlarni Ko'rish" : "Bepul Ro'yxatdan O'tish"}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
