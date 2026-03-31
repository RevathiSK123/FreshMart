// Cart Management Module - With Debug Logs

console.log('cart.js loaded');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, checking authentication...');
    
    // Check if user is logged in before loading cart
    if (!isAuthenticated()) {
        console.log('User not authenticated, returning');
        return;
    }
    
    console.log('User authenticated, initializing cart...');
    updateCartCount();
    
    // Load cart items on cart page
    if (window.location.pathname.includes('cart.html')) {
        console.log('On cart page, loading cart items...');
        loadCartItems();
    }
    
    // Handle checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            console.log('Checkout button clicked');
            if (!isAuthenticated()) {
                showToast('Please login to checkout', 'error');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
                return;
            }
            
            const cart = getCart();
            if (cart.length === 0) {
                showToast('Your cart is empty!', 'error');
                return;
            }
            
            window.location.href = 'checkout.html';
        });
    }
});

function loadCartItems() {
    console.log('loadCartItems called');
    const cart = getCart();
    console.log('Cart contents:', cart);
    
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.querySelector('.cart-summary');
    
    if (!cartItemsContainer) {
        console.error('cartItems element not found');
        return;
    }
    
    if (!cart || cart.length === 0) {
        console.log('Cart is empty');
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; color: #ccc;"></i>
                <p style="margin-top: 20px; font-size: 1.2rem;">Your cart is empty</p>
                <p style="color: #666; margin-bottom: 20px;">Add some fresh groceries to get started!</p>
                <a href="products.html" class="btn btn-primary" style="margin-top: 20px;">Start Shopping</a>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    
    if (cartSummary) cartSummary.style.display = 'block';
    
    let itemsHtml = '';
    cart.forEach((item, index) => {
        const itemTotal = (item.price || 0) * (item.quantity || 0);
        itemsHtml += `
            <div class="cart-item" data-id="${item.id}" data-index="${index}">
                <div class="cart-item-image">${item.icon || '🛒'}</div>
                <div class="cart-item-info">
                    <h3>${item.name || 'Product'}</h3>
                    <div class="cart-item-price">₹${(item.price || 0).toFixed(2)} / ${item.unit || 'unit'}</div>
                    <div style="font-size: 0.85rem; color: #666; margin-top: 5px;">
                        Subtotal: ₹${itemTotal.toFixed(2)}
                    </div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-decrease" data-index="${index}">-</button>
                    <span class="quantity-value">${item.quantity || 0}</span>
                    <button class="quantity-increase" data-index="${index}">+</button>
                </div>
                <button class="cart-item-remove" data-index="${index}">
                    <i class="fas fa-trash-alt"></i> Remove
                </button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = itemsHtml;
    
    // Add event listeners
    document.querySelectorAll('.quantity-decrease').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const index = parseInt(this.getAttribute('data-index'));
            if (!isNaN(index)) updateQuantity(index, -1);
        });
    });
    
    document.querySelectorAll('.quantity-increase').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const index = parseInt(this.getAttribute('data-index'));
            if (!isNaN(index)) updateQuantity(index, 1);
        });
    });
    
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const index = parseInt(this.getAttribute('data-index'));
            if (!isNaN(index)) removeItem(index);
        });
    });
    
    updateCartSummary();
}

function updateQuantity(index, delta) {
    console.log('updateQuantity called', index, delta);
    const cart = getCart();
    if (cart[index]) {
        const newQuantity = (cart[index].quantity || 0) + delta;
        if (newQuantity > 0) {
            cart[index].quantity = newQuantity;
            saveCart(cart);
            loadCartItems();
        } else {
            removeItem(index);
        }
    }
}

function removeItem(index) {
    console.log('removeItem called', index);
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    loadCartItems();
    updateCartCount();
    showToast('Item removed from cart', 'info');
}

function updateCartSummary() {
    console.log('updateCartSummary called');
    const cart = getCart();
    
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += (item.price || 0) * (item.quantity || 0);
    });
    
    const deliveryFee = 40;
    const tax = subtotal * 0.05;
    const total = subtotal + deliveryFee + tax;
    
    console.log('Totals:', { subtotal, deliveryFee, tax, total });
    
    const subtotalElem = document.getElementById('subtotal');
    const deliveryElem = document.getElementById('deliveryFee');
    const taxElem = document.getElementById('tax');
    const totalElem = document.getElementById('totalAmount');
    
    if (subtotalElem) subtotalElem.textContent = `₹${subtotal.toFixed(2)}`;
    if (deliveryElem) deliveryElem.textContent = `₹${deliveryFee.toFixed(2)}`;
    if (taxElem) taxElem.textContent = `₹${tax.toFixed(2)}`;
    if (totalElem) totalElem.textContent = `₹${total.toFixed(2)}`;
    
    updateCartCount();
}

function addToCartHandler(productId) {
    console.log('addToCartHandler called', productId);
    const product = products.find(p => p.id === productId);
    if (!product) {
        showToast('Product not found!', 'error');
        return;
    }
    
    if (product.stock <= 0) {
        showToast('Sorry, this product is out of stock!', 'error');
        return;
    }
    
    const success = addToCart(productId);
    if (success) {
        showToast(`${product.name} added to cart!`, 'success');
        updateCartCount();
    } else {
        showToast('Failed to add item to cart', 'error');
    }
}

function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    const colors = {
        'success': '#4CAF50',
        'error': '#ff4444',
        'info': '#2196F3'
    };
    
    toast.style.background = colors[type] || '#333';
    toast.style.color = 'white';
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '8px';
    toast.style.zIndex = '9999';
    toast.style.fontWeight = '500';
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2500);
}