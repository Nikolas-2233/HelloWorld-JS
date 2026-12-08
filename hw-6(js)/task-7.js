const arr = [9, 8, 7, 6, 5];

const userNuber = +prompt('Введите число');
if (arr.includes(userNuber)) {
    alert('Угадал');
} else {
    alert('Не угадал');
}