export class Product {
    constructor(productData) {
        this.id = productData.id;
        this.name = productData.name;
        this.price = productData.price;
        this.image = productData.image;
        this.availability = productData.availability;
        this.type = productData.type;
        this.rating = productData.rating;
        this.goodsOfDay = productData.goodsOfDay;
    }
    createCard() {
        // Возврат строки с HTML-разметкой товара
        // Используем шаблонные строки (обратные кавычки) для многострочного HTML
        return `
        <li class="catalog__item">
            <!-- Основной контейнер карточки товара -->
            <div class="product-card">
                <!-- Визуальная часть карточки (изображение и кнопки) -->
                <div class="product-card__visual">  
                    <!-- Изображение товара -->
                    <!-- src="${this.image}" - динамическая вставка пути к изображению -->
                    <!-- height и width - фиксированные размеры для сохранения пропорций -->
                    <!-- alt - текстовое описание для доступности и SEO -->
                    <img class="product-card__img" 
                         src="${this.image}" 
                         height="436" width="290"
                         alt="Изображение товара">
                    <!-- Контейнер для кнопок действий (появляются при наведении) -->
                    <div class="product-card__more">
                        <!-- Кнопка "В корзину" с иконкой корзины -->
                        <!-- btn--icon - модификатор для кнопки с иконкой -->
                        <a href="#" class="product-card__link btn btn--icon">
                            <!-- Текст кнопки -->
                            <span class="btn__text">В корзину</span>
                            <!-- SVG-иконка корзины -->
                            <!-- xlink:href - ссылка на символ в SVG-спрайте -->
                            <svg width="24" height="24" aria-hidden="true">
                                <use xlink:href="images/sprite.svg#icon-basket"></use>
                            </svg>
                        </a>
                        <!-- Кнопка "Подробнее" (вторичный стиль) -->
                        <!-- btn--secondary - модификатор для вторичной кнопки -->
                        <a href="#" class="product-card__link btn btn--secondary">
                            <span class="btn__text">Подробнее</span>
                        </a>
                    </div>
                </div>
                <!-- Информационная часть карточки (название, цена, наличие) -->
                <div class="product-card__info">
                    <!-- Название товара (заголовок h2 для семантики) -->
                    <!-- ${this.name} - динамическая вставка названия товара -->
                    <h2 class="product-card__title">${this.name}</h2>
                    
                    <!-- Условное отображение старой цены -->
                    <!-- Используем тернарный оператор внутри шаблонной строки -->
                    <!-- Если старая цена больше новой (есть скидка), показываем старую цену -->
                    ${this.price.old > this.price.new ? `
                        <!-- Контейнер для старой цены (зачёркнутой) -->
                        <span class="product-card__old">
                            <!-- Форматированная старая цена с разделителями тысяч -->
                            <!-- toLocaleString() добавляет разделители (1 000 вместо 1000) -->
                            <span class="product-card__old-number">${this.price.old.toLocaleString()}</span>
                            <!-- Символ рубля -->
                            <span class="product-card__old-add">₽</span>
                        </span>
                    ` : ''}
                    <!-- Если условия нет (старая цена не больше или равна новой), 
                         ничего не отображаем (пустая строка) -->
                    
                    <!-- Отображение текущей цены (всегда отображается) -->
                    <span class="product-card__price">
                        <!-- Форматированная текущая цена -->
                        <span class="product-card__price-number">${this.price.new.toLocaleString()}</span>
                        <!-- Символ рубля -->
                        <span class="product-card__price-add">₽</span>
                    </span>
                    
                    <!-- TOOLTIP БЛОК - подсказка с наличием по городам -->
                    <!-- tooltip - всплывающая подсказка при наведении/клике -->
                    <div class="product-card__tooltip tooltip">
                        <!-- Кнопка для открытия подсказки -->
                        <!-- aria-label - описание для скринридеров (доступность) -->
                        <button class="tooltip__btn" aria-label="Показать подсказку">
                            <!-- Иконка информации (буква i в кружке) -->
                            <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
                                <use xlink:href="images/sprite.svg#icon-i"></use>
                            </svg>
                        </button>
                        <!-- Содержимое подсказки (скрыто по умолчанию, показывается при наведении) -->
                        <div class="tooltip__content">
                            <!-- Заголовок подсказки -->
                            <span class="tooltip__text">Наличие товара по городам:</span>
                            <!-- Список наличия по городам -->
                            <ul class="tooltip__list">
                                <!-- Наличие в Москве -->
                                <li class="tooltip__item">
                                    <span class="tooltip__text">
                                        Москва: 
                                        <!-- Количество товара в Москве -->
                                        <span class="tooltip__count">${this.availability.moscow}</span>
                                    </span>
                                </li>
                                <!-- Наличие в Оренбурге -->
                                <li class="tooltip__item">
                                    <span class="tooltip__text">
                                        Оренбург: 
                                        <span class="tooltip__count">${this.availability.orenburg}</span>
                                    </span>
                                </li>
                                <!-- Наличие в Санкт-Петербурге -->
                                <li class="tooltip__item">
                                    <span class="tooltip__text">
                                        Санкт-Петербург: 
                                        <span class="tooltip__count">${this.availability.saintPetersburg}</span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <!-- КОНЕЦ TOOLTIP -->
                </div>
            </div>
        </li>
    `;
    }
}

