const textEl = document.querySelector('.textEl');
const btnEl = document.querySelector('.btnEl');

btnEl.addEventListener('click', () => {
    textEl.textContent = 'Привет, мир!';
});