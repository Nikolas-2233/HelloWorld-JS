const btn = document.querySelector('.btn-delete');

btn.addEventListener('click', () => {
    const firstDescription = document.querySelector('.description');
    if (firstDescription) {
        firstDescription.remove();
    }
});