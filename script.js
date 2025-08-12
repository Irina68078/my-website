// Плавное появление секций при прокрутке
const sections = document.querySelectorAll('.section');

function revealSections() {
    const triggerBottom = window.innerHeight * 0.8;
    sections.forEach(section => {
        const boxTop = section.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            section.classList.add('show');
        }
    });
}

window.addEventListener('scroll', revealSections);
revealSections();

// Плавный скролл по меню
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Обработка формы
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('Спасибо! Я свяжусь с вами.');
    e.target.reset();
});
