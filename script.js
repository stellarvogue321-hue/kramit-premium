// Product Database
const products = [
    // T-Shirts
    {
        id: 1,
        name: 'Classic Black T-Shirt',
        category: 'tshirts',
        price: 29.99,
        emoji: '👕',
        description: 'Premium 100% cotton black t-shirt, perfect for everyday wear',
        rating: 4.5
    },
    {
        id: 2,
        name: 'White Premium T-Shirt',
        category: 'tshirts',
        price: 32.99,
        emoji: '👕',
        description: 'Soft and comfortable white t-shirt made from premium fabric',
        rating: 4.7
    },
    {
        id: 3,
        name: 'Graphic T-Shirt',
        category: 'tshirts',
        price: 34.99,
        emoji: '👕',
        description: 'Stylish graphic design t-shirt with modern aesthetic',
        rating: 4.3
    },
    
    // Shirts
    {
        id: 4,
        name: 'Blue Casual Shirt',
        category: 'shirts',
        price: 49.99,
        emoji: '👔',
        description: 'Versatile blue casual shirt, ideal for work or weekend',
        rating: 4.6
    },
    {
        id: 5,
        name: 'White Formal Shirt',
        category: 'shirts',
        price: 59.99,
        emoji: '👔',
        description: 'Premium formal white shirt, perfect for business occasions',
        rating: 4.8
    },
    {
        id: 6,
        name: 'Striped Linen Shirt',
        category: 'shirts',
        price: 54.99,
        emoji: '👔',
        description: 'Breathable striped linen shirt for summer style',
        rating: 4.4
    },
    
    // Jeans
    {
        id: 7,
        name: 'Classic Blue Jeans',
        category: 'jeans',
        price: 69.99,
        emoji: '👖',
        description: 'Timeless classic blue denim jeans, comfortable fit',
        rating: 4.7
    },
    {
        id: 8,
        name: 'Black Slim Fit Jeans',
        category: 'jeans',
        price: 74.99,
        emoji: '👖',
        description: 'Modern black slim fit jeans for a sleek look',
        rating: 4.6
    },
    {
        id: 9,
        name: 'Distressed Jeans',
        category: 'jeans',
        price: 79.99,
        emoji: '👖',
        description: 'Trendy distressed jeans with a edgy aesthetic',
        rating: 4.5
    },
    
    // Jackets
    {
        id: 10,
        name: 'Black Leather Jacket',
        category: 'jackets',
        price: 129.99,
        emoji: '🧥',
        description: 'Premium leather jacket, timeless classic piece',
        rating: 4.8
    },
    {
        id: 11,
        name: 'Denim Jacket',
        category: 'jackets',
        price: 89.99,
        emoji: '🧥',
        description: 'Versatile denim jacket, perfect layering piece',
        rating: 4.6
    },
    {
        id: 12,
        name: 'Bomber Jacket',
        category: 'jackets',
        price: 99.99,
        emoji: '🧥',
        description: 'Stylish bomber jacket with modern design',
        rating: 4.7
    }
];

let cart = [];
let currentFilter = 'all';
let currentPriceFilter = 'all';

// Initialize the page
window.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    loadCart();
});

// Display products
function displayProducts(productsToShow) {
    const productsSection = document.querySelector('.products');
    
    if (productsToShow.length === 0) {
        productsSection.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.2em;">No products found</p>';
        return;
    }
    
    productsSection.innerHTML = productsToShow.map(product => `
        <div class="product">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">⭐ ${product.rating}/5</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Filter by category
function filterCategory(category) {
    currentFilter = category;
    applyFilters();
}

// Filter by price
function filterByPrice() {
    currentPriceFilter = document.getElementById('priceFilter').value;
    applyFilters();
}

// Apply all filters
function applyFilters() {
    let filtered = products;
    
    // Category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    
    // Price filter
    if (currentPriceFilter !== 'all') {
        filtered = filtered.filter(p => {
            if (currentPriceFilter === '0-50') return p.price <= 50;
            if (currentPriceFilter === '50-100') return p.price > 50 && p.price <= 100;
            if (currentPriceFilter === '100-200') return p.price > 100 && p.price <= 200;
            if (currentPriceFilter === '200+') return p.price > 200;
            return true;
        });
    }
    
    displayProducts(filtered);
}

// Search functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchBar = document.getElementById('searchBar');
    if (searchBar) {
        searchBar.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );
            displayProducts(filtered);
        });
    }
});

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

// Toggle cart
function toggleCart() {
    const cartSidebar = document.getElementById('cart');
    cartSidebar.classList.toggle('active');
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartUI();
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your purchase!\n\nTotal: $${total.toFixed(2)}\n\nOrder placed successfully. You will receive a confirmation email shortly.`);
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

// Local storage functions
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 1000;
        font-weight: 600;
        animation: slideIn 0.3s ease-in-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);