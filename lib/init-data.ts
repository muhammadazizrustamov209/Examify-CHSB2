export function initializeSampleData() {
  const existingTests = localStorage.getItem("tests")

  if (existingTests) {
    return // Already initialized
  }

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
        {
          id: "4",
          question: "3x - 2 = 7 tenglamani yeching",
          options: ["x = 2", "x = 3", "x = 4", "x = 5"],
          correctAnswer: 2,
          explanation: "3x = 7 + 2 = 9, x = 9/3 = 3",
        },
        {
          id: "5",
          question: "(x + 2)(x - 3) = 0 tenglamaning yechimi",
          options: ["x = 2", "x = -2 yoki x = 3", "x = 3", "x = -2"],
          correctAnswer: 1,
          explanation: "x + 2 = 0 yoki x - 3 = 0 bo'lsa, x = -2 yoki x = 3",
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
          options: [
            "Yo'lning vaqtga nisbati",
            "Vaqtning yo'lga nisbati",
            "Tezlanishning yo'lga nisbati",
            "Massaning kuchga nisbati",
          ],
          correctAnswer: 0,
          explanation: "Tezlik = yo'l / vaqt formula bilan hisoblanadi",
        },
        {
          id: "2",
          question: "Nyutonning ikkinchi qonuni nimani ifodalaydi?",
          options: ["F = ma", "F = mv", "F = m + a", "F = m - a"],
          correctAnswer: 0,
          explanation: "Nyutonning ikkinchi qonuni: Kuch = massa × tezlanish",
        },
        {
          id: "3",
          question: "Erkin tushish tezlangishi qancha?",
          options: ["5 m/s²", "9.8 m/s²", "15 m/s²", "20 m/s²"],
          correctAnswer: 1,
          explanation: "Erkin tushish tezlangishi g ≈ 9.8 m/s²",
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
          options: [
            "Modaning eng kichik zarrachasi",
            "Molekulaning eng kichik zarrachasi",
            "Elektronning to'plami",
            "Tuzchanaklar",
          ],
          correctAnswer: 0,
          explanation: "Atom - kimyoviy xossalarni saqlovchi modaning eng kichik zarrachasi",
        },
        {
          id: "2",
          question: "H₂O nima?",
          options: ["Kislorod", "Vodorod", "Suv", "Havo"],
          correctAnswer: 2,
          explanation: "H₂O - suvning kimyoviy formulasi, 2 ta vodorod va 1 ta kislorod atomidan iborat",
        },
      ],
    },
    {
      id: "4",
      name: "Biologiya - Hujayra 1",
      subject: "Biologiya",
      description: "Hujayra tuzilishi va funksiyasi",
      icon: "🔬",
      timeLimit: 60,
      questions: [
        {
          id: "1",
          question: "Hujayra nima?",
          options: [
            "Organizmning eng kichik funksional birligi",
            "DNKning eng kichik qismi",
            "Proteinning eng kichik qismi",
            "Mitokondriyaning eng kichik qismi",
          ],
          correctAnswer: 0,
          explanation: "Hujayra - barcha tirik organizmlarning eng kichik funksional birligi",
        },
        {
          id: "2",
          question: "Mitoxondriya nima vazifasini bajaradi?",
          options: ["Energiya ishlab chiqaradi", "Shodlik beradi", "Moddani parchalaydi", "Selezni o'smaga soljitadi"],
          correctAnswer: 0,
          explanation: 'Mitoxondriya - hujayraning "energiya elektrstansiyasi", ATP ishlab chiqaradi',
        },
      ],
    },
    {
      id: "5",
      name: "Ingliz Tili - Grammar 1",
      subject: "Ingliz Tili",
      description: "Asosiy grammatik qoidalar",
      icon: "🌐",
      timeLimit: 60,
      questions: [
        {
          id: "1",
          question: '"I am" va "I are" dan qaysi to\'g\'ri?',
          options: ["I am to'g'ri", "I are to'g'ri", "Ikkalasi ham to'g'ri", "Ikkalasi ham noto'g'ri"],
          correctAnswer: 0,
          explanation: "\"I am\" to'g'ri, \"I are\" noto'g'ri",
        },
      ],
    },
  ]

  localStorage.setItem("tests", JSON.stringify(sampleTests))
}
