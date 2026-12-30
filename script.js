const question = document.querySelector("#question");
const questionNumber = document.querySelector(".question-number");
const answers = document.querySelectorAll(".answer");
const scoreLabel = document.querySelector("#score");
const nextButton = document.querySelector("#next");

// Use the first question and its four choices from the starter HTML.
const questions = [
  {
    text: question.textContent,
    choices: Array.from(answers, button => button.textContent),
    correct: 0
  },
  {
    text: "Which keyword declares a variable you can reassign?",
    choices: ["const", "let", "return", "if"],
    correct: 1
  },
  {
    text: "What does the JavaScript expression 2 + 3 * 4 evaluate to?",
    choices: ["20", "24", "14", "9"],
    correct: 2
  },
  {
    text: "Which selector matches the element with the ID score?",
    choices: [".score", "score", "*", "#score"],
    correct: 3
  },
  {
    text: "Which method adds a value to the end of an array?",
    choices: ["pop()", "push()", "shift()", "unshift()"],
    correct: 1
  }
];

let current = 0;
let selected = null;
let score = 0;

question.setAttribute("aria-live", "polite");
scoreLabel.setAttribute("aria-live", "polite");

function selectAnswer(index) {
  selected = index;
  answers.forEach((button, i) => {
    button.classList.toggle("selected", i === selected);
    button.setAttribute("aria-pressed", String(i === selected));
  });
  nextButton.disabled = selected === null;
}

function showQuestion() {
  const item = questions[current];
  questionNumber.textContent = `Question ${current + 1} of ${questions.length}`;
  question.textContent = item.text;
  answers.forEach((button, i) => {
    button.hidden = false;
    button.textContent = item.choices[i];
  });
  selectAnswer(null);
  scoreLabel.textContent = `Score: ${score}`;
  nextButton.textContent = current === questions.length - 1 ? "Finish" : "Next";
}

function showResult() {
  questionNumber.textContent = "Complete";
  question.textContent = "Quiz complete!";
  answers.forEach(button => {
    button.hidden = true;
  });
  scoreLabel.textContent = `Final score: ${score} / ${questions.length}`;
  nextButton.textContent = "Play again";
}

answers.forEach((button, index) => {
  button.addEventListener("click", () => selectAnswer(index));
});

nextButton.addEventListener("click", () => {
  if (current === questions.length) {
    current = 0;
    score = 0;
  } else {
    // Count only the final selection when the player submits the answer.
    if (selected === questions[current].correct) score++;
    current++;
  }

  if (current === questions.length) {
    showResult();
  } else {
    showQuestion();
    answers[0].focus();
  }
});

showQuestion();
