function startReverse() {
    const input = prompt('Введи текст, который нужно перевернуть');

    if (input === null) {
        alert('Игра прервана');
        return;
    }

    const reversedText = input.split('').reverse().join('');
    alert(`Перевёрнутый текст: ${reversedText}`);
}

const reverseDesktopBtn = document.getElementById("reverse-start");
const reverseMobileBtn = document.getElementById("reverse-start-mobile");

if (reverseDesktopBtn) reverseDesktopBtn.addEventListener("click", startReverse);
if (reverseMobileBtn) reverseMobileBtn.addEventListener("click", startReverse);