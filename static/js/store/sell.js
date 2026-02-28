// ==================== POS/SELL PAGE - CART FUNCTIONALITY ====================
// Handles: Product selection, cart management, discounts, totals, checkout

// Global cart state
let cart = [];
let currentDiscount = 0;
const TAX_RATE = 0.12; // 12% VAT

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadProducts();
});

// ==================== EVENT LISTENERS ====================
function initializeEventListeners() {
    // Product search
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }

    // Clear cart button
    const clearCartBtn = document.getElementById('clearCart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }

    // Discount buttons
    const discountBtns = document.querySelectorAll('.discount-btn');
    discountBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            discountBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentDiscount = parseFloat(this.dataset.discount) || 0;
            updateTotals();
        });
    });

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }

    // Product cards click event (delegated)
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
        productsGrid.addEventListener('click', function(e) {
            const productCard = e.target.closest('.product-card');
            if (productCard && !productCard.classList.contains('out-of-stock')) {
                addToCart(productCard);
            }
        });
    }
}

// ==================== LOAD PRODUCTS ====================
function loadProducts() {
    // Products are already in HTML, but you can load from API here
    // Example: fetch('/api/products/').then(data => renderProducts(data))
    console.log('Products loaded from HTML');
}

// ==================== FILTER PRODUCTS ====================
function filterProducts() {
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const productCategory = card.dataset.category ? card.dataset.category.toLowerCase() : '';
        
        const matchesSearch = name.includes(searchTerm);
        const matchesCategory = !category || productCategory === category;

        if (matchesSearch && matchesCategory) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==================== ADD TO CART ====================
function addToCart(productCard) {
    const productId = productCard.dataset.id;
    const productName = productCard.dataset.name;
    const productPrice = parseFloat(productCard.dataset.price);
    const productStock = parseInt(productCard.dataset.stock);

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // Check stock availability
        if (existingItem.quantity >= productStock) {
            showToast('Maximum stock reached!', 'warning');
            return;
        }
        existingItem.quantity++;
    } else {
        // Add new item to cart
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1,
            stock: productStock
        });
    }

    renderCart();
    updateTotals();
    showToast(`${productName} added to cart`, 'success');
}

