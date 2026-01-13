// ========== STATE MANAGEMENT ==========
let currentUser = null
let allQuestions = []
let allUsers = []
let currentTest = null
let testAnswers = {}
let cheatingWarnings = 0
let testTimer = null
let testStartTime = null

// ========== INITIALIZATION ==========
document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage()
  initializeEventListeners()
  initializeData()
  setupAntiCheating()
  updateNavbar()
  loadPage("home")
})

// ========== DATA INITIALIZATION ==========
function initializeData() {
  // Default Admin Account
  if (!JSON.parse(localStorage.getItem("users") || "[]").some((u) => u.email === "admin@chsb.uz")) {
    const admin = {
      id: generateId(),
      name: "System Admin",
      email: "admin@chsb.uz",
      password: hashPassword("Admin@123"),
      isAdmin: true,
      isPrimaryAdmin: true,
      verified: true,
      createdAt: new Date().toISOString(),
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    users.push(admin)
    localStorage.setItem("users", JSON.stringify(users))
  }

  // Sample Questions
  if (allQuestions.length === 0) {
    allQuestions = [
      {
        id: generateId(),
        subject: "Math",
        text: "Uchburchakning burchaklari yig'indisi nechaga teng?",
        options: ["90°", "180°", "270°", "360°"],
        correct: 2,
        image: null,
        explanation: "Uchburchakning burchaklari yig'indisi 180°ga teng.",
      },
      {
        id: generateId(),
        subject: "Math",
        text: "2^3 nechaga teng?",
        options: ["6", "8", "9", "10"],
        correct: 2,
        image: null,
        explanation: "2^3 = 2 × 2 × 2 = 8",
      },
      {
        id: generateId(),
        subject: "Physics",
        text: "Yorug'likning tezligi nechaga teng?",
        options: ["300,000 km/s", "150,000 km/s", "400,000 km/s", "250,000 km/s"],
        correct: 1,
        image: null,
        explanation: "Yorug'likning tezligi 300,000 km/s ga teng.",
      },
      {
        id: generateId(),
        subject: "Chemistry",
        text: "Suv necha atomi bilan tashkil topgan?",
        options: ["1", "2", "3", "4"],
        correct: 3,
        image: null,
        explanation: "Suv (H₂O) 2 ta vodorod va 1 ta kislorod atomidan tashkil topgan, jami 3 ta atom.",
      },
      {
        id: generateId(),
        subject: "Biology",
        text: "Qanday organellada energiya paydo bo'ladi?",
        options: ["Mitoxondriya", "Yadro", "Ribosoma", "Xloroplast"],
        correct: 1,
        image: null,
        explanation: "Mitoxondriyada energiya (ATP) paydo bo'ladi.",
      },
    ]
    localStorage.setItem("questions", JSON.stringify(allQuestions))
  } else {
    allQuestions = JSON.parse(localStorage.getItem("questions") || "[]")
  }
}

// ========== EVENT LISTENERS ==========
function initializeEventListeners() {
  // Page Navigation
  document.querySelectorAll(".nav-link, [data-page]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const page = e.currentTarget.getAttribute("data-page") || e.currentTarget.getAttribute("href").slice(1)
      loadPage(page)
    })
  })

  // Auth Buttons
  document.getElementById("loginBtn").addEventListener("click", () => openAuthModal())
  document.getElementById("logoutBtn").addEventListener("click", () => handleLogout())
  document.getElementById("closeAuthModal").addEventListener("click", () => closeAuthModal())

  // Start Test Button
  document.getElementById("startBtn").addEventListener("click", () => {
    if (!currentUser) {
      openAuthModal()
    } else {
      loadPage("tests")
    }
  })

  // Admin Panel Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      switchTab(e.target.getAttribute("data-tab"))
    })
  })

  // Hamburger Menu
  const hamburger = document.getElementById("hamburger")
  const navMenu = document.getElementById("navbarMenu")
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active")
    })
  }
}

// ========== AUTHENTICATION ==========
function handleLogin(e) {
  e.preventDefault()
  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  const users = JSON.parse(localStorage.getItem("users") || "[]")
  const user = users.find((u) => u.email === email)

  if (!user) {
    alert("Foydalanuvchi topilmadi")
    return
  }

  if (!verifyPassword(password, user.password)) {
    alert("Parol noto'g'ri")
    return
  }

  if (!user.verified) {
    // Show OTP verification form
    sessionStorage.setItem("pendingUser", JSON.stringify(user))
    switchAuthForm("verify")
    sendOTP(email)
    return
  }

  currentUser = user
  localStorage.setItem("currentUser", JSON.stringify(user))
  closeAuthModal()
  updateNavbar()
  loadPage("home")
}

