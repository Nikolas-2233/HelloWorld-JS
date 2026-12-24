const textEl = document.querySelector('#textEl');
const btnEl = document.querySelector('#btnEl');

btnEl.addEventListener('click', function () {
    if (textEl.style.color === 'blue') {
        textEl.style.color = '';
    } else {
        textEl.style.color = 'blue';
    }
});