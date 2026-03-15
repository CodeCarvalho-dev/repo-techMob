// Product Data
const products = [
    {
        id: 1,
        name: "iPhone 14 Pro Max",
        brand: "apple",
        price: 4299.99,
        image: "https://images.kabum.com.br/produtos/fotos/393973/iphone-14-pro-max-512gb-preto-espacial-tela-6-7-camera-tripla-12mp-selfie-12mp-mqaf3be-a_1666098428_gg.jpg",
        description: "O mais avançado iPhone já criado"
    },
    {
        id: 2,
        name: "Samsung Galaxy S23 Ultra",
        brand: "samsung",
        price: 2799.99,
        image: "https://fujiokadistribuidor.vteximg.com.br/arquivos/ids/287369",
        description: "Câmera de 200MP e S Pen inclusa"
    },
    {
        id: 3,
        name: "Xiaomi 13 Pro",
        brand: "xiaomi",
        price: 1699.99,
        image: "https://i.zst.com.br/thumbs/12/17/17/-1110292907.jpg",
        description: "Câmera Leica e processador Snapdragon"
    },
    {
        id: 4,
        name: "iPhone 14",
        brand: "apple",
        price: 3990.99,
        image: "https://cdn.awsli.com.br/600x450/1919/1919257/produto/216462450/001-pr3jy6lvcz.jpg",
        description: "Poderoso e elegante"
    },
    {
        id: 5,
        name: "Samsung Galaxy S23",
        brand: "samsung",
        price: 2599.99,
        image: "https://samsungbrshop.vtexassets.com/arquivos/ids/222096-1200-auto?v=638310012670400000&width=1200&height=auto&aspect=true",
        description: "Compacto e poderoso"
    },
    {
        id: 6,
        name: "Xiaomi 12",
        brand: "xiaomi",
        price: 1299.99,
        image: "https://comprarevender.online/wp-content/uploads/2024/07/D_NQ_NP_701916-MLU75174252910_032024-F.jpg",
        description: "Ótimo custo-benefício"
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartCount = document.querySelector('.cart-count');
const filterButtons = document.querySelectorAll('.filter-btn');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contact-form');
const newsletterForm = document.getElementById('newsletter-form');

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    updateCartCount();
});

// Display products
function displayProducts(productsToShow) {
    productGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-brand="${product.brand}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-brand">${product.brand.toUpperCase()}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">R$ ${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `).join('');
}

// Filter products
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter products
        const filter = button.dataset.filter;
        if (filter === 'all') {
            displayProducts(products);
        } else {
            const filtered = products.filter(product => product.brand === filter);
            displayProducts(filtered);
        }
    });
});

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Animation feedback
    showNotification(`${product.name} adicionado ao carrinho!`);
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: var(--shadow);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submissions
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Mensagem enviada com sucesso!');
    contactForm.reset();
});

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Inscrição realizada com sucesso!');
    newsletterForm.reset();
});

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification {
        transition: transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// Scroll effect for header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
});