function handleRegister(e) {
  e.preventDefault()
  const name = document.getElementById("regName").value
  const email = document.getElementById("regEmail").value
  const password = document.getElementById("regPassword").value
  const confirmPassword = document.getElementById("regConfirmPassword").value

  if (password !== confirmPassword) {
    alert("Parollar mos emas")
    return
  }

  const users = JSON.parse(localStorage.getItem("users") || "[]")

  // Admin email ni tekshirish
  if (email === "admin@chsb.uz") {
    alert("Bu emaildan ro'yxatdan o'tib bo'lmaydi")
    return
  }

  if (users.some((u) => u.email === email)) {
    alert("Bu email bilan ro'yxatdan o'tilgan")
    return
  }

  const newUser = {
    id: generateId(),
    name,
    email,
    password: hashPassword(password),
    isAdmin: false,
    verified: false,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  localStorage.setItem("users", JSON.stringify(users))

  // Send OTP
  sessionStorage.setItem("pendingUser", JSON.stringify(newUser))
  switchAuthForm("verify")
  sendOTP(email)
}

function handleVerify(e) {
  e.preventDefault()
  const code = document.getElementById("verifyCode").value
  const storedCode = sessionStorage.getItem("otpCode")

  if (code !== storedCode) {
    alert("Kod noto'g'ri")
    return
  }

  const pendingUser = JSON.parse(sessionStorage.getItem("pendingUser"))
  let users = JSON.parse(localStorage.getItem("users") || "[]")

  users = users.map((u) => {
    if (u.id === pendingUser.id) {
      u.verified = true
    }
    return u
  })

  localStorage.setItem("users", JSON.stringify(users))
  currentUser = users.find((u) => u.id === pendingUser.id)
  localStorage.setItem("currentUser", JSON.stringify(currentUser))

  closeAuthModal()
  updateNavbar()
  loadPage("home")
}

function sendOTP(email) {
  const code = Math.floor(100000 + Math.random() * 900000).toString()
  sessionStorage.setItem("otpCode", code)
  console.log(`[Email] OTP code to ${email}: ${code}`)
  alert(`Emailingizga kod yuborildi. Masalan: ${code}`)
}

function handleLogout() {
  currentUser = null
  localStorage.removeItem("currentUser")
  cheatingWarnings = 0
  testAnswers = {}
  clearInterval(testTimer)
  updateNavbar()
  loadPage("home")
}

function handleChangePassword(e) {
  e.preventDefault()
  const currentPassword = document.getElementById("currentPassword").value
  const newPassword = document.getElementById("newPassword").value
  const confirmPassword = document.getElementById("confirmNewPassword").value

  if (!verifyPassword(currentPassword, currentUser.password)) {
    alert("Hozirgi parol noto'g'ri")
    return
  }

  if (newPassword !== confirmPassword) {
    alert("Yangi parollar mos emas")
    return
  }

  let users = JSON.parse(localStorage.getItem("users") || "[]")
  users = users.map((u) => {
    if (u.id === currentUser.id) {
      u.password = hashPassword(newPassword)
    }
    return u
  })

  localStorage.setItem("users", JSON.stringify(users))
  currentUser.password = hashPassword(newPassword)
  localStorage.setItem("currentUser", JSON.stringify(currentUser))

  closeChangePasswordModal()
  alert("Parol muvaffaqiyatli o'zgartirildi")
}

// ========== NAVIGATION ==========
function loadPage(pageName) {
  // Hide all pages
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"))

  // Show selected page
  const page = document.getElementById(pageName)
  if (page) {
    page.classList.add("active")
  }

  // Update active nav link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("data-page") === pageName) {
      link.classList.add("active")
    }
  })

  // Load page content
  switch (pageName) {
    case "tests":
      loadTests()
      break
    case "subjects":
      loadSubjects()
      break
    case "results":
      loadResults()
      break
    case "leaderboard":
      loadLeaderboard()
      break
    case "profile":
      loadProfile()
      break
    case "adminPanel":
      loadAdminPanel()
      break
  }
}

