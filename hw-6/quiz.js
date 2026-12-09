const quiz = [{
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

  quiz.forEach((item, index) => {

    const questionText =
      `Вопрос ${index + 1}: ${item.question}\n\n` +
      item.options.join("\n");

    let isAnswerValid = false;
    let userAnswer = null;

    while (!isAnswerValid) {
      userAnswer = prompt(questionText);

      if (userAnswer === null) {
        alert("Игра прервана.");
        return;
      }

      const answerNumber = Number(userAnswer);

      if (!isNaN(answerNumber) && answerNumber >= 1 && answerNumber <= item.options.length) {
        isAnswerValid = true;

        if (answerNumber === item.correctAnswer) {
          correctCount++;
        }
      } else {

        alert("Некорректный ввод. Пожалуйста, введите номер варианта (1, 2 или 3).");
      }
    }
  });

  alert(`Вы ответили правильно на ${correctCount} из ${quiz.length} вопросов.`);
}

const desktopBtn = document.getElementById("quiz-start");
const mobileBtn = document.getElementById("quiz-start-mobile");

if (desktopBtn) {
  desktopBtn.addEventListener("click", startQuiz);
}
if (mobileBtn) {
  mobileBtn.addEventListener("click", startQuiz);
}