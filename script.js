
const questions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["CSS", "HTML", "JavaScript", "Java"],
        answer: 1
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "Java", "CSS", "Python"],
        answer: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["let", "int", "string", "define"],
        answer: 0
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheet",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2
    },
    {
        question: "Which method selects an element by its ID?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryAll()",
            "getElement()"
        ],
        answer: 0
    },
    {
        question: "Which database language is used to retrieve data?",
        options: ["HTML", "SQL", "CSS", "XML"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: ["##", "//", "<!-- -->", "**"],
        answer: 1
    },
    {
        question: "Which keyword creates a class in Java?",
        options: ["function", "method", "class", "object"],
        answer: 2
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Data Object Model",
            "Document Object Model",
            "Digital Output Method",
            "Document Oriented Method"
        ],
        answer: 1
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<href>", "<a>", "<url>"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("welcomeScreen").style.display = "none";
    document.getElementById("resultScreen").style.display = "none";
    document.getElementById("quizScreen").style.display = "block";

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);

    answered = false;
    timeLeft = 15;

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("time").textContent = timeLeft;

    document.getElementById("progress").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("answered").textContent =
        "Choose your answer";

    document.getElementById("nextBtn").disabled = true;

    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

        button.onclick = () => selectAnswer(index);

        optionsContainer.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;

        document.getElementById("time").textContent = timeLeft;

        if (timeLeft <= 5) {
            document.querySelector(".timer").style.color = "#ff687e";
        } else {
            document.querySelector(".timer").style.color = "#d1a9ff";
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }

    }, 1000);
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const correctAnswer = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((button, index) => {
        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== correctAnswer) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctAnswer) {
        score++;
        document.getElementById("answered").textContent =
            "✓ Excellent! Correct answer";
    } else {
        document.getElementById("answered").textContent =
            "✕ Wrong answer! Check the correct option";
    }

    document.getElementById("nextBtn").disabled = false;
}

function timeUp() {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((button, index) => {
        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }
    });

    document.getElementById("answered").textContent =
        "⏰ Time's up!";

    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    document.getElementById("quizScreen").style.display = "none";
    document.getElementById("resultScreen").style.display = "block";

    document.getElementById("finalScore").textContent =
        `${score}/${questions.length}`;

    let message;
    let description;

    if (score >= 8) {
        message = "Excellent Work! 🌟";
        description = "Amazing! You have strong technical knowledge.";
    } else if (score >= 5) {
        message = "Good Job! 👏";
        description = "Good effort! Keep practicing to improve.";
    } else {
        message = "Keep Learning! 💪";
        description = "Practice more and try the quiz again.";
    }

    document.getElementById("resultMessage").textContent = message;
    document.getElementById("resultDescription").textContent = description;
}

function restartQuiz() {
    startQuiz();
}