// ========== TESTS PAGE ==========
function loadTests() {
  const container = document.getElementById("testsContainer")
  container.innerHTML = ""

  const subjects = [...new Set(allQuestions.map((q) => q.subject))]
  const tests = subjects.map((subject, index) => {
    const questions = allQuestions.filter((q) => q.subject === subject)
    return {
      id: index + 1,
      name: `${subject} - Test`,
      subject,
      questionCount: questions.length,
    }
  })

  tests.forEach((test) => {
    const card = document.createElement("div")
    card.className = "test-card"
    card.innerHTML = `
            <h3>${test.name}</h3>
            <p>Savollar: ${test.questionCount}</p>
            <p>Vaqt: 60 daqiqa</p>
            <button class="btn-primary" onclick="startTest(${test.id}, '${test.subject}')">Boshlash</button>
        `
    container.appendChild(card)
  })
}

function startTest(testId, subject) {
  if (!currentUser) {
    openAuthModal()
    return
  }

  const questions = allQuestions.filter((q) => q.subject === subject)
  if (questions.length === 0) {
    alert("Bu fan uchun savollar yo'q")
    return
  }

  // Shuffle questions
  currentTest = {
    id: testId,
    subject,
    questions: shuffleArray([...questions]),
    currentIndex: 0,
    startTime: Date.now(),
    duration: 60 * 60 * 1000, // 60 minutes
  }

  testAnswers = {}
  cheatingWarnings = 0
  loadPage("testPage")
  loadQuestion()
  startTestTimer()
}

function loadQuestion() {
  if (!currentTest) return

  const question = currentTest.questions[currentTest.currentIndex]
  const section = document.getElementById("questionSection")

  section.innerHTML = `
        <h3>Savol ${currentTest.currentIndex + 1}/${currentTest.questions.length}</h3>
        <p>${question.text}</p>
        ${question.image ? `<img src="${question.image}" class="question-image" alt="Savol">` : ""}
        <div class="options" id="optionsContainer"></div>
    `

  const optionsContainer = document.getElementById("optionsContainer")
  question.options.forEach((option, index) => {
    const optionElement = document.createElement("label")
    optionElement.className = "option"
    optionElement.innerHTML = `
            <input type="radio" name="answer" value="${index + 1}" 
                ${testAnswers[currentTest.currentIndex] == index + 1 ? "checked" : ""}>
            <span class="option-text">${option}</span>
        `
    optionElement.addEventListener("change", () => {
      testAnswers[currentTest.currentIndex] = index + 1
    })
    optionsContainer.appendChild(optionElement)
  })

  // Update button visibility
  document.getElementById("prevBtn").style.display = currentTest.currentIndex > 0 ? "block" : "none"
  document.getElementById("nextBtn").style.display =
    currentTest.currentIndex < currentTest.questions.length - 1 ? "block" : "none"
  document.getElementById("submitBtn").style.display =
    currentTest.currentIndex === currentTest.questions.length - 1 ? "block" : "none"

  // Update progress
  document.getElementById("progressDisplay").textContent =
    `Savol: ${currentTest.currentIndex + 1}/${currentTest.questions.length}`
  document.getElementById("testTitle").textContent = `${currentTest.subject} - Test`
}

function nextQuestion() {
  if (currentTest.currentIndex < currentTest.questions.length - 1) {
    currentTest.currentIndex++
    loadQuestion()
  }
}

function prevQuestion() {
  if (currentTest.currentIndex > 0) {
    currentTest.currentIndex--
    loadQuestion()
  }
}

function submitTest() {
  if (!currentUser) return

  const result = calculateTestResult()
  saveTestResult(result)

  // Show result details
  showResultDetails(result)
}

function calculateTestResult() {
  let correct = 0
  const details = []

  currentTest.questions.forEach((question, index) => {
    const userAnswer = testAnswers[index]
    const isCorrect = userAnswer == question.correct

    if (isCorrect) correct++

    details.push({
      question: question.text,
      userAnswer: question.options[userAnswer - 1] || "Javob berilmadi",
      correctAnswer: question.options[question.correct - 1],
      isCorrect,
      explanation: question.explanation,
    })
  })

  const total = currentTest.questions.length
  const percentage = Math.round((correct / total) * 100)

  return {
    id: generateId(),
    userId: currentUser.id,
    subject: currentTest.subject,
    score: correct,
    total,
    percentage,
    details,
    completedAt: new Date().toISOString(),
  }
}

function saveTestResult(result) {
  const results = JSON.parse(localStorage.getItem("testResults") || "[]")
  results.push(result)
  localStorage.setItem("testResults", JSON.stringify(results))
}

