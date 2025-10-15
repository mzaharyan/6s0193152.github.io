document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const quantityInput = document.getElementById('quantity');
    const serviceTypeRadios = document.querySelectorAll('input[name="serviceType"]');
    const optionsGroup = document.getElementById('optionsGroup');
    const optionsSelect = document.getElementById('options');
    const propertyGroup = document.getElementById('propertyGroup');
    const propertyCheckbox = document.getElementById('property');
    
    // Элементы для отображения цены
    const basePriceElement = document.getElementById('basePrice');
    const optionsPriceElement = document.getElementById('optionsPrice');
    const optionsPriceItem = document.getElementById('optionsPriceItem');
    const propertyPriceElement = document.getElementById('propertyPrice');
    const propertyPriceItem = document.getElementById('propertyPriceItem');
    const totalPriceElement = document.getElementById('totalPrice');

    // Базовая цена для каждого типа услуги
    const basePrices = {
        basic: 1000,
        premium: 2000,
        vip: 3000
    };

    // Инициализация калькулятора
    function initCalculator() {
        updatePrice();
        
        // Добавление обработчиков событий
        quantityInput.addEventListener('input', updatePrice);
        
        serviceTypeRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                updateDynamicElements();
                updatePrice();
            });
        });
        
        optionsSelect.addEventListener('change', updatePrice);
        propertyCheckbox.addEventListener('change', updatePrice);
    }

    // Обновление динамических элементов формы
    function updateDynamicElements() {
        const selectedServiceType = getSelectedServiceType();
        
        // Сброс дополнительных элементов
        optionsSelect.value = '0';
        propertyCheckbox.checked = false;
        
        // Показ/скрытие элементов в зависимости от типа услуги
        switch(selectedServiceType) {
            case 'basic':
                // Базовая услуга - без дополнительных опций и свойств
                optionsGroup.style.display = 'none';
                propertyGroup.style.display = 'none';
                break;
            case 'premium':
                // Премиум услуга - только опции
                optionsGroup.style.display = 'block';
                propertyGroup.style.display = 'none';
                break;
            case 'vip':
                // VIP услуга - только свойство
                optionsGroup.style.display = 'none';
                propertyGroup.style.display = 'block';
                break;
        }
    }

    // Получение выбранного типа услуги
    function getSelectedServiceType() {
        for (const radio of serviceTypeRadios) {
            if (radio.checked) {
                return radio.value;
            }
        }
        return 'basic';
    }

    // Расчет и обновление цены
    function updatePrice() {
        const quantity = parseInt(quantityInput.value) || 1;
        const selectedServiceType = getSelectedServiceType();
        const basePrice = basePrices[selectedServiceType];
        const optionsPrice = parseInt(optionsSelect.value) || 0;
        const propertyPrice = propertyCheckbox.checked ? 1500 : 0;
        
        // Расчет итоговой цены
        const totalPrice = (basePrice + optionsPrice + propertyPrice) * quantity;
        
        // Обновление отображения цены
        updatePriceDisplay(basePrice, optionsPrice, propertyPrice, totalPrice, quantity);
    }

    // Обновление отображения цены
    function updatePriceDisplay(basePrice, optionsPrice, propertyPrice, totalPrice, quantity) {
        basePriceElement.textContent = `${basePrice.toLocaleString()} руб`;
        
        // Обновление опций
        if (optionsPrice > 0) {
            optionsPriceElement.textContent = `+${optionsPrice.toLocaleString()} руб`;
            optionsPriceItem.style.display = 'flex';
        } else {
            optionsPriceItem.style.display = 'none';
        }
        
        // Обновление свойства
        if (propertyPrice > 0) {
            propertyPriceElement.textContent = `+${propertyPrice.toLocaleString()} руб`;
            propertyPriceItem.style.display = 'flex';
        } else {
            propertyPriceItem.style.display = 'none';
        }
        
        // Итоговая цена
        totalPriceElement.textContent = `${totalPrice.toLocaleString()} руб`;
        
        // Если количество больше 1, показываем множитель
        if (quantity > 1) {
            const baseTotal = basePrice + optionsPrice + propertyPrice;
            basePriceElement.textContent = `${basePrice.toLocaleString()} руб × ${quantity}`;
            
            if (optionsPrice > 0) {
                optionsPriceElement.textContent = `+${optionsPrice.toLocaleString()} руб × ${quantity}`;
            }
            
            if (propertyPrice > 0) {
                propertyPriceElement.textContent = `+${propertyPrice.toLocaleString()} руб × ${quantity}`;
            }
        }
    }

    // Запуск калькулятора
    initCalculator();
});