// Расширенный список товаров с реальными фото
const products = [
    {
        id: 1,
        name: "Смартфон Samsung Galaxy S23 Ultra 256GB",
        price: 94990,
        oldPrice: 109990,
        rating: 4.9,
        reviews: 324,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 15
    },
    {
        id: 2,
        name: "Ноутбук Apple MacBook Air M2 13.6\" 256GB",
        price: 109990,
        oldPrice: 119990,
        rating: 4.9,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 8
    },
    {
        id: 3,
        name: "Наушники Sony WH-1000XM5 беспроводные",
        price: 29990,
        oldPrice: 34990,
        rating: 4.8,
        reviews: 456,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 14
    },
    {
        id: 4,
        name: "Фитнес-браслет Xiaomi Mi Band 7 Pro",
        price: 4990,
        oldPrice: 5990,
        rating: 4.5,
        reviews: 812,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 17
    },
    {
        id: 5,
        name: "Куртка зимняя The North Face Nuptse",
        price: 21990,
        oldPrice: 27990,
        rating: 4.7,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Одежда",
        discount: 21
    },
    {
        id: 6,
        name: "Кроссовки Nike Air Max 270 React",
        price: 14990,
        oldPrice: 17990,
        rating: 4.8,
        reviews: 512,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Одежда",
        discount: 17
    },
    {
        id: 7,
        name: "Кофеварка автоматическая De'Longhi Magnifica",
        price: 55990,
        oldPrice: 64990,
        rating: 4.9,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Дом и сад",
        discount: 14
    },
    {
        id: 8,
        name: "Пылесос робот iRobot Roomba i7+",
        price: 62990,
        oldPrice: 74990,
        rating: 4.6,
        reviews: 267,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Дом и сад",
        discount: 16
    },
    {
        id: 9,
        name: "Игровая консоль Sony PlayStation 5",
        price: 54990,
        oldPrice: 59990,
        rating: 4.9,
        reviews: 1245,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Игры",
        discount: 8
    },
    {
        id: 10,
        name: "Умные часы Apple Watch Series 8 45mm",
        price: 42990,
        oldPrice: 46990,
        rating: 4.8,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1600003263720-95b45a4035d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 9
    },
    {
        id: 11,
        name: "Фотоаппарат Canon EOS R6 Mark II",
        price: 189990,
        oldPrice: 219990,
        rating: 4.9,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 14
    },
    {
        id: 12,
        name: "Солнечные очки Ray-Ban Aviator Classic",
        price: 12990,
        oldPrice: 14990,
        rating: 4.7,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Аксессуары",
        discount: 13
    },
    {
        id: 13,
        name: "Планшет Apple iPad Pro 12.9\" 256GB",
        price: 112990,
        oldPrice: 129990,
        rating: 4.9,
        reviews: 289,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 13
    },
    {
        id: 14,
        name: "Блендер мощный Philips HR3752",
        price: 8990,
        oldPrice: 10990,
        rating: 4.6,
        reviews: 423,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Дом и сад",
        discount: 18
    },
    {
        id: 15,
        name: "Геймпад Xbox Wireless Controller",
        price: 5990,
        oldPrice: 6990,
        rating: 4.7,
        reviews: 756,
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Игры",
        discount: 14
    },
    {
        id: 16,
        name: "Колонка JBL Charge 5 портативная",
        price: 12990,
        oldPrice: 14990,
        rating: 4.8,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: "Электроника",
        discount: 13
    }
];

// Корзина
let cart = [
    { id: 3, name: "Наушники Sony WH-1000XM5 беспроводные", price: 29990, quantity: 1, image: products[2].image },
    { id: 6, name: "Кроссовки Nike Air Max 270 React", price: 14990, quantity: 2, image: products[5].image },
    { id: 12, name: "Солнечные очки Ray-Ban Aviator Classic", price: 12990, quantity: 1, image: products[11].image }
];

// Таймер для акций
let timerSeconds = 12 * 3600 + 45 * 60 + 33; // 12:45:33

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products.slice(0, 8));
    renderDeals(products.filter(p => p.discount > 15).slice(0, 4));
    renderDiscountProducts(products.filter(p => p.discount >= 10).slice(0, 6));
    updateCartCount();
    renderCartItems();
    startTimer();
    
    // Поиск
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') performSearch();
    });
    
    // Корзина
    document.querySelector('.cart').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('cartModal').classList.add('active');
    });
    
    document.querySelector('.close-modal').addEventListener('click', function() {
        document.getElementById('cartModal').classList.remove('active');
    });
    
    // Закрытие модального окна при клике вне его
    document.getElementById('cartModal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
    
    // Подписка на рассылку
    document.querySelector('.subscribe-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input').value;
        showNotification(`Спасибо за подписку! На ${email} отправлено письмо с подтверждением.`);
        this.reset();
    });
});

