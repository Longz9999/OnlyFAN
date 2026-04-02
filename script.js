// ========== Product Data ==========
const products = [
    {
        id: 1,
        name: "Quạt Đứng Panasonic F-409K",
        category: "standing",
        categoryLabel: "Quạt Đứng",
        price: 1290000,
        oldPrice: 1590000,
        image: "images/fan1.png",
        rating: 4.8,
        reviews: 234,
        badge: "sale",
        discount: "-19%"
    },
    {
        id: 2,
        name: "Quạt Tháp Midea FZ10-19A",
        category: "tower",
        categoryLabel: "Quạt Tháp",
        price: 2490000,
        oldPrice: 3200000,
        image: "images/fan2.png",
        rating: 4.9,
        reviews: 187,
        badge: "hot",
        discount: "-22%"
    },
    {
        id: 3,
        name: "Quạt Trần Royal RM-56",
        category: "ceiling",
        categoryLabel: "Quạt Trần",
        price: 3890000,
        oldPrice: null,
        image: "images/fan3.png",
        rating: 4.7,
        reviews: 156,
        badge: "new",
        discount: null
    },
    {
        id: 4,
        name: "Quạt Mini USB Baseus F01",
        category: "desk",
        categoryLabel: "Quạt Mini",
        price: 290000,
        oldPrice: 450000,
        image: "images/fan4.png",
        rating: 4.6,
        reviews: 412,
        badge: "sale",
        discount: "-36%"
    },
    {
        id: 5,
        name: "Quạt Treo Tường Senko W1628",
        category: "wall",
        categoryLabel: "Quạt Treo Tường",
        price: 890000,
        oldPrice: 1100000,
        image: "images/fan5.png",
        rating: 4.5,
        reviews: 98,
        badge: null,
        discount: "-19%"
    },
    {
        id: 6,
        name: "Quạt Không Cánh Dyson TP07",
        category: "bladeless",
        categoryLabel: "Quạt Không Cánh",
        price: 12900000,
        oldPrice: 15500000,
        image: "images/fan6.png",
        rating: 5.0,
        reviews: 89,
        badge: "hot",
        discount: "-17%"
    },
    {
        id: 7,
        name: "Quạt Đứng Asia D16024-DV0",
        category: "standing",
        categoryLabel: "Quạt Đứng",
        price: 690000,
        oldPrice: 850000,
        image: "images/fan1.png",
        rating: 4.4,
        reviews: 321,
        badge: null,
        discount: "-19%"
    },
    {
        id: 8,
        name: "Quạt Tháp Xiaomi Tower Fan 2",
        category: "tower",
        categoryLabel: "Quạt Tháp",
        price: 1890000,
        oldPrice: 2200000,
        image: "images/fan2.png",
        rating: 4.7,
        reviews: 276,
        badge: "new",
        discount: "-14%"
    },
    {
        id: 9,
        name: "Quạt Mini Remax F33 Kẹp Bàn",
        category: "desk",
        categoryLabel: "Quạt Mini",
        price: 199000,
        oldPrice: null,
        image: "images/fan4.png",
        rating: 4.3,
        reviews: 543,
        badge: null,
        discount: null
    }
];

// ========== State ==========
let cart = [];
let currentFilter = 'all';

// ========== DOM Elements ==========
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartCount = document.getElementById('cartCount');
const cartBody = document.getElementById('cartBody');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const toastContainer = document.getElementById('toastContainer');
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const checkoutBtn = document.getElementById('checkoutBtn');

// ========== Format Currency ==========
function formatPrice(num) {
    return num.toLocaleString('vi-VN') + '₫';
}

// ========== Stars ==========
function getStars(rating) {
    const full = Math.floor(rating);
    let stars = '★'.repeat(full);
    if (rating % 1 >= 0.5) stars += '★';
    return stars.padEnd(5, '☆');
}

// ========== Render Products ==========
function renderProducts(filter = 'all') {
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    productsGrid.innerHTML = filtered.map((product, i) => `
        <div class="product-card" style="animation-delay: ${i * 0.1}s" data-id="${product.id}">
            <div class="product-image-wrap">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `
                    <span class="product-badge badge-${product.badge}">
                        ${product.badge === 'sale' ? product.discount : product.badge === 'new' ? 'Mới' : 'Hot'}
                    </span>
                ` : ''}
                <div class="product-quick-view">
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
                        Thêm vào giỏ
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.categoryLabel}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${getStars(product.rating)}</span>
                    <span class="count">(${product.reviews})</span>
                </div>
                <div class="product-price-row">
                    <div class="product-price">
                        <span class="price-current">${formatPrice(product.price)}</span>
                        ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Thêm vào giỏ hàng">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 5v14M5 12h14"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ========== Filter ==========
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        renderProducts(currentFilter);
    });
});

// ========== Cart Functions ==========
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    updateCart();
    showToast(`✅ Đã thêm "${product.name}" vào giỏ hàng`);
    
    // Animate cart icon
    cartBtn.style.transform = 'scale(1.2)';
    setTimeout(() => cartBtn.style.transform = '', 300);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }
    updateCart();
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartItems.style.display = 'none';
        cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartItems.style.display = 'block';
        cartFooter.style.display = 'block';
        
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                        <span class="qty-value">${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Xóa">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
            </div>
        `).join('');
        
        cartTotal.textContent = formatPrice(totalPrice);
    }
    
    // Save to localStorage
    localStorage.setItem('coolbreeze_cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('coolbreeze_cart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
            updateCart();
        } catch(e) { /* ignore */ }
    }
}

// ========== Cart Modal ==========
cartBtn.addEventListener('click', () => {
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function closeCart() {
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeCart();
});

// ========== Checkout ==========
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const items = cart.map(item => `• ${item.name} x${item.qty}`).join('\n');
    
    showToast('🎉 Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại CoolBreeze');
    cart = [];
    updateCart();
    closeCart();
});

// ========== Toast ==========
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast toast-success';
    toast.innerHTML = `<span class="toast-icon">🛒</span><span>${message}</span>`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentNode) toast.remove();
    }, 3000);
}

// ========== Navbar Scroll ==========
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to top
    if (scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
    
    lastScroll = scrollY;
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== Mobile Menu ==========
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('show');
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('show');
    });
});

// ========== Active Nav Link on Scroll ==========
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollY >= top && scrollY < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ========== Contact Form ==========
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Tin nhắn đã được gửi! Chúng tôi sẽ liên hệ sớm nhất.');
    contactForm.reset();
});

// ========== Newsletter ==========
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Đăng ký thành công! Cảm ơn bạn.');
    newsletterForm.reset();
});

// ========== Scroll Animations ==========
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.feature-card, .testimonial-card, .highlight, .about-stat-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// ========== Init ==========
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    loadCart();
    initScrollAnimations();
});
