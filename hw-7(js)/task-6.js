function getRandomArray(n) {
    const result = [];
    const length = n / 2;

    for (let i = 0; i < length; i++) {
        const randomNumber = Math.floor(Math.random() * (n + 1));
        result.push(randomNumber);
    }

    return result;
}

console.log(getRandomArray(10));