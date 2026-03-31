// Main Application Entry Point

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication on page load
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const publicPages = ['login.html'];
    
    if (!publicPages.includes(currentPage) && !isAuthenticated()) {
        // Store the current page to redirect back after login
        sessionStorage.setItem('redirectAfterLogin', currentPage);
        window.location.href = 'login.html';
        return;
    }
    
    // Initialize cart display
    updateCartCount();
    
    // Add event listener for any "Add to Cart" buttons that might be dynamically loaded
    document.addEventListener('click', function(e) {
        if (e.target.classList && e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id') || e.target.closest('.add-to-cart')?.getAttribute('data-id'));
            if (productId && isAuthenticated()) {
                addToCartHandler(productId);
            } else if (!isAuthenticated()) {
                showToast('Please login to add items to cart', 'error');
                setTimeout(() => {
                    sessionStorage.setItem('redirectAfterLogin', window.location.pathname);
                    window.location.href = 'login.html';
                }, 1500);
            }
        }
    });
});

// Global function to check authentication before adding to cart
window.checkAuthAndAddToCart = function(productId) {
    if (!isAuthenticated()) {
        showToast('Please login to add items to cart', 'error');
        setTimeout(() => {
            sessionStorage.setItem('redirectAfterLogin', window.location.pathname);
            window.location.href = 'login.html';
        }, 1500);
        return false;
    }
    addToCartHandler(productId);
    return true;
};