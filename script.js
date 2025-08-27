// الأسئلة
const questions = [
    { q: "What is JS?", a: ["JavaScript", "Java", "Python", "HTML"], correct: 0 },
    { q: "What is HTML?", a: ["CSS", "HyperText Markup Language", "JS", "Python"], correct: 1 },
    { q: "What is CSS?", a: ["Style", "Logic", "Database", "Framework"], correct: 0 },
    { q: "What is React?", a: ["Library", "Database", "Language", "Server"], correct: 0 }
];

let shuffledQuestions = [...questions];
let currentIndex = 0;
let answersSelected = [];
let timeLeft = 300;
let timer;
let questionTimes = [];

// العناصر
const startPage = document.getElementById("startPage");
const questionPage = document.getElementById("questionPage");
const resultPage = document.getElementById("resultPage");
const startBtn = document.getElementById("startBtn");
const questionEl = document.getElementById("question");
const answersEl = document.querySelector(".answers");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const starsEl = document.getElementById("stars");

// عنصر جديد لعرض تقدم المستخدم
const progressEl = document.createElement("div");
progressEl.style.marginBottom = "10px";
questionPage.insertBefore(progressEl, questionEl);

// Shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// عرض السؤال مع تقدم المستخدم وتغيير لون الإجابة المختارة
function showQuestion() {
    const q = shuffledQuestions[currentIndex];
    questionEl.textContent = q.q;
    answersEl.innerHTML = "";

    // عرض تقدم المستخدم
    progressEl.textContent = `Question ${currentIndex + 1} / ${shuffledQuestions.length}`;

    q.a.forEach((ans, idx) => {
        const btn = document.createElement("button");
        btn.textContent = ans;
        btn.style.backgroundColor = (answersSelected[currentIndex] === idx) ? "" : "";
        btn.onclick = () => selectAnswer(idx);
        answersEl.appendChild(btn);
    });

    if (questionTimes[currentIndex] !== undefined) {
        timeLeft = questionTimes[currentIndex];
    }
}

function selectAnswer(selected) {
    answersSelected[currentIndex] = selected;

    const q = shuffledQuestions[currentIndex];
    Array.from(answersEl.children).forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correct) {
            btn.style.backgroundColor = "#90ee90"; 
        } else if (idx === selected) {
            btn.style.backgroundColor = "#ff7f7f"; 
        } else {
            btn.style.backgroundColor = ""; 
        }
    });
}


// أزرار Next / Previous
nextBtn.onclick = () => {
    if (answersSelected[currentIndex] === undefined) {
        alert("Please select an answer before moving to next question!");
        return;
    }
    questionTimes[currentIndex] = timeLeft;
    if (currentIndex < shuffledQuestions.length - 1) {
        currentIndex++;
        showQuestion();
    } else {
        endExam();
    }
}

prevBtn.onclick = () => {
    questionTimes[currentIndex] = timeLeft;
    if (currentIndex > 0) {
        currentIndex--;
        showQuestion();
    }
}

// العد التنازلي
function startTimer() {
    timer = setInterval(() => {
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        timerEl.textContent = `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
        timeLeft--;
        if (timeLeft < 0) {
            clearInterval(timer);
            endExam();
        }
    }, 1000);
}

// إنهاء الامتحان
function endExam() {
    clearInterval(timer);
    questionPage.style.display = "none";
    resultPage.style.display = "block";

    let score = 0;
    answersSelected.forEach((ans, idx) => {
        if (ans === shuffledQuestions[idx].correct) score++;
    });

    scoreEl.textContent = `Your score: ${score} / ${shuffledQuestions.length}`;

    let stars = Math.round((score / shuffledQuestions.length) * 5);
    starsEl.innerHTML = "";
    for (let i=1; i<=5; i++) {
        let star = document.createElement("span");
        star.className = "star" + (i<=stars?" filled":"");
        star.innerHTML = "&#9733;";
        starsEl.appendChild(star);
    }
}

// بدء الامتحان
startBtn.onclick = () => {
    shuffleArray(shuffledQuestions);
    currentIndex = 0;
    answersSelected = [];
    questionTimes = [];
    timeLeft = 300;
    startPage.style.display = "none";
    questionPage.style.display = "block";
    showQuestion();
    startTimer();
}