export const productsData = [
    {
        "id": 1,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 11540,
            "old": 15300
        },
        "image": "images/item-1.png",
        "availability": {
            "moscow": 0,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["pendant", "nightlights"],
        "rating": 30,
        "goodsOfDay": true
    },
    {
        "id": 2,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 10540,
            "old": 17300
        },
        "image": "images/item-2.png",
        "availability": {
            "moscow": 0,
            "orenburg": 0,
            "saintPetersburg": 0
        },
        "type": ["pendant", "nightlights"],
        "rating": 450,
        "goodsOfDay": false
    },
    {
        "id": 3,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 14555,
            "old": 22300
        },
        "image": "images/item-3.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["pendant", "overhead", "point"],
        "rating": 11,
        "goodsOfDay": true
    },
    {
        "id": 4,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 6540,
            "old": 10300
        },
        "image": "images/item-4.png",
        "availability": {
            "moscow": 0,
            "orenburg": 0,
            "saintPetersburg": 0
        },
        "type": ["pendant", "ceiling"],
        "rating": 285,
        "goodsOfDay": false
    },
    {
        "id": 5,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 8540,
            "old": 12300
        },
        "image": "images/item-5.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["pendant", "ceiling", "overhead"],
        "rating": 23,
        "goodsOfDay": true
    },
    {
        "id": 6,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 17540,
            "old": 27300
        },
        "image": "images/item-6.png",
        "availability": {
            "moscow": 15,
            "orenburg": 25,
            "saintPetersburg": 13
        },
        "type": ["pendant", "nightlights"],
        "rating": 75,
        "goodsOfDay": false
    },
    {
        "id": 7,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 12540,
            "old": 16300
        },
        "image": "images/item-7.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["nightlights"],
        "rating": 79,
        "goodsOfDay": true
    },
    {
        "id": 8,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 12999,
            "old": 17300
        },
        "image": "images/item-8.png",
        "availability": {
            "moscow": 0,
            "orenburg": 0,
            "saintPetersburg": 0
        },
        "type": ["pendant", "ceiling"],
        "rating": 97,
        "goodsOfDay": false
    },
    {
        "id": 9,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 18540,
            "old": 19800
        },
        "image": "images/item-9.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["overhead"],
        "rating": 99,
        "goodsOfDay": true
    },
    {
        "id": 10,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 12540,
            "old": 14300
        },
        "image": "images/item-10.png",
        "availability": {
            "moscow": 15,
            "orenburg": 112,
            "saintPetersburg": 13
        },
        "type": ["pendant", "nightlights"],
        "rating": 123,
        "goodsOfDay": false
    },
    {
        "id": 11,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 10540,
            "old": 17300
        },
        "image": "images/item-11.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["pendant"],
        "rating": 58,
        "goodsOfDay": true
    },
    {
        "id": 12,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 11540,
            "old": 13300
        },
        "image": "images/item-12.png",
        "availability": {
            "moscow": 0,
            "orenburg": 0,
            "saintPetersburg": 0
        },
        "type": ["pendant"],
        "rating": 584,
        "goodsOfDay": false
    },
    {
        "id": 13,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 22540,
            "old": 32300
        },
        "image": "images/item-13.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["point", "nightlights"],
        "rating": 125,
        "goodsOfDay": true
    },
    {
        "id": 14,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 14540,
            "old": 15300
        },
        "image": "images/item-14.png",
        "availability": {
            "moscow": 15,
            "orenburg": 25,
            "saintPetersburg": 13
        },
        "type": ["pendant"],
        "rating": 536,
        "goodsOfDay": false
    },
    {
        "id": 15,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 18540,
            "old": 25300
        },
        "image": "images/item-15.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["pendant", "nightlights"],
        "rating": 364,
        "goodsOfDay": true
    },
    {
        "id": 16,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 19540,
            "old": 24300
        },
        "image": "images/item-16.png",
        "availability": {
            "moscow": 15,
            "orenburg": 228,
            "saintPetersburg": 13
        },
        "type": ["ceiling"],
        "rating": 30,
        "goodsOfDay": false
    },
    {
        "id": 17,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 8540,
            "old": 15300
        },
        "image": "images/item-1.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["pendant", "ceiling", "nightlights"],
        "rating": 312,
        "goodsOfDay": true
    },
    {
        "id": 18,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 6540,
            "old": 14300
        },
        "image": "images/item-2.png",
        "availability": {
            "moscow": 15,
            "orenburg": 25,
            "saintPetersburg": 13
        },
        "type": ["pendant", "nightlights"],
        "rating": 318,
        "goodsOfDay": false
    },
    {
        "id": 19,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 10540,
            "old": 18300
        },
        "image": "images/item-3.png",
        "availability": {
            "moscow": 10,
            "orenburg": 20,
            "saintPetersburg": 17
        },
        "type": ["overhead", "point", "nightlights"],
        "rating": 87,
        "goodsOfDay": true
    },
    {
        "id": 20,
        "name": "Потолочная люстра Ornella A4059PL-4AB (Artelamp)",
        "price": {
            "new": 12240,
            "old": 17800
        },
        "image": "images/item-4.png",
        "availability": {
            "moscow": 15,
            "orenburg": 25,
            "saintPetersburg": 13
        },
        "type": ["pendant", "ceiling"],
        "rating": 378,
        "goodsOfDay": false
    }
]