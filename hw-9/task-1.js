const h1= document.querySelector('#h1');
const btn = document.querySelector('#btn');

btn.addEventListener('click', function () {
    if (h1.textContent === '') {
        h1.textContent = 'Lorem ipsum dolor, sit amet consectetur adipisicing elit.';
    } else {
        h1.textContent = '';
    }
});