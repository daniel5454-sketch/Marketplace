export function initSorting(currentPagination, applyAllFiltersCallback) {
    const sortSelect = document.querySelector('.catalog__sort-select');
    if (!sortSelect) return;
    
    const STORAGE_KEY = 'selectedSort';
    const DEFAULT_SORT = 'price-min';
    
    const sortFunctions = {
        'price-min': (a, b) => a.price.new - b.price.new,
        'price-max': (a, b) => b.price.new - a.price.new,
        'rating-max': (a, b) => b.rating - a.rating
    };
    
    function applySorting(products) {
        const sortValue = sortSelect.value;
        const sortFunc = sortFunctions[sortValue];
        
        if (!sortFunc) return [...products];
        return [...products].sort(sortFunc);
    }
    
    function handleSortChange() {
        localStorage.setItem(STORAGE_KEY, sortSelect.value);
        
        if (applyAllFiltersCallback) {
            applyAllFiltersCallback();
        }
    }
    
    function restoreSort() {
        const savedSort = localStorage.getItem(STORAGE_KEY) || DEFAULT_SORT;
        sortSelect.value = savedSort;
    }
    
    function init() {
        restoreSort();
        sortSelect.addEventListener('change', handleSortChange);
    }
    
    init();
    
    return {
        applySorting,
        getCurrentSort: () => sortSelect.value
    };
}