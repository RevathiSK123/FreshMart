// Payment Processing Module

let currentStep = 1;
let orderData = {};

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!isAuthenticated()) {
        showToast('Please login to checkout', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }
    
    // Load cart summary
    loadCheckoutSummary();
    
    // Setup checkout steps
    const continueBtn = document.getElementById('continueToPayment');
    if (continueBtn) {
        continueBtn.addEventListener('click', goToPayment);
    }
    
    const processPaymentBtn = document.getElementById('processPayment');
    if (processPaymentBtn) {
        processPaymentBtn.addEventListener('click', processPayment);
    }
    
    // Setup payment method selection
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            const cardForm = document.getElementById('cardForm');
            if (cardForm) {
                cardForm.style.display = this.value === 'card' ? 'block' : 'none';
            }
        });
    });
});

function loadCheckoutSummary() {
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        setTimeout(() => {
            window.location.href = 'products.html';
        }, 1500);
        return;
    }
    
    const subtotal = getCartTotal();
    const deliveryFee = 40;
    const tax = subtotal * 0.05;
    const total = subtotal + deliveryFee + tax;
    
    // Add summary to page
    const summaryHtml = `
        <div class="order-summary" style="margin-top: 30px; padding: 20px; background: #f9f9f9; border-radius: 10px;">
            <h3 style="margin-bottom: 15px;">Order Summary</h3>
            ${cart.map(item => `
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>${item.name} x ${item.quantity} ${item.unit || ''}</span>
                    <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('')}
            <div style="border-top: 1px solid #ddd; margin: 15px 0;"></div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span>Subtotal:</span>
                <span>₹${subtotal.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span>Delivery Fee:</span>
                <span>₹${deliveryFee.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span>GST (5%):</span>
                <span>₹${tax.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2rem; margin-top: 15px; padding-top: 15px; border-top: 2px solid #ddd;">
                <span>Total:</span>
                <span>₹${total.toFixed(2)}</span>
            </div>
        </div>
    `;
    
    const checkoutForm = document.querySelector('.checkout-form');
    if (checkoutForm) {
        checkoutForm.insertAdjacentHTML('beforeend', summaryHtml);
    }
    
    orderData.total = total;
    orderData.subtotal = subtotal;
    orderData.items = cart;
}

function goToPayment() {
    // Validate shipping information
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const zip = document.getElementById('zip').value;
    
    if (!fullName || !phone || !email || !address || !city || !zip) {
        showToast('Please fill in all shipping information', 'error');
        return;
    }
    
    // Save shipping info
    orderData.shippingAddress = {
        fullName,
        phone,
        email,
        address,
        city,
        zip
    };
    
    // Update steps
    updateStep(2);
}

function processPayment() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // Validate based on payment method
    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || !expiryDate || !cvv || !cardName) {
            showToast('Please fill in all card details', 'error');
            return;
        }
        
        // Basic card validation
        if (cardNumber.replace(/\s/g, '').length < 16) {
            showToast('Invalid card number', 'error');
            return;
        }
        
        if (cvv.length < 3) {
            showToast('Invalid CVV', 'error');
            return;
        }
    }
    
    orderData.paymentMethod = paymentMethod;
    orderData.status = 'pending';
    orderData.userId = getCurrentUser().id;
    orderData.createdAt = new Date().toISOString();
    
    // Simulate payment processing
    showToast('Processing payment...', 'info');
    
    setTimeout(() => {
        // Create order
        const newOrder = createOrder(orderData);
        
        // Clear cart
        clearCart();
        
        // Show confirmation
        updateStep(3);
        displayOrderConfirmation(newOrder);
        
        showToast('Payment successful! Order placed.', 'success');
    }, 2000);
}

function updateStep(step) {
    currentStep = step;
    
    // Update step indicators
    const steps = document.querySelectorAll('.step');
    steps.forEach((stepEl, index) => {
        const stepNum = index + 1;
        if (stepNum < currentStep) {
            stepEl.classList.add('completed');
            stepEl.classList.remove('active');
        } else if (stepNum === currentStep) {
            stepEl.classList.add('active');
            stepEl.classList.remove('completed');
        } else {
            stepEl.classList.remove('active', 'completed');
        }
    });
    
    // Update forms visibility
    const shippingStep = document.getElementById('shippingStep');
    const paymentStep = document.getElementById('paymentStep');
    const confirmationStep = document.getElementById('confirmationStep');
    
    if (shippingStep) shippingStep.classList.remove('active');
    if (paymentStep) paymentStep.classList.remove('active');
    if (confirmationStep) confirmationStep.classList.remove('active');
    
    if (currentStep === 1 && shippingStep) shippingStep.classList.add('active');
    if (currentStep === 2 && paymentStep) paymentStep.classList.add('active');
    if (currentStep === 3 && confirmationStep) confirmationStep.classList.add('active');
}

function displayOrderConfirmation(order) {
    const orderDetails = document.getElementById('orderDetails');
    if (!orderDetails) return;
    
    orderDetails.innerHTML = `
        <div style="margin-top: 20px; text-align: left; background: #f5f5f5; padding: 20px; border-radius: 10px;">
            <p><strong>Order ID:</strong> #${order.id}</p>
            <p><strong>Total Amount:</strong> ₹${order.total.toFixed(2)}</p>
            <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</p>
            <p><strong>Shipping Address:</strong> ${order.shippingAddress.address}, ${order.shippingAddress.city}</p>
            <p><strong>Estimated Delivery:</strong> 2-3 business days</p>
        </div>
    `;
}

// Format card number input
document.addEventListener('DOMContentLoaded', function() {
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            if (value.length > 16) value = value.slice(0, 16);
            value = value.replace(/(\d{4})/g, '$1 ').trim();
            e.target.value = value;
        });
    }
    
    const expiryInput = document.getElementById('expiryDate');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace('/', '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 3) value = value.slice(0, 3);
            e.target.value = value;
        });
    }
});