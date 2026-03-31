// Authentication Module

document.addEventListener('DOMContentLoaded', function() {
    // Check if current page requires authentication
    checkAuthAndRedirect();
    
    // Handle login form if on login page
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Handle signup form if on login page
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Handle tab switching on login page
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchAuthTab(tab);
        });
    });
    
    // Update UI for authenticated user
    updateAuthUI();
    
    // Handle logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Handle user menu dropdown
    const userMenuBtn = document.getElementById('userMenuBtn');
    if (userMenuBtn) {
        userMenuBtn.addEventListener('click', toggleUserDropdown);
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('userDropdown');
        const userBtn = document.getElementById('userMenuBtn');
        if (dropdown && userBtn && !userBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });
});

// Check authentication and redirect accordingly
function checkAuthAndRedirect() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const isLoggedIn = isAuthenticated();
    const publicPages = ['login.html', 'signup.html'];
    const isPublicPage = publicPages.includes(currentPage);
    
    // If not logged in and trying to access protected page
    if (!isLoggedIn && !isPublicPage && currentPage !== 'login.html') {
        // Store the attempted page to redirect after login
        sessionStorage.setItem('redirectAfterLogin', currentPage);
        window.location.href = 'login.html';
        return false;
    }
    
    // If logged in and trying to access login page, redirect to home
    if (isLoggedIn && currentPage === 'login.html') {
        const user = getCurrentUser();
        if (user && user.type === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
        return false;
    }
    
    return true;
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        showToast('Login successful! Welcome back!', 'success');
        
        // Check if there was a redirect target
        const redirectTo = sessionStorage.getItem('redirectAfterLogin');
        sessionStorage.removeItem('redirectAfterLogin');
        
        // Redirect based on user type or stored redirect
        if (redirectTo && redirectTo !== 'login.html') {
            window.location.href = redirectTo;
        } else if (user.type === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    } else {
        showToast('Invalid email or password', 'error');
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const userType = document.getElementById('userType').value;
    
    // Validation
    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showToast('Email already registered', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        password: password,
        type: userType,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    showToast('Account created successfully! Please login.', 'success');
    
    // Switch to login tab and clear form
    switchAuthTab('login');
    document.getElementById('signupForm').reset();
    
    // Pre-fill email for convenience
    document.getElementById('loginEmail').value = email;
}

function handleLogout(e) {
    e.preventDefault();
    setCurrentUser(null);
    clearCart();
    showToast('Logged out successfully', 'success');
    
    // Clear any stored redirect
    sessionStorage.removeItem('redirectAfterLogin');
    
    // Redirect to login page
    window.location.href = 'login.html';
}

function updateAuthUI() {
    const user = getCurrentUser();
    const userNameDisplay = document.getElementById('userNameDisplay');
    const cartCountElements = document.querySelectorAll('.cart-count');
    
    if (user) {
        if (userNameDisplay) {
            userNameDisplay.textContent = user.name.split(' ')[0];
        }
        
        // Show admin panel link if admin
        if (user.type === 'admin') {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu && !document.querySelector('.admin-link')) {
                const adminLink = document.createElement('a');
                adminLink.href = 'admin.html';
                adminLink.className = 'admin-link';
                adminLink.innerHTML = '<i class="fas fa-cog"></i> Admin';
                navMenu.insertBefore(adminLink, navMenu.querySelector('.cart-link'));
            }
        }
    } else {
        if (userNameDisplay) {
            userNameDisplay.textContent = 'Account';
        }
    }
    
    updateCartCount();
}

function switchAuthTab(tab) {
    const tabs = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(btn => {
        if (btn.dataset.tab === tab) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    forms.forEach(form => {
        if (form.id === `${tab}Form`) {
            form.classList.add('active');
        } else {
            form.classList.remove('active');
        }
    });
}

function toggleUserDropdown(e) {
    e.stopPropagation();
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

function showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // Style based on type
    if (type === 'error') {
        toast.style.background = '#ff4444';
    } else if (type === 'success') {
        toast.style.background = '#4CAF50';
    }
    
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Check if user is admin and protect admin routes
function protectAdminRoute() {
    const user = getCurrentUser();
    if (!user) {
        sessionStorage.setItem('redirectAfterLogin', 'admin.html');
        window.location.href = 'login.html';
        return false;
    }
    if (user.type !== 'admin') {
        showToast('Access denied. Admin privileges required.', 'error');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Call this on admin page
if (window.location.pathname.includes('admin.html')) {
    protectAdminRoute();
}