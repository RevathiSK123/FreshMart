// Admin Panel Module - Complete with working logout

document.addEventListener('DOMContentLoaded', function() {
    // Check admin authentication
    if (!protectAdminRoute()) return;
    
    // Load admin sections
    loadDashboard();
    loadProductsTable();
    loadOrdersTable();
    loadUsersTable();
    
    // Setup navigation
    const navLinks = document.querySelectorAll('.admin-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            if (section) {
                showSection(section);
                
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
    
    // FIXED: Logout button functionality
    const logoutBtn = document.getElementById('logoutAdminBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleAdminLogout();
        });
    }
    
    // Setup product modal
    const addProductBtn = document.getElementById('addProductBtn');
    const modal = document.getElementById('productModal');
    const closeBtn = document.querySelector('.close');
    const productForm = document.getElementById('productForm');
    
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            document.getElementById('modalTitle').textContent = 'Add Product';
            document.getElementById('productForm').reset();
            document.getElementById('productId').value = '';
            modal.style.display = 'block';
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    if (productForm) {
        productForm.addEventListener('submit', saveProduct);
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Function to handle admin logout
function handleAdminLogout() {
    // Clear user session
    localStorage.removeItem('freshmart_user');
    
    // Clear cart
    localStorage.removeItem('freshmart_cart');
    
    // Clear any stored redirect
    sessionStorage.removeItem('redirectAfterLogin');
    
    // Show logout message
    showToast('Logged out successfully', 'success');
    
    // Redirect to login page after short delay
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 500);
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const activeSection = document.getElementById(`${sectionId}Section`);
    if (activeSection) {
        activeSection.classList.add('active');
    }
    
    // Reload data for the section
    switch(sectionId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'products':
            loadProductsTable();
            break;
        case 'orders':
            loadOrdersTable();
            break;
        case 'users':
            loadUsersTable();
            break;
    }
}

function loadDashboard() {
    const totalOrdersElem = document.getElementById('totalOrders');
    const totalRevenueElem = document.getElementById('totalRevenue');
    const totalCustomersElem = document.getElementById('totalCustomers');
    const totalProductsElem = document.getElementById('totalProducts');
    
    if (totalOrdersElem) {
        totalOrdersElem.textContent = orders.length;
    }
    
    if (totalRevenueElem) {
        const revenue = orders.reduce((sum, order) => sum + order.total, 0);
        totalRevenueElem.textContent = `₹${revenue.toFixed(2)}`;
    }
    
    if (totalCustomersElem) {
        const customers = users.filter(u => u.type === 'customer').length;
        totalCustomersElem.textContent = customers;
    }
    
    if (totalProductsElem) {
        totalProductsElem.textContent = products.length;
    }
    
    // Load recent orders
    const recentOrdersList = document.getElementById('recentOrdersList');
    if (recentOrdersList) {
        const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
        recentOrdersList.innerHTML = `
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${recentOrders.map(order => `
                        <tr>
                            <td>#${order.id}</td>
                            <td>${order.userName || getCustomerName(order.userId)}</td>
                            <td>₹${order.total.toFixed(2)}</td>
                            <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
                            <td>${new Date(order.createdAt).toLocaleDateString()}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
}

function getCustomerName(userId) {
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Guest';
}

function loadProductsTable() {
    const productsTable = document.getElementById('productsTable');
    if (!productsTable) return;
    
    productsTable.innerHTML = `
        <div class="table-responsive">
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Icon</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price (₹)</th>
                        <th>Stock</th>
                        <th>Unit</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(product => `
                        <tr>
                            <td>${product.id}</td>
                            <td style="font-size: 1.5rem;">${product.icon}</td>
                            <td>${product.name}</td>
                            <td>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</td>
                            <td>₹${product.price.toFixed(2)}</td>
                            <td>${product.stock}</td>
                            <td>${product.unit || 'unit'}</td>
                            <td class="action-buttons">
                                <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
                                <button class="delete-btn" onclick="deleteProductHandler(${product.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function loadOrdersTable() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;
    
    // Sort orders by date (newest first)
    const sortedOrders = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    ordersList.innerHTML = `
        <div class="table-responsive">
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Items</th>
                        <th>Total (₹)</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedOrders.map(order => {
                        return `
                            <tr>
                                <td>#${order.id}</td>
                                <td><strong>${order.userName || getCustomerName(order.userId)}</strong></td>
                                <td>${order.shippingAddress?.phone || 'N/A'}</td>
                                <td>${order.items ? order.items.length : 0} items</td>
                                <td>₹${(order.total || 0).toFixed(2)}</td>
                                <td>
                                    <select onchange="updateOrderStatusHandler(${order.id}, this.value)" class="status-select">
                                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>⏳ Pending</option>
                                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>🔄 Processing</option>
                                        <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>✅ Delivered</option>
                                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>❌ Cancelled</option>
                                    </select>
                                </td>
                                <td>${new Date(order.createdAt).toLocaleDateString()}</td>
                                <td>
                                    <button class="view-btn" onclick="viewOrder(${order.id})">View</button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function loadUsersTable() {
    const usersList = document.getElementById('usersList');
    if (!usersList) return;
    
    usersList.innerHTML = `
        <div class="table-responsive">
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Type</th>
                        <th>Joined Date</th>
                        <th>Orders</th>
                    </tr>
                </thead>
                <tbody>
                    ${users.map(user => {
                        const userOrders = orders.filter(o => o.userId === user.id).length;
                        return `
                            <tr>
                                <td>${user.id}</td>
                                <td><strong>${user.name}</strong></td>
                                <td>${user.email}</td>
                                <td><span class="user-badge ${user.type}">${user.type === 'admin' ? '👑 Admin' : '👤 Customer'}</span></td>
                                <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                                <td>${userOrders} orders</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function saveProduct(e) {
    e.preventDefault();
    
    const productId = document.getElementById('productId').value;
    const productData = {
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        description: document.getElementById('productDescription').value,
        icon: document.getElementById('productIcon').value,
        unit: document.getElementById('productUnit').value
    };
    
    if (productId) {
        updateProduct(parseInt(productId), productData);
        showToast('Product updated successfully', 'success');
    } else {
        addProduct(productData);
        showToast('Product added successfully', 'success');
    }
    
    document.getElementById('productModal').style.display = 'none';
    loadProductsTable();
    loadDashboard();
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('modalTitle').textContent = 'Edit Product';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productIcon').value = product.icon;
    document.getElementById('productUnit').value = product.unit || 'unit';
    
    document.getElementById('productModal').style.display = 'block';
}

function deleteProductHandler(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        deleteProduct(productId);
        showToast('Product deleted successfully', 'success');
        loadProductsTable();
        loadDashboard();
    }
}

function updateOrderStatusHandler(orderId, status) {
    updateOrderStatus(orderId, status);
    const statusText = getStatusText(status);
    showToast(`Order #${orderId} status updated to ${statusText}`, 'success');
    loadOrdersTable();
    loadDashboard();
}

function getStatusText(status) {
    const statusMap = {
        'pending': '⏳ Pending',
        'processing': '🔄 Processing',
        'delivered': '✅ Delivered',
        'cancelled': '❌ Cancelled'
    };
    return statusMap[status] || status;
}

function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const itemsList = order.items && order.items.length ? 
        order.items.map(item => `   • ${item.name} x ${item.quantity} ${item.unit} = ₹${(item.price * item.quantity).toFixed(2)}`).join('\n') : 
        '   No items';
    
    alert(`📦 ORDER DETAILS\n\n` +
        `Order ID: #${order.id}\n` +
        `Customer: ${order.userName || getCustomerName(order.userId)}\n` +
        `Phone: ${order.shippingAddress?.phone || 'N/A'}\n` +
        `Status: ${getStatusText(order.status)}\n` +
        `Total: ₹${(order.total || 0).toFixed(2)}\n` +
        `Payment: ${order.paymentMethod?.toUpperCase() || 'N/A'}\n\n` +
        `📋 ITEMS:\n${itemsList}\n\n` +
        `📍 SHIPPING ADDRESS:\n` +
        `   ${order.shippingAddress?.address || 'N/A'}\n` +
        `   ${order.shippingAddress?.city || 'N/A'} - ${order.shippingAddress?.zip || 'N/A'}\n\n` +
        `📅 Order Date: ${new Date(order.createdAt).toLocaleString()}`);
}

// Toast notification function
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