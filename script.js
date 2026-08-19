function processForm(event) {
    event.preventDefault();

    const input = document.getElementById('user-email');
    const feedbackBox = document.getElementById('feedback');

    if (input.value) {
        feedbackBox.style.opacity = '0';
        setTimeout(() => {
            feedbackBox.style.color = '#075e68';
            feedbackBox.textContent = '¡Excelente! Te agendamos para avisarte del lanzamiento: ' + input.value;
            feedbackBox.style.opacity = '1';
            input.value = '';
        }, 200);
    }
}

function toggleAccordion(button) {
    const currentBox = button.parentElement;

    document.querySelectorAll('.faq-box').forEach((box) => {
        if (box !== currentBox) {
            box.classList.remove('open');
        }
    });

    currentBox.classList.toggle('open');
}
