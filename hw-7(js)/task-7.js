function numbers(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(numbers(5, 10));
console.log(numbers(1, 100));
console.log(numbers(0, 1));