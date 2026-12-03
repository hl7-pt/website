const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.site-nav');

if (toggle && menu) {
    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        menu.classList.toggle('open');
    });
}

const slides = document.querySelectorAll('.carousel-slide');
const previousButton = document.querySelector('.carousel-previous');
const nextButton = document.querySelector('.carousel-next');
const pauseButton = document.querySelector('.carousel-pause');
const slideStatus = document.querySelector('.carousel-status');
let currentSlide = 0;

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });
    if (slideStatus) {
        slideStatus.textContent = `${currentSlide + 1} / ${slides.length}`;
    }
}

if (slides.length > 0) {
    showSlide(currentSlide);
    if (previousButton && nextButton && pauseButton) {
        const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
        let isPaused = motionPreference.matches;
        let autoAdvance;

        function updatePauseButton() {
            pauseButton.textContent = isPaused ? 'Retomar' : 'Pausar';
            pauseButton.setAttribute('aria-label', isPaused ? 'Retomar rotação automática' : 'Pausar rotação automática');
        }

        function startAutoAdvance() {
            window.clearInterval(autoAdvance);
            if (!isPaused && slides.length > 1) {
                autoAdvance = window.setInterval(() => showSlide(currentSlide + 1), 4500);
            }
        }

        previousButton.addEventListener('click', () => {
            showSlide(currentSlide - 1);
            startAutoAdvance();
        });
        nextButton.addEventListener('click', () => {
            showSlide(currentSlide + 1);
            startAutoAdvance();
        });
        pauseButton.addEventListener('click', () => {
            isPaused = !isPaused;
            updatePauseButton();
            startAutoAdvance();
        });
        motionPreference.addEventListener?.('change', (event) => {
            if (event.matches) {
                isPaused = true;
                updatePauseButton();
                startAutoAdvance();
            }
        });

        updatePauseButton();
        startAutoAdvance();
    }
}
