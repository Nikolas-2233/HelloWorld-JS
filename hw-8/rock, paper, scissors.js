function startGame() {
    const variants = ["камень", "ножницы", "бумага"];

    const userChoice = prompt("Камень, ножницы или бумага?").toLowerCase().trim();

    if (!variants.includes(userChoice)) {
        alert("Некорректный выбор. Введите: камень, ножницы или бумага.");
        return;
    }

    const randomIndex = Math.floor(Math.random() * variants.length);
    const computerChoice = variants[randomIndex];

    let result;
    if (userChoice === computerChoice) {
        result = "Ничья!";
    } else if (
        (userChoice === "камень" && computerChoice === "ножницы") ||
        (userChoice === "ножницы" && computerChoice === "бумага") ||
        (userChoice === "бумага" && computerChoice === "камень")
    ) {
        result = "Вы победили!";
    } else {
        result = "Вы проиграли!";
    }

    alert(
        `Ваш выбор: ${userChoice}\n` +
        `Выбор компьютера: ${computerChoice}\n` +
        `Результат: ${result}`
    );
}

document.addEventListener("DOMContentLoaded", () => {
    const btnDesktop = document.getElementById("rps-start");
    const btnMobile = document.getElementById("rps-start-mobile");

    if (btnDesktop) btnDesktop.addEventListener("click", startGame);
    if (btnMobile) btnMobile.addEventListener("click", startGame);
});