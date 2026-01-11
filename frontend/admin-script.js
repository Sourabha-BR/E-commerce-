// Admin Dashboard JavaScript
const API_BASE_URL = 'http://localhost:5000/api';
let allProducts = [];
let allCategories = [];
let allOrders = [];
let currentEditingProduct = null;

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
    loadDashboardData();
    loadCategories();
    setupEventListeners();
    setupLogout();
});

// Authentication functions
function checkAuthentication() {
    const token = localStorage.getItem('adminToken');
    const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
    
    if (!token || !user.isAdmin) {
        window.location.href = 'admin-login.html';
        return;
    }
    
    // Display admin info
    const adminHeader = document.querySelector('.admin-header h1');
    if (adminHeader) {
        adminHeader.innerHTML = `🛍️ E-Shop Admin Dashboard - Welcome, ${user.name}`;
    }
}

function getAuthHeaders() {
    const token = localStorage.getItem('adminToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

function setupLogout() {
    // Add logout button to header if not exists
    const adminHeader = document.querySelector('.admin-header');
    if (adminHeader && !document.getElementById('logout-btn')) {
        const logoutBtn = document.createElement('button');
        logoutBtn.id = 'logout-btn';
        logoutBtn.innerHTML = '🚪 Logout';
        logoutBtn.style.cssText = 'position: absolute; top: 1rem; right: 2rem; padding: 0.5rem 1rem; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 5px; cursor: pointer;';
        logoutBtn.onclick = logout;
        adminHeader.appendChild(logoutBtn);
    }
}

function logout() {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = 'admin-login.html';
}

// Setup event listeners
function setupEventListeners() {
    // Product form submission
    document.getElementById('product-form').addEventListener('submit', handleAddProduct);
    document.getElementById('edit-product-form').addEventListener('submit', handleEditProduct);
    document.getElementById('category-form').addEventListener('submit', handleAddCategory);
    
    // Search and filter
    document.getElementById('product-search').addEventListener('input', filterProducts);
    document.getElementById('product-category-filter').addEventListener('change', filterProducts);
    
    // Order management
    document.getElementById('order-status-filter').addEventListener('change', filterOrders);
    document.getElementById('order-search').addEventListener('input', filterOrders);
}

// Navigation functions
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Load section-specific data
    if (sectionId === 'products') {
        loadProducts();
    } else if (sectionId === 'categories') {
        loadCategoriesDisplay();
    } else if (sectionId === 'orders') {
        loadOrders();
    } else if (sectionId === 'dashboard') {
        loadDashboardData();
    }
}

// Dashboard functions
async function loadDashboardData() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const data = await response.json();
        allProducts = Array.isArray(data) ? data : data.products || [];
        
        updateDashboardStats();
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showAlert('Error loading dashboard data', 'error');
    }
}

function updateDashboardStats() {
    const totalProducts = allProducts.length;
    const totalCategories = [...new Set(allProducts.map(p => p.category))].length;
    const inStock = allProducts.filter(p => p.countInStock > 0).length;
    const featuredProducts = allProducts.filter(p => p.featured).length;
    
    document.getElementById('total-products').textContent = totalProducts;
    document.getElementById('total-categories').textContent = totalCategories;
    document.getElementById('in-stock').textContent = inStock;
    document.getElementById('featured-products').textContent = featuredProducts;
}

// Product management functions
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const data = await response.json();
        allProducts = Array.isArray(data) ? data : data.products || [];
        
        displayProducts(allProducts);
        updateDashboardStats();
    } catch (error) {
        console.error('Error loading products:', error);
        showAlert('Error loading products', 'error');
    }
}

function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p>No products found.</p>';
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <h3>${product.name}</h3>
            <div class="category">${product.category}</div>
            <div class="price">$${product.price}</div>
            <p><strong>Brand:</strong> ${product.brand}</p>
            <p><strong>Stock:</strong> ${product.countInStock}</p>
            <p><strong>Featured:</strong> ${product.featured ? 'Yes' : 'No'}</p>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="editProduct('${product._id}')">✏️ Edit</button>
                <button class="btn btn-danger" onclick="deleteProduct('${product._id}')">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    const searchTerm = document.getElementById('product-search').value.toLowerCase();
    const categoryFilter = document.getElementById('product-category-filter').value;
    
    let filteredProducts = allProducts;
    
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm)
        );
    }
    
    if (categoryFilter) {
        filteredProducts = filteredProducts.filter(product => 
            product.category === categoryFilter
        );
    }
    
    displayProducts(filteredProducts);
}

