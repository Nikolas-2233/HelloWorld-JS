function getCube() {
    let input = prompt("Введите число:");
    let n = Number(input);

    if (isNaN(n)) {
        return 'Переданный параметр не является числом';
    }

    let cube = n * n * n;
    return `${n} в кубе равняется ${cube}`;
}

console.log(getCube());