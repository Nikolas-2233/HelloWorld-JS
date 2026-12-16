function startArithmetic() {

    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const operation = Math.floor(Math.random() * 4);

    let question;
    let correctAnswer;

    if (operation === 0) {
        question = `${a} + ${b}`;
        correctAnswer = a + b;
    } else if (operation === 1) {
        question = `${a} - ${b}`;
        correctAnswer = a - b;
    } else if (operation === 2) {
        question = `${a} * ${b}`;
        correctAnswer = a * b;
    } else {
        question = `${a * b} / ${b}`;
        correctAnswer = a;
    }

    const userAnswer = Number(prompt(`Реши пример: ${question}`));

    if (userAnswer === correctAnswer) {
        alert('Верно!');
    } else {
        alert(`Ошибка! Правильный ответ: ${correctAnswer}`);
    }
}

const arithmeticDesktopBtn = document.getElementById("arithmetic-start");
const arithmeticMobileBtn = document.getElementById("arithmetic-start-mobile");

if (arithmeticDesktopBtn) arithmeticDesktopBtn.addEventListener("click", startArithmetic);
if (arithmeticMobileBtn) arithmeticMobileBtn.addEventListener("click", startArithmetic);