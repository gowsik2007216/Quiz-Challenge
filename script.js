/* ================= VARIABLES ================= */

// Player score
let score = 0;

// Time limit for the quiz
let timeLeft = 30;

// To track which question is currently shown
let currentQuestionIndex = 0;

// Used to control the timer
let timer;

/* ================= QUESTIONS DATA ================= */
/* Array of objects to store questions and answers */

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Markup",
      "Home Tool Markup"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: 1
  },
  {
    question: "Which language adds interactivity to web pages?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["<!-- -->", "//", "**", "##"],
    answer: 1
  }
];

/* ================= DOM ELEMENTS ================= */

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".optionBtn");

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const finalScoreEl = document.getElementById("finalScore");

/* ================= EVENT LISTENERS ================= */

// Start game when Start button is clicked
startBtn.addEventListener("click", startGame);

// Restart game when Restart button is clicked
restartBtn.addEventListener("click", restartGame);

/* ================= FUNCTIONS ================= */

// This function starts the game
function startGame() {
  score = 0;
  timeLeft = 30;
  currentQuestionIndex = 0;

  // Switch screens
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  // Update UI
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;

  showQuestion();
  startTimer();
}

// Display current question and options
function showQuestion() {
  let currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;

  // Loop through options and display them
  for (let i = 0; i < optionButtons.length; i++) {
    optionButtons[i].textContent = currentQuestion.options[i];
    optionButtons[i].onclick = () => checkAnswer(i);
  }
}

// Check whether selected answer is correct
function checkAnswer(selectedIndex) {
  if (selectedIndex === questions[currentQuestionIndex].answer) {
    score += 10;
    scoreEl.textContent = score;
  }

  currentQuestionIndex++;

  // Load next question or end game
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    endGame();
  }
}

// Timer logic
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

// End the game
function endGame() {
  clearInterval(timer);
  gameScreen.classList.add("hidden");
  gameOverScreen.classList.remove("hidden");
  finalScoreEl.textContent = score;
}

// Restart and go back to start screen
function restartGame() {
  gameOverScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}