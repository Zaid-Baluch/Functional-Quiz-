const questions = [
  {
    question: "what is your name ?",
    options: ["Zaid", "Sameer", "Sohaib", "Arham"],
    answer: 0,
  },
  {
    question: "What is the currency of Pakistan ?",
    options: ["Rupee", "Dollar", "Taka", "Dinar"],
    answer: 0,
  },
  {
    question: "Which sea lies to the south of pakistan ?",
    options: ["Red Sea", "Arabian Sea", "Caspian Sea", "Black Sea"],
    answer: 1,
  },
  {
    question: "What is the national sport of pakistan ?",
    options: ["Cricket", "Hockey", "Football", "Kabaddi"],
    answer: 1,
  },
  {
    question: "Who is the founder of pakistan ?",
    options: ["Quaid-e-Azam", "Liaquat Ali Khan", "Sameer Baloch", "Zaid"],
    answer: 0,
  },
  {
    question: "What is the capital of Pakistan?",
    options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
    answer: 2,
  },
  {
    question: "When did Pakistan come into being?",
    options: ["1940", "1945", "1947", "1950"],
    answer: 2,
  },
  {
    question: "Which city is called the City of Lights?",
    options: ["Lahore", "Islamabad", "Karachi", "Multan"],
    answer: 2,
  },
  {
    question: "What is the national language of Pakistan?",
    options: ["Punjabi", "Sindhi", "Urdu", "Pashto"],
    answer: 2,
  },
  {
    question: "Which is the largest province of Pakistan by area?",
    options: ["Punjab", "Sindh", "Balochistan", "Khyber Pakhtunkhwa"],
    answer: 2,
  },
];
var currentQuestion = 0;
var questionText = document.getElementById("question");
var optionsBox = document.getElementById("options");
var nextBtn = document.getElementById("next-btn");
var start = document.getElementById("start");
var restartBtn = document.getElementById("restart-btn");
var resultBox = document.getElementById("result");
var totalQuestion = questions.length;
nextBtn.style.display = "none";
var score = 0;
restartBtn.style.display = "none";

// console.log(totalQuestion);
function showQuestion() {
  questionText.textContent = questions[currentQuestion].question;
  optionsBox.innerHTML = "";

  // Simple for loop
  for (let i = 0; i < questions[currentQuestion].options.length; i++) {
    let optionBtn = document.createElement("button");
    optionBtn.textContent = questions[currentQuestion].options[i];
    start.style.display = "none";
    nextBtn.style.display = "none";

    // Directly check answer using i

    optionBtn.onclick = function () {
      checkAnswer(i);
    };

    optionsBox.appendChild(optionBtn);
  }
}
function checkAnswer(selectedIndex) {
  // reset all option buttons to default
  var buttons = optionsBox.getElementsByTagName("button");
  for (let j = 0; j < buttons.length; j++) {
    buttons[j].style.backgroundColor = ""; // reset
  }

  // highlight the clicked button green
  buttons[selectedIndex].style.backgroundColor = "lightgreen";

  // check answer
  if (selectedIndex === questions[currentQuestion].answer) {
    score++;
  }

  nextBtn.style.display = "block";
}

nextBtn.onclick = function () {
  currentQuestion++;
  if (currentQuestion < totalQuestion) {
    showQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
};
function showResult() {
  document.getElementById("quiz").style.display = "none";
  resultBox.style.display = "block";
  restartBtn.style.display = "block";

  var percent = (score / questions.length) * 100;
  resultBox.textContent =
    "You scored " +
    score +
    " out of " +
    questions.length +
    " (" +
    percent.toFixed(2) +
    "%)";
}
restartBtn.onclick = function () {
  currentQuestion = 0;
  score = 0;
  document.getElementById("quiz").style.display = "block";
  resultBox.style.display = "none";
  restartBtn.style.display = "none";
  nextBtn.style.display = "none";
  showQuestion();
};
