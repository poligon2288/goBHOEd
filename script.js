// ТОВАРЫ (РЕАЛЬНЫЕ ДАННЫЕ)
const products = [
    // ИГРОВЫЕ
    {
        id: 1,
        name: "CyberBeast X9",
        category: "gaming",
        price: 349990,
        specs: {
            cpu: "i9-14900K",
            ram: "64GB DDR5",
            gpu: "RTX 4090"
        },
        badge: "ТОП",
        image: "https://imgplaceholder.com/300x200/1a1a2e/00ff88?text=RTX+4090+GAMING",
        description: "Максимальная производительность для игр в 4K"
    },
    {
        id: 2,
        name: "CyberStorm R8",
        category: "gaming",
        price: 289990,
        specs: {
            cpu: "Ryzen 9 7950X",
            ram: "32GB DDR5",
            gpu: "RTX 4080"
        },
        badge: "ХИТ",
        image: "https://imgplaceholder.com/300x200/16213e/ff00ff?text=RTX+4080+GAMING",
        description: "Идеальный выбор для киберспорта"
    },
    {
        id: 3,
        name: "CyberFury G5",
        category: "gaming",
        price: 189990,
        specs: {
            cpu: "i7-13700K",
            ram: "32GB DDR5",
            gpu: "RTX 4070 Ti"
        },
        badge: "ПОПУЛЯРНЫЙ",
        image: "https://imgplaceholder.com/300x200/0f3460/ff6600?text=RTX+4070+GAMING",
        description: "Оптимальный выбор для стримов"
    },
    {
        id: 4,
        name: "CyberSpeed S5",
        category: "gaming",
        price: 159990,
        specs: {
            cpu: "i5-13600K",
            ram: "16GB DDR5",
            gpu: "RTX 4060 Ti"
        },
        badge: null,
        image: "https://imgplaceholder.com/300x200/1a1a2e/00ccff?text=RTX+4060+GAMING",
        description: "Отличный стартовый игровой ПК"
    },

    // РАБОЧИЕ СТАНЦИИ
    {
        id: 5,
        name: "ProRender W7",
        category: "work",
        price: 599990,
        specs: {
            cpu: "Threadripper 7970X",
            ram: "128GB DDR5",
            gpu: "RTX A6000"
        },
        badge: "PRO",
        image: "https://imgplaceholder.com/300x200/0f3460/00ffff?text=WORKSTATION+PRO",
        description: "Для профессионального рендеринга"
    },
    {
        id: 6,
        name: "Mac Studio M2 Ultra",
        category: "work",
        price: 429990,
        specs: {
            cpu: "M2 Ultra",
            ram: "96GB Unified",
            gpu: "76-core GPU"
        },
        badge: "APPLE",
        image: "https://imgplaceholder.com/300x200/2d2d2d/ffffff?text=MAC+STUDIO",
        description: "Для видео- и фотомонтажа"
    },
    {
        id: 7,
        name: "WorkStation W5",
        category: "work",
        price: 359990,
        specs: {
            cpu: "i9-14900K",
            ram: "64GB DDR5",
            gpu: "RTX 4080"
        },
        badge: null,
        image: "https://imgplaceholder.com/300x200/16213e/00ff88?text=WORKSTATION",
        description: "Универсальная рабочая станция"
    },
    {
        id: 8,
        name: "RenderNode R9",
        category: "work",
        price: 789990,
        specs: {
            cpu: "Threadripper 7980X",
            ram: "256GB DDR5",
            gpu: "2x RTX 4090"
        },
        badge: "УЛЬТРА",
        image: "https://imgplaceholder.com/300x200/0a0a0f/ff00ff?text=DUAL+4090",
        description: "Максимальная мощность для 3D"
    },

    // БЮДЖЕТНЫЕ
    {
        id: 9,
        name: "CyberStart S3",
        category: "budget",
        price: 89990,
        specs: {
            cpu: "i5-13400F",
            ram: "16GB DDR4",
            gpu: "RTX 3060"
        },
        badge: "ВЫГОДА",
        image: "https://imgplaceholder.com/300x200/1a1a2e/ffff00?text=BUDGET+PC",
        description: "Лучший выбор для начала"
    },
    {
        id: 10,
        name: "OfficeMaster M1",
        category: "budget",
        price: 59990,
        specs: {
            cpu: "Ryzen 5 5600G",
            ram: "16GB DDR4",
            gpu: "Vega 7"
        },
        badge: "ОФИС",
        image: "https://imgplaceholder.com/300x200/16213e/00ccff?text=OFFICE+PC",
        description: "Для работы и учебы"
    },
    {
        id: 11,
        name: "CyberLite L2",
        category: "budget",
        price: 45990,
        specs: {
            cpu: "i3-13100",
            ram: "8GB DDR4",
            gpu: "UHD 730"
        },
        badge: null,
        image: "https://imgplaceholder.com/300x200/0f3460/ffffff?text=HOME+PC",
        description: "Для дома и серфинга"
    },
    {
        id: 12,
        name: "GameStart G1",
        category: "budget",
        price: 74990,
        specs: {
            cpu: "Ryzen 5 5500",
            ram: "16GB DDR4",
            gpu: "RX 6600"
        },
        badge: "ИГРОВОЙ",
        image: "https://imgplaceholder.com/300x200/1a1a2e/ff6600?text=BUDGET+GAMING",
        description: "Бюджетный игровой ПК"
    }
];

