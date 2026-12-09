function randomNumb() {
    return Math.floor(Math.random() * 10) + 1;
}

const arr = [];

for (let i = 0; i < 6; i++) {
    arr.push(randomNumb());
}

console.log(arr);
console.log(arr.reduce((a, b) => a + b) / arr.length);