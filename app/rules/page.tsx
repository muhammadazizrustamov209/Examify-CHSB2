"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Rules() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/10 to-background">
      <Navbar />

      <main className="flex-1 px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-12 gradient-text">Test Qoidalari</h1>

          <div className="space-y-8">
            <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border">
              <h2 className="text-2xl font-bold mb-4">⏱️ Vaqt Tizimi</h2>
              <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                <li>Har bir test 60 daqiqa vaqtiga cheklangan</li>
                <li>Vaqt tugagandan keyin test avtomatik yakunlanadi</li>
                <li>Vaqt takrorlanib boshlanmaydi</li>
              </ul>
            </div>

            <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border">
              <h2 className="text-2xl font-bold mb-4">✅ Javoblar va Baholash</h2>
              <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                <li>To'g'ri javob uchun 100% foiz beriladi</li>
                <li>Noto'g'ri javob uchun 0% foiz beriladi</li>
                <li>Test yakunlaganidan keyin avtomatik baholama o'tkaziladi</li>
                <li>Har bir savol uchun izoh ko'rish mumkin</li>
              </ul>
            </div>

            <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border">
              <h2 className="text-2xl font-bold mb-4">🚫 Anti-Cheating Qoidalari</h2>
              <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                <li>Testni yechayotganda sahifani tark etmaslik kerak</li>
                <li>Sahifani tark etish 2-marta chetlatishga olib keladi</li>
                <li>Copy-Paste funksiyasi o'chirilgan</li>
                <li>Right-click (o'ng tugmasi) bloklanigan</li>
                <li>Developer Tools ochilsa test darhol to'xtaydi</li>
                <li>Fokus yo'qolsa hisoblanib boriladi</li>
              </ul>
            </div>

            <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border">
              <h2 className="text-2xl font-bold mb-4">⚠️ Chetlatish</h2>
              <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                <li>Qoidani buzan o'quvchi testdan chetlatiladi</li>
                <li>Chetlatirish modali chiqadi va natija saqlanmaydi</li>
                <li>Chetlatirish adminlar tomonidan o'chirilishi mumkin</li>
              </ul>
            </div>

            <div className="glass-effect backdrop-blur-md p-8 rounded-2xl border border-border">
              <h2 className="text-2xl font-bold mb-4">🎯 Reyting Jadvali</h2>
              <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                <li>O'rtacha ballga qarab reytingda o'rin belgilanadi</li>
                <li>Reyting haftasiga bir marta yangilanadi</li>
                <li>Reytingda birinchi 100 o'quvchi ko'rsatiladi</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
