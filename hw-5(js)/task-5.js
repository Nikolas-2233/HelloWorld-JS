function multiplyNumbers(a, b) {
    let numA = Number(a);
    let numB = Number(b);

    if (isNaN(numA) || isNaN(numB)) {
        return 'Одно или оба значения не являются числом';
    }
    return numA * numB;
}

console.log(multiplyNumbers(5, 4));
console.log(multiplyNumbers("5", "4"));
console.log(multiplyNumbers(5, "привет"));
console.log(multiplyNumbers("abc", null));