function showResultDetails(result) {
  const content = document.getElementById("resultDetailsContent")
  let html = `
        <h2>Test Natijalari</h2>
        <div class="result-stats">
            <div class="stat">
                <span class="stat-value">${result.percentage}%</span>
                <span class="stat-label">Foiz</span>
            </div>
            <div class="stat">
                <span class="stat-value">${result.score}/${result.total}</span>
                <span class="stat-label">Ball</span>
            </div>
        </div>
        <h3 style="margin-top: 2rem; color: var(--secondary-blue);">Batafsil Tahlil</h3>
    `

  result.details.forEach((detail, index) => {
    html += `
            <div style="margin: 1.5rem 0; padding: 1rem; background: rgba(148, 163, 184, 0.1); border-radius: 8px;">
                <p><strong>Savol ${index + 1}:</strong> ${detail.question}</p>
                <p><span style="color: ${detail.isCorrect ? "var(--success)" : "var(--danger)"};">
                    ${detail.isCorrect ? "✓ To'g'ri" : "✗ Noto'g'ri"}
                </span></p>
                <p>Sizning javobingiz: <em>${detail.userAnswer}</em></p>
                <p>To\'g\'ri javob: <em>${detail.correctAnswer}</em></p>
                ${detail.explanation ? `<p><strong>Izoh:</strong> ${detail.explanation}</p>` : ""}
            </div>
        `
  })

  html += `<button class="btn-primary" onclick="returnHome()">Bosh Sahifaga</button>`
  content.innerHTML = html
  document.getElementById("resultDetailsModal").style.display = "flex"
}

