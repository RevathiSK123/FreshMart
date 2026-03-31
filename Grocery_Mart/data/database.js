// Mock Database for FreshMart - Updated with INR Prices and Demo Orders

// Users Database
const users = [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "customer@freshmart.com",
        password: "customer123",
        type: "customer",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        name: "Admin User",
        email: "admin@freshmart.com",
        password: "admin123",
        type: "admin",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        name: "Priya Patel",
        email: "priya@example.com",
        password: "priya123",
        type: "customer",
        createdAt: new Date().toISOString()
    },
    {
        id: 4,
        name: "Amit Kumar",
        email: "amit@example.com",
        password: "amit123",
        type: "customer",
        createdAt: new Date().toISOString()
    },
    {
        id: 5,
        name: "Neha Singh",
        email: "neha@example.com",
        password: "neha123",
        type: "customer",
        createdAt: new Date().toISOString()
    }
];

// Products Database with Affordable INR Prices
let products = [
    {
        id: 1,
        name: "Organic Carrots",
        category: "vegetables",
        price: 40,
        stock: 50,
        description: "Fresh organic carrots from local farms",
        icon: "🥕",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        name: "Fresh Broccoli",
        category: "vegetables",
        price: 60,
        stock: 35,
        description: "Crisp and green broccoli heads",
        icon: "🥦",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        name: "Spinach Bundle",
        category: "vegetables",
        price: 20,
        stock: 40,
        description: "Fresh organic spinach leaves",
        icon: "🥬",
        unit: "bundle",
        createdAt: new Date().toISOString()
    },
    {
        id: 4,
        name: "Red Apples",
        category: "fruits",
        price: 120,
        stock: 60,
        description: "Sweet and juicy red apples",
        icon: "🍎",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 5,
        name: "Organic Bananas",
        category: "fruits",
        price: 40,
        stock: 80,
        description: "Ripe organic bananas",
        icon: "🍌",
        unit: "dozen",
        createdAt: new Date().toISOString()
    },
    {
        id: 6,
        name: "Fresh Mangoes",
        category: "fruits",
        price: 80,
        stock: 25,
        description: "Sweet Alphonso mangoes",
        icon: "🥭",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 7,
        name: "Greek Yogurt",
        category: "dairy",
        price: 45,
        stock: 45,
        description: "Probiotic rich Greek yogurt",
        icon: "🥛",
        unit: "cup",
        createdAt: new Date().toISOString()
    },
    {
        id: 8,
        name: "Cheddar Cheese",
        category: "dairy",
        price: 180,
        stock: 30,
        description: "Aged cheddar cheese block",
        icon: "🧀",
        unit: "200g",
        createdAt: new Date().toISOString()
    },
    {
        id: 9,
        name: "Free Range Eggs",
        category: "dairy",
        price: 90,
        stock: 100,
        description: "Farm fresh free range eggs (6 pack)",
        icon: "🥚",
        unit: "6 pcs",
        createdAt: new Date().toISOString()
    },
    {
        id: 10,
        name: "Potato Chips",
        category: "snacks",
        price: 20,
        stock: 70,
        description: "Classic salted potato chips",
        icon: "🍟",
        unit: "pack",
        createdAt: new Date().toISOString()
    },
    {
        id: 11,
        name: "Dark Chocolate",
        category: "snacks",
        price: 50,
        stock: 55,
        description: "70% dark chocolate bar",
        icon: "🍫",
        unit: "bar",
        createdAt: new Date().toISOString()
    },
    {
        id: 12,
        name: "Orange Juice",
        category: "beverages",
        price: 60,
        stock: 40,
        description: "Fresh squeezed orange juice",
        icon: "🧃",
        unit: "liter",
        createdAt: new Date().toISOString()
    },
    {
        id: 13,
        name: "Fresh Tomatoes",
        category: "vegetables",
        price: 30,
        stock: 100,
        description: "Fresh ripe tomatoes",
        icon: "🍅",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 14,
        name: "Onions",
        category: "vegetables",
        price: 25,
        stock: 120,
        description: "Fresh red onions",
        icon: "🧅",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 15,
        name: "Potatoes",
        category: "vegetables",
        price: 20,
        stock: 150,
        description: "Fresh farm potatoes",
        icon: "🥔",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 16,
        name: "Fresh Cauliflower",
        category: "vegetables",
        price: 35,
        stock: 45,
        description: "Fresh cauliflower head",
        icon: "🥦",
        unit: "piece",
        createdAt: new Date().toISOString()
    },
    {
        id: 17,
        name: "Green Peas",
        category: "vegetables",
        price: 40,
        stock: 55,
        description: "Fresh green peas",
        icon: "🟢",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 18,
        name: "Watermelon",
        category: "fruits",
        price: 30,
        stock: 30,
        description: "Sweet and juicy watermelon",
        icon: "🍉",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 19,
        name: "Papaya",
        category: "fruits",
        price: 40,
        stock: 35,
        description: "Fresh ripe papaya",
        icon: "🍈",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 20,
        name: "Pomegranate",
        category: "fruits",
        price: 100,
        stock: 40,
        description: "Fresh pomegranate",
        icon: "🍎",
        unit: "kg",
        createdAt: new Date().toISOString()
    },
    {
        id: 21,
        name: "Milk",
        category: "dairy",
        price: 60,
        stock: 80,
        description: "Fresh toned milk",
        icon: "🥛",
        unit: "liter",
        createdAt: new Date().toISOString()
    },
    {
        id: 22,
        name: "Butter",
        category: "dairy",
        price: 50,
        stock: 60,
        description: "Salted butter",
        icon: "🧈",
        unit: "100g",
        createdAt: new Date().toISOString()
    },
    {
        id: 23,
        name: "Paneer",
        category: "dairy",
        price: 80,
        stock: 50,
        description: "Fresh cottage cheese",
        icon: "🧀",
        unit: "200g",
        createdAt: new Date().toISOString()
    },
    {
        id: 24,
        name: "Biscuits",
        category: "snacks",
        price: 15,
        stock: 100,
        description: "Butter cookies",
        icon: "🍪",
        unit: "pack",
        createdAt: new Date().toISOString()
    },
    {
        id: 25,
        name: "Namkeen Mixture",
        category: "snacks",
        price: 30,
        stock: 85,
        description: "Spicy Indian mixture",
        icon: "🍿",
        unit: "pack",
        createdAt: new Date().toISOString()
    },
    {
        id: 26,
        name: "Cold Drink",
        category: "beverages",
        price: 40,
        stock: 120,
        description: "Soft drink 2L",
        icon: "🥤",
        unit: "bottle",
        createdAt: new Date().toISOString()
    },
    {
        id: 27,
        name: "Coconut Water",
        category: "beverages",
        price: 35,
        stock: 45,
        description: "Fresh coconut water",
        icon: "🥥",
        unit: "pack",
        createdAt: new Date().toISOString()
    }
];

