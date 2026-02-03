export function initSlider(allProducts) {
    const dayProducts = allProducts.filter(product => product.goodsOfDay === true);
    const sliderList = document.querySelector('.day-products__list');
    
    if (!sliderList) return;

    sliderList.innerHTML = '';

    dayProducts.forEach(product => {
        const slideHTML = `
        <li class="day-products__item swiper-slide">
          <div class="product-card product-card--small">
            <div class="product-card__visual">
              <img class="product-card__img" src="${product.image}" height="344" width="290"
                alt="${product.name}">
              <div class="product-card__more">
                <button class="product-card__link btn btn--icon add-to-cart-slider" data-id="${product.id}">
                  <span class="btn__text">В корзину</span>
                  <svg width="24" height="24" aria-hidden="true">
                    <use xlink:href="images/sprite.svg#icon-basket"></use>
                  </svg>
                </button>
                <a href="#" class="product-card__link btn btn--secondary">
                  <span class="btn__text">Подробнее</span>
                </a>
              </div>
            </div>
            <div class="product-card__info">
              <h2 class="product-card__title">${product.name}</h2>
              ${product.price.old > product.price.new ? `
                <span class="product-card__old">
                  <span class="product-card__old-number">${product.price.old.toLocaleString()}</span>
                  <span class="product-card__old-add">₽</span>
                </span>
              ` : ''}
              <span class="product-card__price">
                <span class="product-card__price-number">${product.price.new.toLocaleString()}</span>
                <span class="product-card__price-add">₽</span>
              </span>
              <div class="product-card__tooltip tooltip">
                <button class="tooltip__btn" aria-label="Показать подсказку">
                  <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
                    <use xlink:href="images/sprite.svg#icon-i"></use>
                  </svg>
                </button>
                <div class="tooltip__content">
                  <span class="tooltip__text">Наличие товара по городам:</span>
                  <ul class="tooltip__list">
                    <li class="tooltip__item">
                      <span class="tooltip__text">Москва: <span class="tooltip__count">${product.availability.moscow}</span></span>
                    </li>
                    <li class="tooltip__item">
                      <span class="tooltip__text">Оренбург: <span class="tooltip__count">${product.availability.orenburg}</span></span>
                    </li>
                    <li class="tooltip__item">
                      <span class="tooltip__text">Санкт-Петербург: <span class="tooltip__count">${product.availability.saintPetersburg}</span></span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>          
        </li>
    `;
        sliderList.insertAdjacentHTML('beforeend', slideHTML);
    });

    const swiper = new Swiper('.day-products__slider', {
        direction: 'horizontal',
        slidesPerView: 4,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.day-products__navigation-btn--next',
            prevEl: '.day-products__navigation-btn--prev',
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 10
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            1200: {
                slidesPerView: 4,
                spaceBetween: 20
            }
        },
        grabCursor: true,
        watchSlidesProgress: true,
        slideActiveClass: 'swiper-slide-active',
        slideDuplicateActiveClass: 'swiper-slide-duplicate-active'
    });

    console.log('Swiper инициализирован, слайдов:', swiper.slides.length);
    
    return swiper;
}