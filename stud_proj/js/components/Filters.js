export function statusFilter(allProducts) {
    const radioInStock = document.querySelector('#instock');
    const radioAllItems = document.querySelector('#all-item');
    const STORAGE_KEY = 'selectedStatusFilter';
    const DEFAULT_FILTER = 'all';

    if (!radioInStock || !radioAllItems) return null;

    function filterByStatus(products) {
        if (radioInStock.checked) {
            return products.filter(product =>
                product.availability.moscow > 0 ||
                product.availability.orenburg > 0 ||
                product.availability.saintPetersburg > 0
            );
        }
        return products;
    }

    function handleStatusChange() {
        let filterValue = radioAllItems.checked ? 'all' : 'in-stock';
        localStorage.setItem(STORAGE_KEY, filterValue);

        if (window.onStatusFilterChange) {
            window.onStatusFilterChange();
        }
    }

    function restoreSavedFilter() {
        const savedFilter = localStorage.getItem(STORAGE_KEY) || DEFAULT_FILTER;

        if (savedFilter === 'in-stock') {
            radioInStock.checked = true;
            radioAllItems.checked = false;
        } else {
            radioInStock.checked = false;
            radioAllItems.checked = true;
        }
    }

    async function init(onChangeCallback) {
        restoreSavedFilter();

        if (onChangeCallback) {
            window.onStatusFilterChange = async () => {
                await onChangeCallback();
            };
        }

        radioInStock.addEventListener('change', handleStatusChange);
        radioAllItems.addEventListener('change', handleStatusChange);
    }

    return {
        init,
        filterByStatus,
        getCurrentFilter: () => radioInStock.checked ? 'in-stock' : 'all'
    };
}

export function typeFilter(allProducts) {
    const typeCheckboxes = document.querySelectorAll('input[name="type"]');
    const STORAGE_KEY = 'selectedTypeFilters';
    const DEFAULT_FILTER = [];

    function filterByType(products) {
        const selectedTypes = getSelectedTypes();

        if (selectedTypes.length === 0) {
            return products;
        }

        return products.filter(product => {
            return selectedTypes.some(selectedType =>
                product.type && product.type.includes(selectedType)
            );
        });
    }

    function getSelectedTypes() {
        const selected = [];
        typeCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                selected.push(checkbox.value);
            }
        });
        return selected;
    }

    function updateTypeCounters(filteredProducts) {
        const allTypes = ['pendant', 'ceiling', 'overhead', 'point', 'nightlights'];
        
        allTypes.forEach(type => {
            const checkbox = document.getElementById(type);
            
            if (!checkbox) {
                console.warn(`Чекбокс с id="${type}" не найден`);
                return;
            }
            
            const count = filteredProducts.filter(product => 
                product.type && product.type.includes(type)
            ).length;
            
            const parentDiv = checkbox.closest('.custom-checkbox');
            
            if (parentDiv) {
                const countSpan = parentDiv.querySelector('.custom-checkbox__count');
                if (countSpan) {
                    countSpan.textContent = count;
                } else {
                    console.warn(`Span не найден для ${type}`);
                }
            } else {
                console.warn(`Родительский div не найден для ${type}`);
            }
        });
    }

    function handleTypeChange() {
        saveSelectedTypes();

        if (window.onTypeFilterChange) {
            window.onTypeFilterChange();
        }
    }

    function saveSelectedTypes() {
        const selectedTypes = getSelectedTypes();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedTypes));
    }

    function restoreSelectedTypes() {
        const savedTypes = localStorage.getItem(STORAGE_KEY);
        if (savedTypes) {
            try {
                const typesArray = JSON.parse(savedTypes);
                typeCheckboxes.forEach(checkbox => {
                    checkbox.checked = typesArray.includes(checkbox.value);
                });
            } catch (e) {
                console.error('Ошибка восстановления фильтров типов:', e);
            }
        }
    }

    function resetFilters() {
        typeCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        
        saveSelectedTypes();

        if (window.onTypeFilterChange) {
            window.onTypeFilterChange();
        }
    }

    async function init(onChangeCallback) {
        restoreSelectedTypes();

        if (onChangeCallback) {
            window.onTypeFilterChange = async () => {
                await onChangeCallback();
            };
        }

        typeCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', handleTypeChange);
        });

        const resetButton = document.querySelector('.catalog-form__reset');
        if (resetButton) {
            resetButton.addEventListener('click', async (e) => {
                e.preventDefault();
                resetFilters();
            });
        }
    }

    return {
        init,
        filterByType,
        updateTypeCounters,
        getSelectedTypes,
        resetFilters
    };
}