// СОСТОЯНИЕ
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM ЭЛЕМЕНТЫ
const productsGrid = document.getElementById('productsGrid');
const gamingGrid = document.getElementById('gamingGrid');
const workstationsGrid = document.getElementById('workstationsGrid');
const tabButtons = document.querySelectorAll('.tab-btn');
const searchIcon = document.getElementById('searchIcon');
const cartIcon = document.getElementById('cartIcon');
const userIcon = document.getElementById('userIcon');
const searchModal = document.getElementById('searchModal');
const cartModal = document.getElementById('cartModal');
const closeSearch = document.getElementById('closeSearch');
const closeCart = document.getElementById('closeCart');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');
const contactForm = document.getElementById('contactForm');
const subscribeForm = document.getElementById('subscribeForm');
const navLinks = document.querySelectorAll('.nav-links a');
const mobileMenu = document.querySelector('.mobile-menu');

// ИНИЦИАЛИЗАЦИЯ
document.addEventListener('DOMContentLoaded', () => {
    renderAllProducts();
    updateCart();
    setupEventListeners();
});

// ОТОБРАЖЕНИЕ ТОВАРОВ
function renderAllProducts() {
    // Все товары
    if (productsGrid) {
        productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
    }
    
    // Игровые
    if (gamingGrid) {
        const gamingProducts = products.filter(p => p.category === 'gaming');
        gamingGrid.innerHTML = gamingProducts.map(product => createProductCard(product)).join('');
    }
    
    // Рабочие
    if (workstationsGrid) {
        const workProducts = products.filter(p => p.category === 'work');
        workstationsGrid.innerHTML = workProducts.map(product => createProductCard(product)).join('');
    }
}

function createProductCard(product) {
    return `
        <div class="product-card" data-category="${product.category}">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="specs">
                <span><i class="fas fa-microchip"></i> ${product.specs.cpu}</span>
                <span><i class="fas fa-memory"></i> ${product.specs.ram}</span>
                <span><i class="fas fa-tachometer-alt"></i> ${product.specs.gpu}</span>
            </div>
            <div class="product-footer">
                <span class="price">${formatPrice(product.price)}</span>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    В корзину
                </button>
            </div>
        </div>
    `;
}

// ФОРМАТ ЦЕНЫ
function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}

// РАБОТА С ВКЛАДКАМИ
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Убираем активный класс у всех
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // Добавляем активный класс нажатой кнопке
        button.classList.add('active');
        
        const category = button.dataset.category;
        filterProducts(category);
    });
});

function filterProducts(category) {
    if (!productsGrid) return;
    
    if (category === 'all') {
        productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
    } else {
        const filtered = products.filter(product => product.category === category);
        productsGrid.innerHTML = filtered.map(product => createProductCard(product)).join('');
    }
}

// РАБОТА С КОРЗИНОЙ
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    saveCart();
    showNotification(`${product.name} добавлен в корзину`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCart();
}

function updateCart() {
    // Обновляем отображение корзины
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #b0b0b0;">Корзина пуста</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">${formatPrice(item.price)} x ${item.quantity}</div>
                    </div>
                    <i class="fas fa-times cart-item-remove" onclick="removeFromCart(${item.id})"></i>
                </div>
            `).join('');
        }
    }
    
    // Обновляем общую сумму
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = formatPrice(total);
    }
    
    // Обновляем счетчик
    if (cartCount) {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = count;
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ПОИСК
searchIcon.addEventListener('click', () => {
    searchModal.classList.add('active');
});

closeSearch.addEventListener('click', () => {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
});

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        Object.values(product.specs).some(spec => 
            spec.toLowerCase().includes(query)
        )
    );
    
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="text-align: center;">Ничего не найдено</p>';
    } else {
        searchResults.innerHTML = results.map(product => `
            <div class="search-item" onclick="addToCart(${product.id}); searchModal.classList.remove('active');">
                <h4>${product.name}</h4>
                <p style="color: #b0b0b0; margin: 5px 0;">${product.description}</p>
                <span class="price">${formatPrice(product.price)}</span>
            </div>
        `).join('');
    }
});

// КОРЗИНА (открытие/закрытие)
cartIcon.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// ОФОРМЛЕНИЕ ЗАКАЗА
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Корзина пуста', 'error');
        return;
    }
    
    showNotification('Заказ оформлен! Скоро мы свяжемся с вами.');
    cart = [];
    updateCart();
    saveCart();
    cartModal.classList.remove('active');
});

// ФОРМЫ
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Спасибо! Мы свяжемся с вами в ближайшее время.');
    contactForm.reset();
});

subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Спасибо за подписку!');
    subscribeForm.reset();
});

// НАВИГАЦИЯ
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Убираем активный класс у всех
        navLinks.forEach(l => l.classList.remove('active'));
        // Добавляем активный класс текущей ссылке
        link.classList.add('active');
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ПОДСВЕТКА НАВИГАЦИИ ПРИ СКРОЛЛЕ
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// УВЕДОМЛЕНИЯ
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.borderLeftColor = type === 'success' ? '#00ff88' : '#ff4444';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// МОБИЛЬНОЕ МЕНЮ
mobileMenu.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// ЗАКРЫТИЕ МОДАЛЬНЫХ ОКОН ПО КЛИКУ ВНЕ
window.addEventListener('click', (e) => {
    if (e.target === searchModal) {
        searchModal.classList.remove('active');
    }
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// ПОЛЬЗОВАТЕЛЬ
userIcon.addEventListener('click', () => {
    showNotification('Вход в личный кабинет');
});

// ЭКСПОРТ ФУНКЦИЙ
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