function startTestTimer() {
  testStartTime = Date.now()
  testTimer = setInterval(() => {
    const elapsed = Date.now() - testStartTime
    const remaining = currentTest.duration - elapsed

    if (remaining <= 0) {
      clearInterval(testTimer)
      submitTest()
      return
    }

    const minutes = Math.floor(remaining / 60000)
    const seconds = Math.floor((remaining % 60000) / 1000)
    document.getElementById("timerDisplay").textContent =
      `Vaqt: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
  }, 1000)
}

// ========== ADMIN PANEL ==========
document.getElementById("adminBtn") &&
  document.getElementById("adminBtn").addEventListener("click", () => {
    if (currentUser && currentUser.isAdmin) {
      loadPage("adminPanel")
    }
  })

function handleAddQuestion(e) {
  e.preventDefault()

  if (!currentUser || !currentUser.isAdmin) {
    alert("Faqat adminlar savol qo'shishi mumkin")
    return
  }

  const subject = document.getElementById("qSubject").value
  const text = document.getElementById("qText").value
  const option1 = document.getElementById("qOption1").value
  const option2 = document.getElementById("qOption2").value
  const option3 = document.getElementById("qOption3").value
  const option4 = document.getElementById("qOption4").value
  const correct = Number.parseInt(document.getElementById("qCorrect").value)
  const explanation = document.getElementById("qExplanation").value
  const imageFile = document.getElementById("qImage").files[0]

  let image = null
  if (imageFile) {
    const reader = new FileReader()
    reader.onload = (event) => {
      image = event.target.result
      addQuestionToStorage({
        subject,
        text,
        option1,
        option2,
        option3,
        option4,
        correct,
        explanation,
        image,
      })
    }
    reader.readAsDataURL(imageFile)
  } else {
    addQuestionToStorage({
      subject,
      text,
      option1,
      option2,
      option3,
      option4,
      correct,
      explanation,
      image: null,
    })
  }
}

function addQuestionToStorage(data) {
  const newQuestion = {
    id: generateId(),
    subject: data.subject,
    text: data.text,
    options: [data.option1, data.option2, data.option3, data.option4],
    correct: data.correct,
    image: data.image,
    explanation: data.explanation,
  }

  allQuestions.push(newQuestion)
  localStorage.setItem("questions", JSON.stringify(allQuestions))

  document.getElementById("addQuestionForm").reset()
  alert("Savol muvaffaqiyatli qo'shildi")
  loadAdminPanel()
}

function deleteQuestion(questionId) {
  if (!confirm("Savolni o'chirmoqchimisiz?")) return

  allQuestions = allQuestions.filter((q) => q.id !== questionId)
  localStorage.setItem("questions", JSON.stringify(allQuestions))
  loadAdminPanel()
}

function editQuestion(questionId) {
  alert("Edit funksiyasi tez orada qo'shiladi")
}

function loadAdminPanel() {
  if (!currentUser || !currentUser.isAdmin) {
    alert("Admin huquqi yo'q")
    loadPage("home")
    return
  }

  loadManagedQuestions()
  loadManagedUsers()
  loadManagedAdmins()
  loadResultsTable()
}

function loadManagedQuestions() {
  const container = document.getElementById("questionsList")
  container.innerHTML = ""

  allQuestions.forEach((question) => {
    const item = document.createElement("div")
    item.className = "question-item"
    item.innerHTML = `
            <div class="item-info">
                <h4>${question.subject}</h4>
                <p>${question.text.substring(0, 50)}...</p>
            </div>
            <div class="item-actions">
                <button class="item-btn item-edit" onclick="editQuestion('${question.id}')">Tahrirlash</button>
                <button class="item-btn item-delete" onclick="deleteQuestion('${question.id}')">O'chirish</button>
            </div>
        `
    container.appendChild(item)
  })
}

function loadManagedUsers() {
  const container = document.getElementById("usersList")
  container.innerHTML = ""

  allUsers = JSON.parse(localStorage.getItem("users") || "[]").filter((u) => !u.isPrimaryAdmin)

  allUsers.forEach((user) => {
    const item = document.createElement("div")
    item.className = "user-item"
    item.innerHTML = `
            <div class="item-info">
                <h4>${user.name}</h4>
                <p>${user.email}</p>
                <p>${user.isAdmin ? "Admin" : "O'quvchi"}</p>
            </div>
            <div class="item-actions">
                ${!user.isAdmin ? `<button class="item-btn item-promote" onclick="promoteToAdmin('${user.id}')">Admin Qil</button>` : ""}
                ${user.isAdmin && !user.isPrimaryAdmin ? `<button class="item-btn item-delete" onclick="removeAdmin('${user.id}')">Adminlikni Olib Tashla</button>` : ""}
                <button class="item-btn item-delete" onclick="blockUser('${user.id}')">Bloklash</button>
            </div>
        `
    container.appendChild(item)
  })
}

function loadManagedAdmins() {
  const container = document.getElementById("adminsList")
  container.innerHTML = ""

  const admins = JSON.parse(localStorage.getItem("users") || "[]").filter((u) => u.isAdmin)

  admins.forEach((admin) => {
    const item = document.createElement("div")
    item.className = "admin-item"
    item.innerHTML = `
            <div class="item-info">
                <h4>${admin.name}</h4>
                <p>${admin.email}</p>
                <p>${admin.isPrimaryAdmin ? "Asosiy Admin" : "Admin"}</p>
            </div>
            <div class="item-actions">
                ${!admin.isPrimaryAdmin ? `<button class="item-btn item-delete" onclick="removeAdmin('${admin.id}')">Adminlikni Olib Tashla</button>` : ""}
            </div>
        `
    container.appendChild(item)
  })
}

function promoteToAdmin(userId) {
  if (!confirm("Bu foydalanuvchini admin qilmoqchimisiz?")) return

  let users = JSON.parse(localStorage.getItem("users") || "[]")
  users = users.map((u) => {
    if (u.id === userId) {
      u.isAdmin = true
    }
    return u
  })

  localStorage.setItem("users", JSON.stringify(users))
  loadManagedUsers()
  loadManagedAdmins()
}

function removeAdmin(userId) {
  if (!confirm("Bu foydalanuvchining admin huquqini olib tashlash kerakmi?")) return

  let users = JSON.parse(localStorage.getItem("users") || "[]")
  users = users.map((u) => {
    if (u.id === userId) {
      u.isAdmin = false
    }
    return u
  })

  localStorage.setItem("users", JSON.stringify(users))
  loadManagedUsers()
  loadManagedAdmins()
}

function blockUser(userId) {
  if (!confirm("Bu foydalanuvchini bloklash kerakmi?")) return

  let users = JSON.parse(localStorage.getItem("users") || "[]")
  users = users.map((u) => {
    if (u.id === userId) {
      u.blocked = true
    }
    return u
  })

  localStorage.setItem("users", JSON.stringify(users))
  loadManagedUsers()
}

function filterQuestions() {
  const search = document.getElementById("searchQuestions").value.toLowerCase()
  document.querySelectorAll(".question-item").forEach((item) => {
    const text = item.textContent.toLowerCase()
    item.style.display = text.includes(search) ? "flex" : "none"
  })
}

function filterUsers() {
  const search = document.getElementById("searchUsers").value.toLowerCase()
  document.querySelectorAll(".user-item").forEach((item) => {
    const text = item.textContent.toLowerCase()
    item.style.display = text.includes(search) ? "flex" : "none"
  })
}

function loadResultsTable() {
  const container = document.getElementById("resultsTableContainer")
  const results = JSON.parse(localStorage.getItem("testResults") || "[]")
  const users = JSON.parse(localStorage.getItem("users") || "[]")

  let html = `
        <table class="results-table">
            <thead>
                <tr>
                    <th>Foydalanuvchi</th>
                    <th>Fan</th>
                    <th>Ball</th>
                    <th>Foiz</th>
                    <th>Vaqt</th>
                </tr>
            </thead>
            <tbody>
    `

  results.forEach((result) => {
    const user = users.find((u) => u.id === result.userId)
    html += `
            <tr>
                <td>${user ? user.name : "Noma'lum"}</td>
                <td>${result.subject}</td>
                <td>${result.score}/${result.total}</td>
                <td>${result.percentage}%</td>
                <td>${new Date(result.completedAt).toLocaleDateString("uz-UZ")}</td>
            </tr>
        `
  })

  html += `</tbody></table>`
  container.innerHTML = html
}

// ========== RESULTS & LEADERBOARD ==========
function loadResults() {
  const container = document.getElementById("resultsContainer")
  container.innerHTML = ""

  if (!currentUser) {
    container.innerHTML = "<p>Natijalari ko'rish uchun hisobga kiring</p>"
    return
  }

  const results = JSON.parse(localStorage.getItem("testResults") || "[]").filter((r) => r.userId === currentUser.id)

  if (results.length === 0) {
    container.innerHTML = "<p>Hali test yechmagansiz</p>"
    return
  }

  results.forEach((result) => {
    const card = document.createElement("div")
    card.className = "result-card"
    card.onclick = () => {
      const content = document.getElementById("resultDetailsContent")
      let html = `
                <h2>${result.subject} - Test Natijalari</h2>
                <div class="result-stats">
                    <div class="stat">
                        <span class="stat-value">${result.percentage}%</span>
                        <span class="stat-label">Foiz</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${result.score}/${result.total}</span>
                        <span class="stat-label">Ball</span>
                    </div>
                </div>
                <h3 style="margin-top: 2rem; color: var(--secondary-blue);">Batafsil</h3>
            `

      result.details.forEach((detail, index) => {
        html += `
                    <div style="margin: 1rem 0; padding: 1rem; background: rgba(148, 163, 184, 0.1); border-radius: 8px;">
                        <p><strong>Savol ${index + 1}:</strong> ${detail.question}</p>
                        <p><span style="color: ${detail.isCorrect ? "var(--success)" : "var(--danger)"};">
                            ${detail.isCorrect ? "✓ To'g'ri" : "✗ Noto'g'ri"}
                        </span></p>
                        <p>Sizning javobingiz: <em>${detail.userAnswer}</em></p>
                        ${!detail.isCorrect ? `<p>To\'g\'ri javob: <em>${detail.correctAnswer}</em></p>` : ""}
                        ${detail.explanation ? `<p><strong>Izoh:</strong> ${detail.explanation}</p>` : ""}
                    </div>
                `
      })

      html += `<button class="btn-primary" onclick="closeResultDetails()">Yopish</button>`
      content.innerHTML = html
      document.getElementById("resultDetailsModal").style.display = "flex"
    }

    card.innerHTML = `
            <h3>${result.subject}</h3>
            <div class="result-stats">
                <div class="stat">
                    <span class="stat-value">${result.percentage}%</span>
                    <span class="stat-label">Foiz</span>
                </div>
                <div class="stat">
                    <span class="stat-value">${result.score}/${result.total}</span>
                    <span class="stat-label">Ball</span>
                </div>
            </div>
            <p style="color: var(--text-muted); margin-top: 1rem;">
                ${new Date(result.completedAt).toLocaleDateString("uz-UZ")}
            </p>
        `
    container.appendChild(card)
  })
}

function loadLeaderboard() {
  const container = document.getElementById("leaderboardContainer")
  container.innerHTML = ""

  const results = JSON.parse(localStorage.getItem("testResults") || "[]")
  const users = JSON.parse(localStorage.getItem("users") || "[]")

  // Calculate rankings
  const rankings = {}
  results.forEach((result) => {
    if (!rankings[result.userId]) {
      rankings[result.userId] = {
        totalScore: 0,
        testCount: 0,
        averagePercentage: 0,
      }
    }
    rankings[result.userId].totalScore += result.score
    rankings[result.userId].testCount++
  })

  // Calculate averages and sort
  const leaderboard = Object.entries(rankings)
    .map(([userId, stats]) => ({
      userId,
      user: users.find((u) => u.id === userId),
      ...stats,
      averagePercentage: Math.round((stats.totalScore / (stats.testCount * 20)) * 100),
    }))
    .sort((a, b) => b.averagePercentage - a.averagePercentage)

  if (leaderboard.length === 0) {
    container.innerHTML = "<p>Reyting jadvali bo'sh</p>"
    return
  }

  leaderboard.forEach((entry, index) => {
    if (entry.user) {
      const card = document.createElement("div")
      card.className = "leaderboard-item"
      card.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                    <span style="font-size: 1.5rem; color: ${
                      index === 0 ? "#fbbf24" : index === 1 ? "#d1d5db" : index === 2 ? "#f59e0b" : "var(--text-muted)"
                    };">
                        #${index + 1} ${{ 0: "🥇", 1: "🥈", 2: "🥉" }[index] || ""}
                    </span>
                    <div>
                        <h3 style="margin: 0;">${entry.user.name}</h3>
                        <p style="margin: 0; color: var(--text-muted); font-size: 0.9rem;">${entry.user.email}</p>
                    </div>
                </div>
                <div class="leaderboard-stats">
                    <div class="stat">
                        <span class="stat-value">${entry.averagePercentage}%</span>
                        <span class="stat-label">O'rtacha</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${entry.testCount}</span>
                        <span class="stat-label">Testlar</span>
                    </div>
                </div>
            `
      container.appendChild(card)
    }
  })
}