// Отображение товаров
function renderProducts(productList) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    productList.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Создание карточки товара
function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-img">
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">
                ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice.toLocaleString()} ₽</span>` : ''}
                ${product.price.toLocaleString()} ₽
            </div>
            <div class="product-rating">
                ${getRatingStars(product.rating)}
                <span>${product.rating} (${product.reviews})</span>
            </div>
            <div class="product-actions">
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> В корзину
                </button>
                <button class="add-to-favorites" data-id="${product.id}">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    
    // Добавление обработчиков событий
    const addToCartBtn = productCard.querySelector('.add-to-cart');
    const addToFavoritesBtn = productCard.querySelector('.add-to-favorites');
    
    addToCartBtn.addEventListener('click', function() {
        const productId = parseInt(this.getAttribute('data-id'));
        addToCart(productId);
    });
    
    addToFavoritesBtn.addEventListener('click', function() {
        const productId = parseInt(this.getAttribute('data-id'));
        addToFavorites(productId);
    });
    
    return productCard;
}

// Отображение акционных товаров
function renderDeals(dealsList) {
    const dealsGrid = document.getElementById('dealsGrid');
    dealsGrid.innerHTML = '';
    
    dealsList.forEach(product => {
        const dealCard = document.createElement('div');
        dealCard.className = 'deal-card';
        dealCard.innerHTML = `
            <div class="discount-badge">-${product.discount}%</div>
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <span class="product-old-price">${product.oldPrice.toLocaleString()} ₽</span>
                    ${product.price.toLocaleString()} ₽
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> В корзину
                    </button>
                </div>
            </div>
        `;
        
        dealsGrid.appendChild(dealCard);
    });
    
    // Добавление обработчиков событий для кнопок в акциях
    dealsGrid.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Отображение товаров со скидкой
function renderDiscountProducts(discountList) {
    const discountGrid = document.getElementById('discountGrid');
    discountGrid.innerHTML = '';
    
    discountList.forEach(product => {
        const discountCard = document.createElement('div');
        discountCard.className = 'product-card';
        discountCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <span class="product-old-price">${product.oldPrice.toLocaleString()} ₽</span>
                    ${product.price.toLocaleString()} ₽
                </div>
                <div class="product-rating">
                    ${getRatingStars(product.rating)}
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        `;
        
        discountGrid.appendChild(discountCard);
    });
    
    // Добавление обработчиков событий
    discountGrid.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Получение звезд рейтинга
function getRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Таймер акций
function startTimer() {
    const timerElement = document.getElementById('timer');
    
    function updateTimer() {
        if (timerSeconds <= 0) {
            timerSeconds = 24 * 3600; // Сброс на 24 часа
        }
        
        const hours = Math.floor(timerSeconds / 3600);
        const minutes = Math.floor((timerSeconds % 3600) / 60);
        const seconds = timerSeconds % 60;
        
        timerElement.textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        timerSeconds--;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Поиск товаров
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        renderProducts(products.slice(0, 8));
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts.slice(0, 8));
    
    // Показать сообщение, если ничего не найдено
    if (filteredProducts.length === 0) {
        document.getElementById('productsGrid').innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить запрос</p>
            </div>
        `;
    }
}

// Добавление в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Проверяем, есть ли уже товар в корзине
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    updateCartCount();
    renderCartItems();
    
    // Показать уведомление
    showNotification(`Товар "${product.name}" добавлен в корзину`);
}

// Добавление в избранное
function addToFavorites(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Переключение иконки
    const button = document.querySelector(`.add-to-favorites[data-id="${productId}"] i`);
    if (button.classList.contains('far')) {
        button.classList.remove('far');
        button.classList.add('fas');
        button.style.color = '#ff4757';
        showNotification(`Товар "${product.name}" добавлен в избранное`);
    } else {
        button.classList.remove('fas');
        button.classList.add('far');
        button.style.color = '';
        showNotification(`Товар "${product.name}" удален из избранного`);
    }
}

// Обновление счетчика корзины
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    
    // Обновляем общую сумму
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = totalPrice.toLocaleString();
}

// Отображение товаров в корзине
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px 0;">
                <i class="fas fa-shopping-cart" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
                <p>Ваша корзина пуста</p>
            </div>
        `;
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽ × ${item.quantity} = ${(item.price * item.quantity).toLocaleString()} ₽</div>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Добавление обработчиков для кнопок удаления
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Удаление из корзины
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
    showNotification('Товар удален из корзины');
}

// Показать уведомление
function showNotification(message) {
    // Удаляем предыдущие уведомления
    document.querySelectorAll('.notification').forEach(el => el.remove());
    
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4a6cf7;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1001;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Добавляем стили для анимации уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Оформление заказа
document.querySelector('.checkout-btn')?.addEventListener('click', function() {
    if (cart.length === 0) {
        showNotification('Корзина пуста!');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (confirm(`Оформить заказ на сумму ${totalPrice.toLocaleString()} ₽?`)) {
        showNotification('Заказ успешно оформлен! Спасибо за покупку!');
        cart = [];
        updateCartCount();
        renderCartItems();
        document.getElementById('cartModal').classList.remove('active');
    }
});

// Плавная прокрутка для категорий
document.querySelectorAll('.categories a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('.categories a.active').classList.remove('active');
        this.classList.add('active');
    });
});
