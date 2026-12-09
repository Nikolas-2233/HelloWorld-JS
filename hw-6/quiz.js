const quiz = [
  {
    question: "Какой цвет небо?",
    options: ["1. Красный", "2. Синий", "3. Зеленый"],
    correctAnswer: 2
  },
  {
    question: "Сколько дней в неделе?",
    options: ["1. Шесть", "2. Семь", "3. Восемь"],
    correctAnswer: 2
  },
  {
    question: "Сколько у человека пальцев на одной руке?",
    options: ["1. Четыре", "2. Пять", "3. Шесть"],
    correctAnswer: 2
  }
];

function startQuiz() {
  let correctCount = 0;

  for (const [index, item] of quiz.entries()) {
    const questionText =
      `Вопрос ${index + 1}: ${item.question}\n\n` +
      item.options.join("\n");

    const userAnswer = prompt(questionText);

    if (userAnswer === null) {
      alert("Игра прервана.");
      return;
    }

    if (Number(userAnswer) === item.correctAnswer) {
      correctCount++;
    }
  }

  alert(`Вы ответили правильно на ${correctCount} из ${quiz.length} вопросов.`);
}

const desktopBtn = document.getElementById("quiz-start");
const mobileBtn = document.getElementById("quiz-start-mobile");

if (desktopBtn) desktopBtn.addEventListener("click", startQuiz);
if (mobileBtn) mobileBtn.addEventListener("click", startQuiz);