// Orders Database
let orders = [
    {
        id: 1,
        userId: 1,
        items: [],
        total: 0,
        status: "pending",
        shippingAddress: {},
        paymentMethod: "",
        createdAt: new Date().toISOString()
    }
];

// Function to create demo orders with different Indian names
function initializeDemoOrders() {
    if (orders.length === 1 && orders[0].items.length === 0) {
        // Remove the empty default order
        orders = [];
        
        // Create demo orders with different Indian names
        const demoOrders = [
            {
                id: 101,
                userId: 3,
                userName: "Priya Patel",
                items: [
                    { id: 1, name: "Organic Carrots", price: 40, quantity: 2, unit: "kg" },
                    { id: 4, name: "Red Apples", price: 120, quantity: 1, unit: "kg" },
                    { id: 7, name: "Greek Yogurt", price: 45, quantity: 2, unit: "cup" }
                ],
                total: 290,
                status: "pending",
                shippingAddress: {
                    fullName: "Priya Patel",
                    phone: "9876543210",
                    email: "priya@example.com",
                    address: "45 Lakeview Apartments",
                    city: "Ahmedabad",
                    zip: "380001"
                },
                paymentMethod: "card",
                createdAt: new Date().toISOString()
            },
            {
                id: 102,
                userId: 4,
                userName: "Amit Kumar",
                items: [
                    { id: 2, name: "Fresh Broccoli", price: 60, quantity: 1, unit: "kg" },
                    { id: 5, name: "Organic Bananas", price: 40, quantity: 2, unit: "dozen" },
                    { id: 9, name: "Free Range Eggs", price: 90, quantity: 1, unit: "6 pcs" },
                    { id: 11, name: "Dark Chocolate", price: 50, quantity: 3, unit: "bar" }
                ],
                total: 320,
                status: "processing",
                shippingAddress: {
                    fullName: "Amit Kumar",
                    phone: "9988776655",
                    email: "amit@example.com",
                    address: "123 Greenfield Colony",
                    city: "Delhi",
                    zip: "110001"
                },
                paymentMethod: "upi",
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 103,
                userId: 5,
                userName: "Neha Singh",
                items: [
                    { id: 13, name: "Fresh Tomatoes", price: 30, quantity: 2, unit: "kg" },
                    { id: 14, name: "Onions", price: 25, quantity: 3, unit: "kg" },
                    { id: 15, name: "Potatoes", price: 20, quantity: 2, unit: "kg" },
                    { id: 21, name: "Milk", price: 60, quantity: 2, unit: "liter" }
                ],
                total: 245,
                status: "pending",
                shippingAddress: {
                    fullName: "Neha Singh",
                    phone: "9876541230",
                    email: "neha@example.com",
                    address: "78 Royal Enclave",
                    city: "Mumbai",
                    zip: "400001"
                },
                paymentMethod: "card",
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 104,
                userId: 1,
                userName: "Rahul Sharma",
                items: [
                    { id: 6, name: "Fresh Mangoes", price: 80, quantity: 2, unit: "kg" },
                    { id: 8, name: "Cheddar Cheese", price: 180, quantity: 1, unit: "200g" },
                    { id: 12, name: "Orange Juice", price: 60, quantity: 2, unit: "liter" }
                ],
                total: 460,
                status: "delivered",
                shippingAddress: {
                    fullName: "Rahul Sharma",
                    phone: "9998887776",
                    email: "customer@freshmart.com",
                    address: "123 MG Road",
                    city: "Bangalore",
                    zip: "560001"
                },
                paymentMethod: "card",
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 105,
                userId: 3,
                userName: "Priya Patel",
                items: [
                    { id: 16, name: "Fresh Cauliflower", price: 35, quantity: 2, unit: "piece" },
                    { id: 17, name: "Green Peas", price: 40, quantity: 1, unit: "kg" },
                    { id: 22, name: "Butter", price: 50, quantity: 2, unit: "100g" }
                ],
                total: 200,
                status: "delivered",
                shippingAddress: {
                    fullName: "Priya Patel",
                    phone: "9876543210",
                    email: "priya@example.com",
                    address: "45 Lakeview Apartments",
                    city: "Ahmedabad",
                    zip: "380001"
                },
                paymentMethod: "upi",
                createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 106,
                userId: 4,
                userName: "Amit Kumar",
                items: [
                    { id: 3, name: "Spinach Bundle", price: 20, quantity: 3, unit: "bundle" },
                    { id: 10, name: "Potato Chips", price: 20, quantity: 4, unit: "pack" },
                    { id: 23, name: "Paneer", price: 80, quantity: 2, unit: "200g" }
                ],
                total: 300,
                status: "processing",
                shippingAddress: {
                    fullName: "Amit Kumar",
                    phone: "9988776655",
                    email: "amit@example.com",
                    address: "123 Greenfield Colony",
                    city: "Delhi",
                    zip: "110001"
                },
                paymentMethod: "card",
                createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 107,
                userId: 5,
                userName: "Neha Singh",
                items: [
                    { id: 18, name: "Watermelon", price: 30, quantity: 3, unit: "kg" },
                    { id: 19, name: "Papaya", price: 40, quantity: 2, unit: "kg" },
                    { id: 24, name: "Biscuits", price: 15, quantity: 5, unit: "pack" }
                ],
                total: 215,
                status: "pending",
                shippingAddress: {
                    fullName: "Neha Singh",
                    phone: "9876541230",
                    email: "neha@example.com",
                    address: "78 Royal Enclave",
                    city: "Mumbai",
                    zip: "400001"
                },
                paymentMethod: "upi",
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 108,
                userId: 1,
                userName: "Rahul Sharma",
                items: [
                    { id: 25, name: "Namkeen Mixture", price: 30, quantity: 2, unit: "pack" },
                    { id: 26, name: "Cold Drink", price: 40, quantity: 3, unit: "bottle" },
                    { id: 27, name: "Coconut Water", price: 35, quantity: 2, unit: "pack" }
                ],
                total: 245,
                status: "delivered",
                shippingAddress: {
                    fullName: "Rahul Sharma",
                    phone: "9998887776",
                    email: "customer@freshmart.com",
                    address: "123 MG Road",
                    city: "Bangalore",
                    zip: "560001"
                },
                paymentMethod: "card",
                createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
            }
        ];
        
        orders.push(...demoOrders);
    }
}