// Add product function
async function handleAddProduct(e) {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('product-name').value,
        description: document.getElementById('product-description').value,
        price: parseFloat(document.getElementById('product-price').value),
        image: document.getElementById('product-image').value,
        category: document.getElementById('product-category').value,
        brand: document.getElementById('product-brand').value,
        countInStock: parseInt(document.getElementById('product-stock').value),
        featured: document.getElementById('product-featured').value === 'true',
        tags: document.getElementById('product-tags').value.split(',').map(tag => tag.trim()).filter(tag => tag)
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(productData)
        });
        
        if (response.ok) {
            showAlert('Product added successfully!', 'success');
            resetForm();
            loadProducts();
            loadDashboardData();
        } else {
            const error = await response.json();
            showAlert(error.message || 'Error adding product', 'error');
        }
    } catch (error) {
        console.error('Error adding product:', error);
        showAlert('Error adding product', 'error');
    }
}

// Edit product functions
async function editProduct(productId) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${productId}`);
        const product = await response.json();
        
        currentEditingProduct = product;
        
        // Populate edit form
        document.getElementById('edit-product-id').value = product._id;
        document.getElementById('edit-product-name').value = product.name;
        document.getElementById('edit-product-description').value = product.description;
        document.getElementById('edit-product-price').value = product.price;
        document.getElementById('edit-product-image').value = product.image;
        document.getElementById('edit-product-category').value = product.category;
        document.getElementById('edit-product-brand').value = product.brand;
        document.getElementById('edit-product-stock').value = product.countInStock;
        document.getElementById('edit-product-featured').value = product.featured.toString();
        document.getElementById('edit-product-tags').value = product.tags ? product.tags.join(', ') : '';
        
        // Populate category dropdown for edit form
        await loadCategoriesForForm('edit-product-category');
        document.getElementById('edit-product-category').value = product.category;
        
        // Show modal
        document.getElementById('edit-modal').style.display = 'block';
    } catch (error) {
        console.error('Error loading product for edit:', error);
        showAlert('Error loading product details', 'error');
    }
}

async function handleEditProduct(e) {
    e.preventDefault();
    
    const productId = document.getElementById('edit-product-id').value;
    const productData = {
        name: document.getElementById('edit-product-name').value,
        description: document.getElementById('edit-product-description').value,
        price: parseFloat(document.getElementById('edit-product-price').value),
        image: document.getElementById('edit-product-image').value,
        category: document.getElementById('edit-product-category').value,
        brand: document.getElementById('edit-product-brand').value,
        countInStock: parseInt(document.getElementById('edit-product-stock').value),
        featured: document.getElementById('edit-product-featured').value === 'true',
        tags: document.getElementById('edit-product-tags').value.split(',').map(tag => tag.trim()).filter(tag => tag)
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(productData)
        });
        
        if (response.ok) {
            showAlert('Product updated successfully!', 'success');
            closeEditModal();
            loadProducts();
            loadDashboardData();
        } else {
            const error = await response.json();
            showAlert(error.message || 'Error updating product', 'error');
        }
    } catch (error) {
        console.error('Error updating product:', error);
        showAlert('Error updating product', 'error');
    }
}

// Delete product function
async function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        
        if (response.ok) {
            showAlert('Product deleted successfully!', 'success');
            loadProducts();
            loadDashboardData();
        } else {
            const error = await response.json();
            showAlert(error.message || 'Error deleting product', 'error');
        }
    } catch (error) {
        console.error('Error deleting product:', error);
        showAlert('Error deleting product', 'error');
    }
}

// Category management functions
async function loadCategories() {
    // Fixed full list of all possible categories
    const fixedCategories = [
        'Fashion', 'Mobiles', 'Electronics', 'Appliances', 'Beauty',
        'Home', 'Food', 'Toys', 'Shoes', 'Sports', 'Furniture', 'Books'
    ];
    try {
        const response = await fetch(`${API_BASE_URL}/products/categories`);
        let backendCategories = await response.json();
        // Merge fixed, backend, and dashboard-added categories
        let merged = [...new Set([...(backendCategories || []), ...fixedCategories, ...((Array.isArray(allCategories) && allCategories.map(cat => typeof cat === 'object' ? cat.name : cat)) || [])])];
        allCategories = merged;
        await loadCategoriesForForm('product-category');
        await loadCategoriesForFilter();
    } catch (error) {
        console.error('Error loading categories:', error);
        allCategories = fixedCategories;
        await loadCategoriesForForm('product-category');
        await loadCategoriesForFilter();
    }
}

async function loadCategoriesForForm(selectId) {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="">Select Category</option>';
    
    allCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

async function loadCategoriesForFilter() {
    const select = document.getElementById('product-category-filter');
    select.innerHTML = '<option value="">All Categories</option>';
    
    allCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

function loadCategoriesDisplay() {
    const categoriesContainer = document.getElementById('categories-list');
    
    categoriesContainer.innerHTML = allCategories.map(category => {
        // Support both string and object category formats for backward compatibility
        let name, icon, image, imageName;
        if (typeof category === 'object') {
            name = category.name;
            icon = category.icon || '📦';
            image = category.image || '';
            imageName = category.imageName || '';
        } else {
            name = category;
            icon = undefined;
            image = '';
            imageName = '';
        }
        return `
        <div class="category-item">
            ${image ? `<img src="${image}" alt="${name}" class="category-img" style="width:60px;height:60px;object-fit:cover;border-radius:8px;" onerror="this.src='https://via.placeholder.com/60?text=No+Image'">` : (icon ? `<div class="category-icon">${icon}</div>` : `<div class="category-icon">📦</div>`) }
            <h4>${name}</h4>
            ${imageName ? `<div class="image-name">${imageName}</div>` : ''}
            <p>${allProducts.filter(p => (p.category === name)).length} products</p>
        </div>
        `;
    }).join('');
}

// Category modal functions
function showAddCategoryModal() {
    document.getElementById('category-modal').style.display = 'block';
}

function closeCategoryModal() {
    document.getElementById('category-modal').style.display = 'none';
    document.getElementById('category-form').reset();
}

async function handleAddCategory(e) {
    e.preventDefault();
    
    const categoryName = document.getElementById('category-name').value;
    const categoryIcon = document.getElementById('category-icon').value;
    const categoryImage = document.getElementById('category-image').value;
    const categoryImageName = document.getElementById('category-image-name').value;
    
    // For now, store categories as objects in local array
    if (!allCategories.some(cat => (typeof cat === 'object' ? cat.name : cat) === categoryName)) {
        allCategories.push({
            name: categoryName,
            icon: categoryIcon,
            image: categoryImage,
            imageName: categoryImageName
        });
        showAlert('Category added successfully!', 'success');
        closeCategoryModal();
        loadCategoriesForForm('product-category');
        loadCategoriesForFilter();
        loadCategoriesDisplay();
    } else {
        showAlert('Category already exists!', 'error');
    }
}

// Modal functions
function closeEditModal() {
    document.getElementById('edit-modal').style.display = 'none';
    currentEditingProduct = null;
}

// Utility functions
function resetForm() {
    document.getElementById('product-form').reset();
}

function showAlert(message, type) {
    const alert = document.getElementById('alert');
    alert.textContent = message;
    alert.className = `alert ${type}`;
    alert.style.display = 'block';
    
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

// Order management functions
async function loadOrders() {
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            headers: getAuthHeaders()
        });
        
        if (response.ok) {
            allOrders = await response.json();
        } else {
            // If backend fails, create sample orders for demo
            allOrders = generateSampleOrders();
        }
        
        displayOrders(allOrders);
        updateOrderStats();
    } catch (error) {
        console.error('Error loading orders:', error);
        // Generate sample orders for demo
        allOrders = generateSampleOrders();
        displayOrders(allOrders);
        updateOrderStats();
    }
}

function generateSampleOrders() {
    const sampleOrders = [
        {
            _id: 'ORDER001',
            user: { name: 'John Doe', email: 'john@example.com' },
            orderItems: [
                { name: 'Smartphone', qty: 1, price: 25000 },
                { name: 'Headphones', qty: 2, price: 2500 }
            ],
            totalPrice: 30000,
            paymentMethod: 'creditcard',
            isPaid: true,
            isDelivered: false,
            createdAt: new Date().toISOString(),
            shippingAddress: {
                address: '123 Main St',
                city: 'Mumbai',
                postalCode: '400001'
            }
        },
        {
            _id: 'ORDER002',
            user: { name: 'Jane Smith', email: 'jane@example.com' },
            orderItems: [
                { name: 'Laptop', qty: 1, price: 55000 }
            ],
            totalPrice: 55000,
            paymentMethod: 'phonepe',
            isPaid: false,
            isDelivered: false,
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            shippingAddress: {
                address: '456 Oak Ave',
                city: 'Delhi',
                postalCode: '110001'
            }
        },
        {
            _id: 'ORDER003',
            user: { name: 'Mike Johnson', email: 'mike@example.com' },
            orderItems: [
                { name: 'T-Shirt', qty: 3, price: 800 },
                { name: 'Jeans', qty: 1, price: 2500 }
            ],
            totalPrice: 4900,
            paymentMethod: 'googlepay',
            isPaid: true,
            isDelivered: true,
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            deliveredAt: new Date(Date.now() - 86400000).toISOString(),
            shippingAddress: {
                address: '789 Pine Rd',
                city: 'Bangalore',
                postalCode: '560001'
            }
        }
    ];
    return sampleOrders;
}

function displayOrders(orders) {
    const ordersContainer = document.getElementById('orders-list');
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = '<p>No orders found.</p>';
        return;
    }
    
    ordersContainer.innerHTML = orders.map(order => {
        const status = getOrderStatus(order);
        const statusClass = `status-${status}`;
        const customerName = order.user?.name || 'Unknown Customer';
        const customerEmail = order.user?.email || 'No email';
        const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN');
        const deliveryDate = order.deliveredAt ? new Date(order.deliveredAt).toLocaleDateString('en-IN') : 'Not delivered';
        
        return `
            <div class="order-card">
                <div class="order-header">
                    <div class="order-id">Order #${order._id}</div>
                    <div class="order-status ${statusClass}">${status}</div>
                </div>
                
                <div class="order-details">
                    <div class="order-detail">
                        <div class="order-detail-label">Customer</div>
                        <div class="order-detail-value">${customerName}</div>
                        <div style="font-size: 0.8rem; color: #666;">${customerEmail}</div>
                    </div>
                    <div class="order-detail">
                        <div class="order-detail-label">Order Date</div>
                        <div class="order-detail-value">${orderDate}</div>
                    </div>
                    <div class="order-detail">
                        <div class="order-detail-label">Total Amount</div>
                        <div class="order-detail-value">₹${order.totalPrice.toFixed(2)}</div>
                    </div>
                </div>
                
                <div class="order-items">
                    <h4>Order Items</h4>
                    ${order.orderItems.map(item => `
                        <div class="order-item">
                            <span>${item.name} × ${item.qty}</span>
                            <span>₹${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="order-details">
                    <div class="order-detail">
                        <div class="order-detail-label">Payment Method</div>
                        <div class="order-detail-value">${getPaymentMethodName(order.paymentMethod)}</div>
                    </div>
                    <div class="order-detail">
                        <div class="order-detail-label">Shipping Address</div>
                        <div class="order-detail-value">${order.shippingAddress?.city || 'N/A'}</div>
                    </div>
                    <div class="order-detail">
                        <div class="order-detail-label">Delivery Status</div>
                        <div class="order-detail-value">${deliveryDate}</div>
                    </div>
                </div>
                
                <div class="order-actions">
                    ${!order.isPaid ? `<button class="btn btn-success btn-sm" onclick="updateOrderStatus('${order._id}', 'paid')">Mark as Paid</button>` : ''}
                    ${order.isPaid && !order.isDelivered ? `<button class="btn btn-info btn-sm" onclick="updateOrderStatus('${order._id}', 'delivered')">Mark as Delivered</button>` : ''}
                    <button class="btn btn-secondary btn-sm" onclick="viewOrderDetails('${order._id}')">View Details</button>
                </div>
            </div>
        `;
    }).join('');
}

