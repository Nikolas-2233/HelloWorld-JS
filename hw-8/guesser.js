function startGuessr() {
    const secretNumber = Math.floor(Math.random() * 100) + 1;
    let userNumber;

    while (userNumber !== secretNumber) {
        const input = prompt('Угадай число от 1 до 100');

        if (input === null) {
            alert('Игра прервана');
            return;
        }

        userNumber = Number(input);

        if (isNaN(userNumber)) {
            alert('Введи число!');
            continue;
        }

        if (userNumber > secretNumber) {
            alert('Меньше!');
        } else if (userNumber < secretNumber) {
            alert('Больше!');
        }
    }

    alert('Ты угадал!');
}

const guessrDesktopBtn = document.getElementById("guessr-start");
const guessrMobileBtn = document.getElementById("guessr-start-mobile");

if (guessrDesktopBtn) guessrDesktopBtn.addEventListener("click", startGuessr);
if (guessrMobileBtn) guessrMobileBtn.addEventListener("click", startGuessr);