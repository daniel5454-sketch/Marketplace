import { productsData, Product } from './components/Products.js';
import { Pagination } from './components/Pagination.js';
import { initMenu } from './components/MainMenu.js';
import { location } from './components/Location.js';
import { statusFilter } from './components/Filters.js';
import { typeFilter } from './components/Filters.js';
import { initSorting } from './components/Sort.js';
import { Basket } from './components/Basket.js';
import { faqAccordion } from './components/Faq.js';
import { initSlider } from './components/Slider.js';
import { modalFeedback } from './components/Feedback.js';

initMenu();

let allProducts = productsData.map(item => new Product(item));

let currentPagination = null;
let currentCity = 'Все города';
let statusFilterInstance = null;
let typeFilterInstance = null;
let sortInstance = null;
let basket = null;

function filterProductsByCity(cityName) {
    if (cityName === 'Все города') {
        return allProducts;
    }

    const cityMap = {
        'Москва': 'moscow',
        'Оренбург': 'orenburg',
        'Санкт-Петербург': 'saintPetersburg'
    };

    const cityKey = cityMap[cityName];

    if (!cityKey) {
        return allProducts;
    }

    return allProducts.filter(product => {
        const quantity = product.availability[cityKey];
        return quantity > 0;
    });
}

async function applyCityFilter(cityName) {
    currentCity = cityName;
    await applyAllFilters();
}

async function applyAllFilters() {
    let filtered = filterProductsByCity(currentCity);

    if (statusFilterInstance) {
        filtered = statusFilterInstance.filterByStatus(filtered);
    }

    if (typeFilterInstance) {
        typeFilterInstance.updateTypeCounters(filtered);
        filtered = typeFilterInstance.filterByType(filtered);
    }

    if (sortInstance) {
        filtered = sortInstance.applySorting(filtered);
    }

    currentPagination.products = filtered;
    currentPagination.currentPage = 1;
    currentPagination.totalPages = Math.ceil(filtered.length / currentPagination.itemsPerPage);

    const container = document.querySelector('.catalog__list');
    if (container) {
        currentPagination.render(container);

        const catalogSection = document.querySelector('.catalog');
        if (catalogSection && window.scrollY > catalogSection.offsetTop) {
            catalogSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            await new Promise(resolve => setTimeout(resolve, 300));
        }
    }
}

async function initApp() {
    currentPagination = new Pagination(allProducts, 9);
    basket = new Basket();

    statusFilterInstance = statusFilter(allProducts);
    if (statusFilterInstance) {
        statusFilterInstance.init(async () => {
            await applyAllFilters();
        });
    }

    typeFilterInstance = typeFilter(allProducts);
    if (typeFilterInstance) {
        typeFilterInstance.init(async () => {
            await applyAllFilters();
        });
    }

    sortInstance = initSorting(currentPagination, async () => {
        await applyAllFilters();
    });

    location(async (cityName) => {
        await applyCityFilter(cityName);
    });

    setupAddToCartHandlers();
    faqAccordion();
    initSlider(allProducts);
    await modalFeedback();
}

function setupAddToCartHandlers() {
    document.addEventListener('click', (e) => {
        const addToCartButton = e.target.closest('.product-card__link.btn--icon');

        if (addToCartButton && basket) {
            e.preventDefault();
            const productCard = addToCartButton.closest('.product-card');
            if (!productCard) return;

            const catalogItem = addToCartButton.closest('.catalog__item');
            const currentPageProducts = currentPagination.getPageProducts();
            const allCatalogItems = document.querySelectorAll('.catalog__item');
            const itemIndex = Array.from(allCatalogItems).indexOf(catalogItem);

            if (currentPageProducts[itemIndex]) {
                const product = currentPageProducts[itemIndex];
                basket.addProduct(product);

                const originalHTML = addToCartButton.innerHTML; 
                addToCartButton.textContent = 'Добавлено!';

                setTimeout(() => {
                    addToCartButton.innerHTML = originalHTML; 
                }, 1500);

            }


        }



        const sliderAddButton = e.target.closest('.add-to-cart-slider');
        if (sliderAddButton && basket) {
            e.preventDefault();
            const productId = parseInt(sliderAddButton.dataset.id);
            const product = allProducts.find(p => p.id === productId);

            if (product) {
                basket.addProduct(product);
                sliderAddButton.textContent = 'Добавлено!';
                setTimeout(() => {
                    sliderAddButton.innerHTML = '<span class="btn__text">В корзину</span><svg width="24" height="24" aria-hidden="true"><use xlink:href="images/sprite.svg#icon-basket"></use></svg>';
                }, 1500);
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        await initApp();
        console.log('Приложение успешно инициализировано');
    } catch (error) {
        console.error('Ошибка при инициализации приложения:', error);
    }
});

export { allProducts };