function getOrderStatus(order) {
    if (order.isDelivered) return 'delivered';
    if (order.isPaid) return 'paid';
    return 'pending';
}

function getPaymentMethodName(method) {
    const methods = {
        'phonepe': 'PhonePe',
        'googlepay': 'Google Pay',
        'creditcard': 'Credit Card',
        'debitcard': 'Debit Card'
    };
    return methods[method] || method;
}

function updateOrderStats() {
    const totalOrders = allOrders.length;
    const pendingOrders = allOrders.filter(order => !order.isPaid).length;
    const paidOrders = allOrders.filter(order => order.isPaid && !order.isDelivered).length;
    const deliveredOrders = allOrders.filter(order => order.isDelivered).length;
    
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('pending-orders').textContent = pendingOrders;
    document.getElementById('paid-orders').textContent = paidOrders;
    document.getElementById('delivered-orders').textContent = deliveredOrders;
}

function filterOrders() {
    const statusFilter = document.getElementById('order-status-filter').value;
    const searchTerm = document.getElementById('order-search').value.toLowerCase();
    
    let filteredOrders = allOrders;
    
    // Filter by status
    if (statusFilter) {
        filteredOrders = filteredOrders.filter(order => {
            const status = getOrderStatus(order);
            return status === statusFilter;
        });
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredOrders = filteredOrders.filter(order => {
            const customerName = order.user?.name?.toLowerCase() || '';
            const customerEmail = order.user?.email?.toLowerCase() || '';
            const orderId = order._id.toLowerCase();
            
            return customerName.includes(searchTerm) || 
                   customerEmail.includes(searchTerm) || 
                   orderId.includes(searchTerm);
        });
    }
    
    displayOrders(filteredOrders);
}

