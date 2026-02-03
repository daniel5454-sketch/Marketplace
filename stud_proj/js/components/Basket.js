export class Basket {
    constructor() {
        this.items = [];
        this.loadFromStorage();
        this.initEvents();
        this.updateUI();
    }

    async loadFromStorage() {
        try {
            const saved = localStorage.getItem('basket');
            if (saved) {
                this.items = JSON.parse(saved);
            }
            return Promise.resolve();
        } catch (error) {
            console.error('Ошибка загрузки корзины из localStorage:', error);
            this.items = [];
            return Promise.reject(error);
        }
    }

    async saveToStorage() {
        try {
            const itemsJson = JSON.stringify(this.items);
            localStorage.setItem('basket', itemsJson);
            return Promise.resolve();
        } catch (error) {
            console.error('Ошибка сохранения корзины в localStorage:', error);
            return Promise.reject(error);
        }
    }

    initEvents() {
        const basketBtn = document.querySelector('.header__user-btn');
        const basketContainer = document.querySelector('.basket');

        if (basketBtn && basketContainer) {
            basketBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                basketContainer.classList.toggle('basket--active');
            });

            basketContainer.addEventListener('click', (e) => {
                e.stopPropagation();
            });

            document.addEventListener('click', async (e) => {
                if (!basketContainer.contains(e.target) &&
                    !basketBtn.contains(e.target)) {
                    basketContainer.classList.remove('basket--active');
                }
            });
        }
    }

    async addProduct(product) {
        try {
            const basketItem = {
                id: product.id,
                name: product.name,
                price: product.price.new,
                image: product.image,
                uniqueId: Date.now() + Math.random()
            };
            
            this.items.push(basketItem);
            await this.saveToStorage();
            await this.updateUI();
            return Promise.resolve(true);
        } catch (error) {
            console.error('Ошибка при добавлении товара в корзину:', error);
            return Promise.reject(error);
        }
    }

    async updateUI() {
        try {
            await this.updateCounter();
            await this.renderBasketItems();
            return Promise.resolve();
        } catch (error) {
            console.error('Ошибка при обновлении UI корзины:', error);
            return Promise.reject(error);
        }
    }

    async updateCounter() {
        return new Promise((resolve) => {
            const countElement = document.querySelector('.header__user-count');
            if (countElement) {
                const count = this.items.length;
                countElement.textContent = count;
                countElement.style.display = count > 0 ? 'block' : 'none';
            }
            resolve();
        });
    }

    async renderBasketItems() {
        return new Promise((resolve) => {
            const basketContainer = document.querySelector('.basket');
            const basketList = document.querySelector('.basket__list');

            if (!basketContainer || !basketList) {
                resolve();
                return;
            }

            basketList.innerHTML = '';

            if (this.items.length === 0) {
                basketContainer.classList.remove('basket--has-items');
            } else {
                basketContainer.classList.add('basket--has-items');

                this.items.forEach((item) => {
                    const li = document.createElement('li');
                    li.className = 'basket__item';
                    li.innerHTML = `
                        <div class="basket__img">
                            <img src="${item.image}" alt="${item.name}" height="60" width="60">
                        </div>
                        <span class="basket__name">${item.name}</span>
                        <span class="basket__price">${item.price.toLocaleString()} руб</span>
                        <button class="basket__item-close" type="button" data-unique-id="${item.uniqueId}">
                            <svg width="24" height="24" aria-hidden="true">
                                <use xlink:href="images/sprite.svg#icon-close"></use>
                            </svg>
                        </button>
                    `;
                    basketList.appendChild(li);
                });

                this.addRemoveEventListeners();
            }
            resolve();
        });
    }

    async addRemoveEventListeners() {
        return new Promise((resolve) => {
            const removeButtons = document.querySelectorAll('.basket__item-close');
            removeButtons.forEach(button => {
                button.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    const uniqueId = parseFloat(e.currentTarget.dataset.uniqueId);
                    const index = this.items.findIndex(item => item.uniqueId === uniqueId);
                    
                    if (index !== -1) {
                        this.items.splice(index, 1);
                        try {
                            await this.saveToStorage();
                            await this.updateUI();
                        } catch (error) {
                            console.error('Ошибка при удалении товара:', error);
                        }
                    }
                });
            });
            resolve();
        });
    }
}