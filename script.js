// Плавный скролл для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return; // Если просто #, ничего не делаем

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Небольшой эффект при скролле для карточек (появление)
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за карточками и элементами галереи
document.querySelectorAll('.feature-card, .download-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Простой счетчик кликов по кнопкам "Скачать" (для демо)
document.querySelectorAll('.download-card .btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Если ссылка ведет на #, показываем предупреждение
        if (this.getAttribute('href') === '#') {
            e.preventDefault();
            alert('Ссылка на скачивание будет добавлена позже! Следи за обновлениями.');
        }
    });
});

console.log('💎 Сайт для мода и ресурс-пака загружен!');