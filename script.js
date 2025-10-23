// Функція для плавного прокручування до якоря
document.querySelectorAll('#toc a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Запобігаємо стандартній (різкій) поведінці браузера
        e.preventDefault();

        // Отримуємо ідентифікатор цільового елемента (наприклад, #toc-vstup)
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Використовуємо метод scrollIntoView з параметром "smooth"
            // Це забезпечує поліфіл (замінник) для scroll-behavior: smooth
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start' // Прокручує так, щоб елемент був на початку видимої області
            });
        }
    });
});