// ==================== RENDER CART ====================
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <p>Your cart is empty</p>
                <p class="empty-subtitle">Click on products to add them</p>
            </div>
        `;
        cartCount.textContent = '0 items';
        checkoutBtn.disabled = true;
        return;
    }

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = `${totalItems} item${totalItems > 1 ? 's' : ''}`;
    checkoutBtn.disabled = false;

    // Render cart items
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-icon">
                <i class="fas fa-box"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₱${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn decrease" onclick="updateQuantity('${item.id}', -1)">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn increase" onclick="updateQuantity('${item.id}', 1)">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ==================== UPDATE QUANTITY ====================
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    
    if (!item) return;

    const newQuantity = item.quantity + change;

    // Validation
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    if (newQuantity > item.stock) {
        showToast('Maximum stock reached!', 'warning');
        return;
    }

    item.quantity = newQuantity;
    renderCart();
    updateTotals();
}

// ==================== REMOVE FROM CART ====================
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(i => i.id === productId);
    
    if (itemIndex > -1) {
        const itemName = cart[itemIndex].name;
        cart.splice(itemIndex, 1);
        renderCart();
        updateTotals();
        showToast(`${itemName} removed from cart`, 'info');
    }
}

// ==================== CLEAR CART ====================
function clearCart() {
    if (cart.length === 0) return;

    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        currentDiscount = 0;
        
        // Reset discount buttons
        document.querySelectorAll('.discount-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.discount === '0') {
                btn.classList.add('active');
            }
        });

        renderCart();
        updateTotals();
        showToast('Cart cleared', 'info');
    }
}

// ==================== UPDATE TOTALS ====================
function updateTotals() {
    // Calculate subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Calculate discount
    const discountAmount = subtotal * (currentDiscount / 100);

    // Calculate subtotal after discount
    const subtotalAfterDiscount = subtotal - discountAmount;

    // Calculate tax
    const taxAmount = subtotalAfterDiscount * TAX_RATE;

    // Calculate final total
    const total = subtotalAfterDiscount + taxAmount;

    // Update display
    document.getElementById('subtotal').textContent = `₱${subtotal.toFixed(2)}`;
    document.getElementById('discountPercent').textContent = currentDiscount.toFixed(0);
    document.getElementById('discountAmount').textContent = `-₱${discountAmount.toFixed(2)}`;
    document.getElementById('taxAmount').textContent = `₱${taxAmount.toFixed(2)}`;
    document.getElementById('totalAmount').textContent = `₱${total.toFixed(2)}`;
}

// ==================== CHECKOUT ====================
function checkout() {
    if (cart.length === 0) {
        showToast('Cart is empty!', 'error');
        return;
    }

    // Get totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = subtotal * (currentDiscount / 100);
    const subtotalAfterDiscount = subtotal - discountAmount;
    const taxAmount = subtotalAfterDiscount * TAX_RATE;
    const total = subtotalAfterDiscount + taxAmount;

    // Prepare sale data
    const saleData = {
        items: cart,
        subtotal: subtotal,
        discount_percent: currentDiscount,
        discount_amount: discountAmount,
        tax_amount: taxAmount,
        total: total,
        timestamp: new Date().toISOString()
    };

    // Disable button
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.disabled = true;
    checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    // Send to backend (AJAX)
    // For now, simulate with timeout
    setTimeout(() => {
        console.log('Sale data:', saleData);
        
        // In real implementation, send via AJAX:
        // fetch('/api/sales/create/', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //         'X-CSRFToken': getCookie('csrftoken')
        //     },
        //     body: JSON.stringify(saleData)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         showReceipt(data.sale_id);
        //     }
        // });

        // For demo: show success and reset
        showToast('Sale completed successfully!', 'success');
        
        // Reset cart
        cart = [];
        currentDiscount = 0;
        renderCart();
        updateTotals();

        // Reset button
        checkoutBtn.disabled = false;
        checkoutBtn.innerHTML = '<i class="fas fa-check-circle"></i> Complete Sale';

        // Reset discount buttons
        document.querySelectorAll('.discount-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.discount === '0') {
                btn.classList.add('active');
            }
        });

    }, 1000);
}

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'info') {
    // Check if toast container exists
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            z-index: 10000;
        `;
        document.body.appendChild(toastContainer);
    }

    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        margin-bottom: 0.5rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-width: 250px;
        animation: slideInRight 0.3s ease;
        border-left: 4px solid;
    `;

    // Icon and colors based on type
    let icon, borderColor;
    switch(type) {
        case 'success':
            icon = 'check-circle';
            borderColor = '#10b981';
            break;
        case 'error':
            icon = 'exclamation-circle';
            borderColor = '#ef4444';
            break;
        case 'warning':
            icon = 'exclamation-triangle';
            borderColor = '#f59e0b';
            break;
        default:
            icon = 'info-circle';
            borderColor = '#3b82f6';
    }

    toast.style.borderLeftColor = borderColor;
    toast.innerHTML = `
        <i class="fas fa-${icon}" style="color: ${borderColor}; font-size: 1.25rem;"></i>
        <span style="font-weight: 500;">${message}</span>
    `;
    toast.style.color = borderColor;

    toastContainer.appendChild(toast);

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== HELPER FUNCTIONS ====================

// Get CSRF token for Django
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// Add animation styles (only if not already added)
// if (!document.getElementById('pos-animations')) {
//     const animationStyles = document.createElement('style');
//     animationStyles.id = 'pos-animations';
//     animationStyles.textContent = `
//         @keyframes slideInRight {
//             from {
//                 opacity: 0;
//                 transform: translateX(100px);
//             }
//             to {
//                 opacity: 1;
//                 transform: translateX(0);
//             }
//         }

//         @keyframes slideOutRight {
//             from {
//                 opacity: 1;
//                 transform: translateX(0);
//             }
//             to {
//                 opacity: 0;
//                 transform: translateX(100px);
//             }
//         }
//     `;
//     document.head.appendChild(animationStyles);
// }

console.log('POS System initialized!');