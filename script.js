const questions = [
  {
    question: "1. Which language is used to create web pages?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: "HTML",
  },
  {
    question: "2. What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question: "3. Which language makes a website interactive?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: "JavaScript",
  },
  {
    question: "4. Which symbol is used for comments in JavaScript?",
    options: ["//", "##", "<!--", "**"],
    answer: "//",
  },
  {
    question: "5. Which HTML tag creates a hyperlink?",
    options: ["<p>", "<a>", "<h1>", "<img>"],
    answer: "<a>",
  },
  {
    question: "6. Which CSS property changes text color?",
    options: ["font-size", "background", "color", "margin"],
    answer: "color",
  },
  {
    question: "7. Which keyword declares a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: "const",
  },
  {
    question: "8. Which method selects an element by ID?",
    options: ["getElementById()", "getClass()", "queryStyle()", "getTag()"],
    answer: "getElementById()",
  },
  {
    question: "9. Which HTML tag is used to display an image?",
    options: ["<image>", "<pic>", "<img>", "<photo>"],
    answer: "<img>",
  },
  {
    question: "10. Which operator checks strict equality in JavaScript?",
    options: ["=", "==", "===", "!="],
    answer: "===",
  },
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionNumber = document.getElementById("questionNumber");
const scoreDisplay = document.getElementById("score");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");

// Display question
function showQuestion() {
  answered = false;

  const current = questions[currentQuestion];

  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  scoreDisplay.textContent = `Score: ${score}`;

  questionElement.textContent = current.question;

  optionsElement.innerHTML = "";
  feedback.textContent = "";

  nextBtn.disabled = true;

  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;

  current.options.forEach((option) => {
    const button = document.createElement("button");

    button.className = "option-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      selectAnswer(button, option);
    });

    optionsElement.appendChild(button);
  });
}

// Check answer
function selectAnswer(button, selectedOption) {
  if (answered) return;

  answered = true;

  const correctAnswer = questions[currentQuestion].answer;

  const buttons = optionsElement.querySelectorAll(".option-btn");

  buttons.forEach((btn) => {
    btn.disabled = true;

    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (selectedOption === correctAnswer) {
    score++;
    feedback.textContent = "🎉 Correct Answer!";
    feedback.style.color = "#16a34a";
  } else {
    button.classList.add("wrong");
    feedback.textContent = `❌ Wrong Answer! Correct answer: ${correctAnswer}`;
    feedback.style.color = "#dc2626";
  }

  scoreDisplay.textContent = `Score: ${score}`;

  nextBtn.disabled = false;

  if (currentQuestion === questions.length - 1) {
    nextBtn.textContent = "See Result";
  }
}

// Next question
nextBtn.addEventListener("click", () => {
  if (!answered) return;

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Show final result
function showResult() {
  quizBox.hidden = true;
  resultBox.hidden = false;

  progressBar.style.width = "100%";

  document.getElementById("finalScore").textContent =
    `Your Score: ${score} / ${questions.length}`;

  let message = "";

  if (score >= 8) {
    message = "Excellent! You are a Quiz Champion! 🏆";
  } else if (score >= 5) {
    message = "Good Job! Keep Practicing! 👏";
  } else {
    message = "Keep Learning! You Can Do Better! 💪";
  }

  document.getElementById("resultMessage").textContent = message;
}

// Restart quiz
document.getElementById("restartBtn").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;

  quizBox.hidden = false;
  resultBox.hidden = true;

  nextBtn.textContent = "Next Question →";

  showQuestion();
});

// Start quiz
showQuestion();
