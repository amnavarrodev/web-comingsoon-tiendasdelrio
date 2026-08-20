function toggleAccordion(button) {
    const currentBox = button.parentElement;

    document.querySelectorAll('.faq-box').forEach((box) => {
        if (box !== currentBox) {
            box.classList.remove('open');
        }
    });

    currentBox.classList.toggle('open');
}
