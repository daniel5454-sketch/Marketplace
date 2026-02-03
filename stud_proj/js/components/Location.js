export function location(applyCityFilterCallback) {  
    const btnLocation = document.querySelector('.location__city');
    const cityNameSpan = document.querySelector('.location__city-name');
    const sublist = document.querySelector('.location__sublist');
    const DEFAULT_CITY = 'Все города';

    const selectAllButton = document.createElement('button');
    selectAllButton.className = 'location__sublink';
    selectAllButton.textContent = 'Все города';
    selectAllButton.type = 'button';

    const selectAllItem = document.createElement('li');
    selectAllItem.className = 'location__subitem';
    selectAllItem.appendChild(selectAllButton);
    sublist.insertBefore(selectAllItem, sublist.firstChild);

    const cities = document.querySelectorAll('.location__sublink');

    btnLocation.addEventListener('click', (event) => {
        event.stopPropagation();
        btnLocation.classList.toggle('location__city--active');
        sublist.classList.toggle('location__sublist--active');
    });

    cities.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const selectedCity = button.textContent;
            cityNameSpan.textContent = selectedCity;

            if (applyCityFilterCallback) {
                applyCityFilterCallback(selectedCity);
            }

            sublist.classList.remove('location__sublist--active');
            btnLocation.classList.remove('location__city--active');
            localStorage.setItem('selectedCity', selectedCity);
        });
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.location')) {
            sublist.classList.remove('location__sublist--active');
            btnLocation.classList.remove('location__city--active');
        }
    });

    const savedCity = localStorage.getItem('selectedCity') || DEFAULT_CITY;
    cityNameSpan.textContent = savedCity;
    
    if (applyCityFilterCallback) {
        applyCityFilterCallback(savedCity);
    }
}