// ========== SUBJECTS PAGE ==========
function loadSubjects() {
  const container = document.getElementById("subjectsContainer")
  container.innerHTML = ""

  const subjects = [...new Set(allQuestions.map((q) => q.subject))]

  subjects.forEach((subject) => {
    const questions = allQuestions.filter((q) => q.subject === subject)
    const card = document.createElement("div")
    card.className = "subject-card"
    card.innerHTML = `
            <h3>${subject}</h3>
            <p>Savollar: ${questions.length}</p>
            <button class="btn-primary" onclick="startTest(${subjects.indexOf(subject) + 1}, '${subject}')">
                Test Boshlash
            </button>
        `
    container.appendChild(card)
  })
}

// ========== PROFILE PAGE ==========
function loadProfile() {
  const container = document.getElementById("profileInfo")

  if (!currentUser) {
    container.innerHTML = "<p>Hisobga kiring</p>"
    return
  }

  const results = JSON.parse(localStorage.getItem("testResults") || "[]").filter((r) => r.userId === currentUser.id)

  const totalTests = results.length
  const averageScore = totalTests > 0 ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / totalTests) : 0

  container.innerHTML = `
        <div class="profile-row">
            <span>Ism:</span>
            <span>${currentUser.name}</span>
        </div>
        <div class="profile-row">
            <span>Email:</span>
            <span>${currentUser.email}</span>
        </div>
        <div class="profile-row">
            <span>Ro'l:</span>
            <span>${currentUser.isAdmin ? "Admin" : "O'quvchi"}</span>
        </div>
        <div class="profile-row">
            <span>Yakunlangan Testlar:</span>
            <span>${totalTests}</span>
        </div>
        <div class="profile-row">
            <span>O'rtacha Foiz:</span>
            <span>${averageScore}%</span>
        </div>
        <div class="profile-row">
            <span>Hisobni Yangilagan:</span>
            <span>${new Date(currentUser.createdAt).toLocaleDateString("uz-UZ")}</span>
        </div>
    `
}

