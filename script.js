// Cart Logic
let cart = JSON.parse(localStorage.getItem('hayaCart')) || [];

// DOM Elements
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

// Update UI on load
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});

// Add to Cart
function addToCart(name, price, btn) {
    let image = 'https://via.placeholder.com/60'; // Default

    if (typeof btn === 'string') {
        image = btn;
    } else if (btn && btn.closest) {
        const card = btn.closest('.product-card');
        const imgEl = card.querySelector('img');
        if (imgEl) image = imgEl.src;
    }

    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    saveCart();
    updateCartUI();
    openCart();
}

// Buy Now (Direct Checkout)
function buyNow(name) {
    // Open the existing order modal
    openModal(name);
}

// Remove from Cart
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    updateCartUI();
}

// Update Quantity
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Save to LocalStorage
function saveCart() {
    localStorage.setItem('hayaCart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:var(--text-muted); margin-top:2rem;">Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rs. ${item.price}</p>
                    <div class="cart-controls">
                        <button onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                </div>
                <i class="fas fa-trash trash-icon" onclick="removeFromCart('${item.name}')"></i>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    if (cartCount) cartCount.innerText = count;
    if (cartTotal) cartTotal.innerText = 'Rs. ' + total;
}

// Toggle Cart Drawer
function openCart() {
    if (cartDrawer) cartDrawer.classList.add('active');
}

function closeCart() {
    if (cartDrawer) cartDrawer.classList.remove('active');
}

// Mock Prices (Since we didn't have them in HTML, I'll map them here or pass them)
// For simplicity, I'll modify the HTML calls to pass a price.
// Defaulting to 0 if not passed.
