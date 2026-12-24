const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
    const newEl = document.createElement('p');
    newEl.textContent = 'Новый абзац';
    document.body.appendChild(newEl);
});