// ========== ANTI-CHEATING SYSTEM ==========
function setupAntiCheating() {
  // Disable right-click
  document.addEventListener("contextmenu", (e) => {
    if (document.getElementById("testPage").classList.contains("active")) {
      e.preventDefault()
    }
  })

  // Disable copy-paste
  document.addEventListener("copy", (e) => {
    if (document.getElementById("testPage").classList.contains("active")) {
      e.preventDefault()
    }
  })

  document.addEventListener("paste", (e) => {
    if (document.getElementById("testPage").classList.contains("active")) {
      e.preventDefault()
    }
  })

  // Disable DevTools
  document.addEventListener("keydown", (e) => {
    if (document.getElementById("testPage").classList.contains("active")) {
      if ((e.ctrlKey || e.metaKey) && (e.shiftKey || e.keyCode === 123)) {
        e.preventDefault()
      }
    }
  })

  // Monitor page visibility
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden || !document.getElementById("testPage").classList.contains("active")) return

    cheatingWarnings++
    if (cheatingWarnings >= 2) {
      disqualifyUser("Sahifani 2 marta tark ettingiz")
      return
    }

    document.getElementById("warningCount").textContent = `Xatoliklar: ${cheatingWarnings}/2`
    document.getElementById("cheatingWarning").style.display = "flex"
  })

  // Monitor focus
  window.addEventListener("blur", () => {
    if (document.getElementById("testPage").classList.contains("active")) {
      cheatingWarnings++
      if (cheatingWarnings >= 2) {
        disqualifyUser("Sahifani 2 marta tark ettingiz")
        return
      }
    }
  })
}

