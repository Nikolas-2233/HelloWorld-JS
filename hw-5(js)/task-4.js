function correctAge() {
    let age = Number(prompt("Сколько вам лет?"));

    if (age < 0) {
        return 'Вы ввели неправильное значение';
    } else if (age >= 0 && age <= 12) {
        return 'Привет, друг!';
    } else if (age >= 13) {
        return 'Добро пожаловать!';
    }
}

alert(correctAge());