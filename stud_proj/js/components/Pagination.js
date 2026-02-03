export class Pagination {
    constructor(products, itemsPerPage = 9) {
        this.products = products;
        this.itemsPerPage = itemsPerPage;
        this.currentPage = 1;
        this.totalPages = Math.ceil(products.length / itemsPerPage);
    }

    getPageProducts() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.products.slice(start, end);
    }

    render(container) {
        container.innerHTML = '';
        const pageProducts = this.getPageProducts();

        pageProducts.forEach(product => {
            container.insertAdjacentHTML('beforeend', product.createCard());
        });

        this.updatePaginationUI();
    }

    updatePaginationUI() {
        const paginationContainer = document.querySelector('.catalog__pagination');
        if (!paginationContainer) return;

        paginationContainer.innerHTML = '';

        for (let i = 1; i <= this.totalPages; i++) {
            let activeClass = '';
            if (i === this.currentPage) {
                activeClass = ' catalog__pagination-link--active';
            }

            paginationContainer.innerHTML += `
        <li class="catalog__pagination-item">
            <button class="catalog__pagination-link${activeClass}" data-page="${i}">
                ${i}
            </button>
        </li>
    `;
        }

        this.addPaginationEvents();
    }

    addPaginationEvents() {
        document.querySelectorAll('.catalog__pagination-link').forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentPage = parseInt(btn.dataset.page);
                this.render(document.querySelector('.catalog__list'));
                document.querySelector('.catalog').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    }

    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            return true;
        }
        return false;
    }

    prevPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            return true;
        }
        return false;
    }
}