function disqualifyUser(reason) {
  clearInterval(testTimer)
  document.getElementById("disqualifyReason").textContent = reason
  document.getElementById("disqualifyModal").style.display = "flex"
  currentTest = null
}

function closeCheatingWarning() {
  document.getElementById("cheatingWarning").style.display = "none"
}

// ========== MODAL FUNCTIONS ==========
function openAuthModal() {
  document.getElementById("authModal").style.display = "flex"
  switchAuthForm("login")
}

function closeAuthModal() {
  document.getElementById("authModal").style.display = "none"
  document.getElementById("loginFormElement").reset()
  document.getElementById("registerFormElement").reset()
}

function switchAuthForm(form) {
  document.querySelectorAll(".auth-form").forEach((f) => f.classList.remove("active"))
  document.getElementById(form + "Form").classList.add("active")
}

function openChangePasswordModal() {
  document.getElementById("changePasswordModal").style.display = "flex"
}

function closeChangePasswordModal() {
  document.getElementById("changePasswordModal").style.display = "none"
  document.getElementById("changePasswordForm").reset()
}

function closeResultDetails() {
  document.getElementById("resultDetailsModal").style.display = "none"
}

function returnHome() {
  closeResultDetails()
  document.getElementById("disqualifyModal").style.display = "none"
  document.getElementById("cheatingWarning").style.display = "none"
  loadPage("home")
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-content").forEach((t) => t.classList.remove("active"))
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"))

  document.getElementById(tabName).classList.add("active")
  event.target.classList.add("active")
}

// ========== UTILITY FUNCTIONS ==========
function updateNavbar() {
  const loginBtn = document.getElementById("loginBtn")
  const logoutBtn = document.getElementById("logoutBtn")
  const adminBtn = document.getElementById("adminBtn")

  if (currentUser) {
    loginBtn.style.display = "none"
    logoutBtn.style.display = "block"
    if (currentUser.isAdmin) {
      adminBtn.style.display = "block"
    } else {
      adminBtn.style.display = "none"
    }
  } else {
    loginBtn.style.display = "block"
    logoutBtn.style.display = "none"
    adminBtn.style.display = "none"
  }
}

function generateId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

function hashPassword(password) {
  // Simple hash (in production use bcrypt)
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash
  }
  return "hash_" + Math.abs(hash)
}

function verifyPassword(password, hash) {
  return hashPassword(password) === hash
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

function loadFromLocalStorage() {
  const stored = localStorage.getItem("currentUser")
  if (stored) {
    try {
      currentUser = JSON.parse(stored)
    } catch (e) {
      currentUser = null
    }
  }

  allQuestions = JSON.parse(localStorage.getItem("questions") || "[]")
}

// Close modals when clicking outside
window.addEventListener("click", (e) => {
  const authModal = document.getElementById("authModal")
  const changePasswordModal = document.getElementById("changePasswordModal")
  const resultDetailsModal = document.getElementById("resultDetailsModal")

  if (e.target === authModal) closeAuthModal()
  if (e.target === changePasswordModal) closeChangePasswordModal()
  if (e.target === resultDetailsModal) closeResultDetails()
})

// Navigation button handlers
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("nextBtn") && document.getElementById("nextBtn").addEventListener("click", nextQuestion)
  document.getElementById("prevBtn") && document.getElementById("prevBtn").addEventListener("click", prevQuestion)
  document.getElementById("submitBtn") && document.getElementById("submitBtn").addEventListener("click", submitTest)
})
