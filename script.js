// Expand the personal photographs in an accessible image viewer.
const dialog = document.getElementById('photo-dialog');
const dialogImage = dialog.querySelector('img');
const dialogCaption = dialog.querySelector('p');
const closeButton = dialog.querySelector('.close-photo');

document.querySelectorAll('.photo-button').forEach(function (button) {
    button.addEventListener('click', function () {
        const image = button.querySelector('img');
        dialogImage.src = image.src;
        dialogImage.alt = image.alt;
        dialogCaption.textContent = image.alt;
        dialog.showModal();
    });
});

closeButton.addEventListener('click', function () {
    dialog.close();
});

dialog.addEventListener('click', function (event) {
    if (event.target === dialog) {
        dialog.close();
    }
});
