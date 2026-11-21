// The full question bank lives here; answers are zero-based option indexes.
const questions = [
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    options: ["var", "let", "define", "static"],
    answer: 1
  },
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink and Text Management Language", "Home Tool Markup Language"],
    answer: 0
  },
  {
    question: "Which data structure follows the First In, First Out (FIFO) rule?",
    options: ["Stack", "Tree", "Queue", "Graph"],
    answer: 2
  },
  {
    question: "What is the result of 3 ** 2 in JavaScript?",
    options: ["6", "9", "8", "32"],
    answer: 1
  },
  {
    question: "Which CSS property changes the text color?",
    options: ["font-style", "text-decoration", "color", "background-color"],
    answer: 2
  },
  {
    question: "Which planet is the largest in our solar system?",
    options: ["Earth", "Saturn", "Neptune", "Jupiter"],
    answer: 3
  },
  {
    question: "What is the capital city of Japan?",
    options: ["Kyoto", "Tokyo", "Osaka", "Hiroshima"],
    answer: 1
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["Five", "Six", "Seven", "Eight"],
    answer: 1
  },
  {
    question: "Which ocean is the largest on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: 3
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Gd", "Au", "Go"],
    answer: 2
  }
];

// Keep the current question and score as simple state for the quiz session.
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const progressLabel = document.querySelector("#progress");
const scoreLabel = document.querySelector("#score");
const progressFill = document.querySelector("#progress-fill");
const questionHeading = document.querySelector("#question");
const optionsContainer = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const restartButton = document.querySelector("#restart-button");

function renderQuestion() {
  const item = questions[currentQuestionIndex];
  hasAnswered = false;

  progressLabel.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  scoreLabel.textContent = `Score: ${score}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
  questionHeading.textContent = item.question;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.disabled = true;
  nextButton.textContent = currentQuestionIndex === questions.length - 1 ? "See Results" : "Next";
  optionsContainer.replaceChildren();

  item.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(optionIndex));
    optionsContainer.append(button);
  });
}

function selectAnswer(selectedIndex) {
  if (hasAnswered) return;
  hasAnswered = true;

  const item = questions[currentQuestionIndex];
  const isCorrect = selectedIndex === item.answer;
  const buttons = optionsContainer.querySelectorAll(".option");

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("wrong");
  });

  if (isCorrect) {
    score += 1;
    feedback.textContent = "Correct! Nice work.";
    feedback.classList.add("correct-text");
  } else {
    feedback.textContent = `Not quite. The correct answer is ${item.options[item.answer]}.`;
    feedback.classList.add("wrong-text");
  }

  scoreLabel.textContent = `Score: ${score}`;
  nextButton.disabled = false;
  nextButton.focus();
}

function showResults() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;
  document.querySelector("#result-score").textContent = `You scored ${score} out of ${questions.length}`;

  let message;
  if (score === questions.length) {
    message = "Perfect score! You really know your stuff.";
  } else if (score >= 7) {
    message = "Great job! You have a strong mix of coding and general knowledge.";
  } else if (score >= 4) {
    message = "Nice effort. A little more practice will take you even further.";
  } else {
    message = "Good start! Try again and see how much you can improve.";
  }
  document.querySelector("#result-message").textContent = message;
  restartButton.focus();
}

nextButton.addEventListener("click", () => {
  if (!hasAnswered) return;
  if (currentQuestionIndex === questions.length - 1) {
    showResults();
    return;
  }
  currentQuestionIndex += 1;
  renderQuestion();
  questionHeading.focus?.();
});

restartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  renderQuestion();
});

renderQuestion();