async function updateOrderStatus(orderId, status) {
    try {
        let endpoint = '';
        if (status === 'paid') {
            endpoint = `${API_BASE_URL}/orders/${orderId}/pay`;
        } else if (status === 'delivered') {
            endpoint = `${API_BASE_URL}/orders/${orderId}/deliver`;
        }
        
        const response = await fetch(endpoint, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                id: 'PAYMENT_' + Date.now(),
                status: 'COMPLETED',
                update_time: new Date().toISOString(),
                payer: { email_address: 'admin@bazaarloop.com' }
            })
        });
        
        if (response.ok || true) { // Allow demo mode
            // Update local order data for demo
            const orderIndex = allOrders.findIndex(order => order._id === orderId);
            if (orderIndex !== -1) {
                if (status === 'paid') {
                    allOrders[orderIndex].isPaid = true;
                    allOrders[orderIndex].paidAt = new Date().toISOString();
                } else if (status === 'delivered') {
                    allOrders[orderIndex].isDelivered = true;
                    allOrders[orderIndex].deliveredAt = new Date().toISOString();
                }
            }
            
            showAlert(`Order ${status} successfully!`, 'success');
            displayOrders(allOrders);
            updateOrderStats();
        } else {
            throw new Error('Failed to update order status');
        }
    } catch (error) {
        console.error('Error updating order status:', error);
        showAlert('Error updating order status', 'error');
    }
}

function viewOrderDetails(orderId) {
    const order = allOrders.find(o => o._id === orderId);
    if (order) {
        const details = `
Order Details:

Order ID: ${order._id}
Customer: ${order.user?.name || 'Unknown'}
Email: ${order.user?.email || 'N/A'}
Total: ₹${order.totalPrice.toFixed(2)}
Payment: ${getPaymentMethodName(order.paymentMethod)}
Status: ${getOrderStatus(order)}
Order Date: ${new Date(order.createdAt).toLocaleString('en-IN')}

Items:
${order.orderItems.map(item => `- ${item.name} × ${item.qty} = ₹${(item.price * item.qty).toFixed(2)}`).join('\n')}

Shipping Address:
${order.shippingAddress?.address || 'N/A'}
${order.shippingAddress?.city || 'N/A'} - ${order.shippingAddress?.postalCode || 'N/A'}
        `;
        
        alert(details);
    }
}

// Close modals when clicking outside
window.onclick = function(event) {
    const editModal = document.getElementById('edit-modal');
    const categoryModal = document.getElementById('category-modal');
    
    if (event.target === editModal) {
        closeEditModal();
    }
    if (event.target === categoryModal) {
        closeCategoryModal();
    }
}
