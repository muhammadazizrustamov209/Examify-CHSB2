export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-md mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg gradient-text mb-4">CHSB Platform</h3>
            <p className="text-muted-foreground text-sm">
              O'zbek maktab o'quvchilari uchun eng yaxshi test tayyorlash platformasi.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Sahifalar</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/tests" className="hover:text-accent transition-colors">
                  Testlar
                </a>
              </li>
              <li>
                <a href="/subjects" className="hover:text-accent transition-colors">
                  Fanlar
                </a>
              </li>
              <li>
                <a href="/leaderboard" className="hover:text-accent transition-colors">
                  Reyting
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Hisob</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/login" className="hover:text-accent transition-colors">
                  Kirish
                </a>
              </li>
              <li>
                <a href="/register" className="hover:text-accent transition-colors">
                  Ro'yxatdan O'tish
                </a>
              </li>
              <li>
                <a href="/profile" className="hover:text-accent transition-colors">
                  Profil
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Qo'shimcha</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/rules" className="hover:text-accent transition-colors">
                  Qoidalar
                </a>
              </li>
              <li>
                <a href="/admin" className="hover:text-accent transition-colors">
                  Admin Panel
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; 2026 CHSB Test Platform. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}
