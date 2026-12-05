
const questionsDiv = document.getElementById("questions");
const submitBtn = document.getElementById("submit");
const scoreDiv = document.getElementById("score");

const questions = [
  {
    question: "What is the capital of India?",
    options: ["Chennai", "Mumbai", "New Delhi", "Kolkata"],
    answer: "New Delhi"
  },
  {
    question: "Which language is used for web development?",
    options: ["HTML", "Python", "Java", "All of the above"],
    answer: "All of the above"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["<!-- -->", "//", "##", "**"],
    answer: "//"
  }
];


let userAnswers = JSON.parse(
  sessionStorage.getItem("userAnswers")
) || {};


questions.forEach((q, index) => {
  const questionElement = document.createElement("div");

  questionElement.innerHTML = `
    <h3>${index + 1}. ${q.question}</h3>
    ${q.options.map(option => `
      <label>
        <input
          type="radio"
          name="question${index}"
          value="${option}"
          ${userAnswers[index] === option ? "checked" : ""}
        />
        ${option}
      </label>
      <br>
    `).join("")}
  `;

  questionsDiv.appendChild(questionElement);
});

questionsDiv.addEventListener("change", (event) => {
  if (event.target.type === "radio") {
    const questionIndex = event.target.name.replace("question", "");

    userAnswers[questionIndex] = event.target.value;

    sessionStorage.setItem(
      "userAnswers",
      JSON.stringify(userAnswers)
    );
  }
});


submitBtn.addEventListener("click", () => {
  let score = 0;

  questions.forEach((q, index) => {
    if (userAnswers[index] === q.answer) {
      score++;
    }
  });

 
  scoreDiv.textContent = `Your Score: ${score} / ${questions.length}`;

  
  localStorage.setItem("score", score);
});