// Call this function when the page loads
initializeDemoOrders();

// Cart Database (stored in localStorage)
function getCart() {
    const cart = localStorage.getItem('freshmart_cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('freshmart_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        if (el) el.textContent = totalItems;
    });
}

// Helper Functions
function getCurrentUser() {
    const userJson = localStorage.getItem('freshmart_user');
    return userJson ? JSON.parse(userJson) : null;
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('freshmart_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('freshmart_user');
    }
}

function isAuthenticated() {
    return getCurrentUser() !== null;
}

function isAdmin() {
    const user = getCurrentUser();
    return user && user.type === 'admin';
}

function formatPrice(price) {
    return `₹${price.toFixed(2)}`;
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return false;
    
    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            icon: product.icon,
            unit: product.unit
        });
    }
    
    saveCart(cart);
    return true;
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
}

function updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    let cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        saveCart(cart);
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function clearCart() {
    saveCart([]);
}

// Admin Functions
function addProduct(product) {
    const newProduct = {
        id: products.length + 1,
        ...product,
        createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    return newProduct;
}

function updateProduct(productId, updatedData) {
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
        products[index] = { ...products[index], ...updatedData };
        return products[index];
    }
    return null;
}

function deleteProduct(productId) {
    products = products.filter(p => p.id !== productId);
}

function getOrders() {
    return orders;
}

function updateOrderStatus(orderId, status) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = status;
        return order;
    }
    return null;
}

function createOrder(orderData) {
    const newOrder = {
        id: orders.length + 100,
        userId: orderData.userId,
        userName: orderData.shippingAddress.fullName,
        items: orderData.items,
        total: orderData.total,
        status: "pending",
        shippingAddress: orderData.shippingAddress,
        paymentMethod: orderData.paymentMethod,
        createdAt: new Date().toISOString()
    };
    orders.push(newOrder);
    return newOrder;
}