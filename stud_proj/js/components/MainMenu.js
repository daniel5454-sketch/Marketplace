export function initMenu() {
    const catalogBtn = document.querySelector('.header__catalog-btn');
    const mainMenuClose = document.querySelector('.main-menu__close');
    const mainMenu = document.querySelector('.main-menu');
    const mainMenuLink = document.querySelectorAll('.main-menu__link');

    catalogBtn.addEventListener('click', () => {
        const mainMenu = document.querySelector('.main-menu');
        mainMenu.classList.add('main-menu--active');
    });

    mainMenuClose.addEventListener('click', () => {
        const mainMenu = document.querySelector('.main-menu');
        mainMenu.classList.remove('main-menu--active');
    });

    mainMenu.addEventListener('click', (event) => {
        if (event.target === mainMenu) {
            mainMenu.classList.remove('main-menu--active');
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mainMenu.classList.contains('main-menu--active')) {
            mainMenu.classList.remove('main-menu--active');
        }
    });

    mainMenuLink.forEach(link => {
        link.addEventListener('click', (event) => {
            mainMenuLink.forEach(l => l.classList.remove('main-menu__link--active'));
            link.classList.add('main-menu__link--active');
        });
    });
}