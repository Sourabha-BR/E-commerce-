// Global variables
let currentUser = null;
let currentCart = { cartItems: [], totalPrice: 0, totalItems: 0 };
let currentProducts = [];
let currentFilters = {
    keyword: '',
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    pageNumber: 1
};
let currentView = 'grid';
const API_BASE_URL = 'http://localhost:5000/api';

// DOM elements
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const cartModal = document.getElementById('cart-modal');
const productModal = document.getElementById('product-modal');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const cartBtn = document.getElementById('cart-btn');
const closeBtns = document.querySelectorAll('.close-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const productList = document.getElementById('product-list');
const cartCount = document.getElementById('cart-count');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const categoryFilter = document.getElementById('category-filter');
const brandFilter = document.getElementById('brand-filter');
const priceMin = document.getElementById('price-min');
const priceMax = document.getElementById('price-max');
const sortBy = document.getElementById('sort-by');
const clearFiltersBtn = document.getElementById('clear-filters');
const gridViewBtn = document.getElementById('grid-view');
const listViewBtn = document.getElementById('list-view');
const productsCount = document.getElementById('products-count');
const pagination = document.getElementById('pagination');

// Event listeners
loginBtn.addEventListener('click', () => {
    if (currentUser) {
        logout();
    } else {
        loginModal.style.display = 'block';
    }
});

registerBtn.addEventListener('click', () => {
    registerModal.style.display = 'block';
});

cartBtn.addEventListener('click', () => {
    loadCart();
    cartModal.style.display = 'block';
});

// My Orders button event listener
const myOrdersBtn = document.getElementById('my-orders-btn');
if (myOrdersBtn) {
    myOrdersBtn.addEventListener('click', () => {
        if (currentUser) {
            window.location.href = 'my-orders.html';
        } else {
            alert('Please login to view your orders');
            loginModal.style.display = 'block';
        }
    });
}

closeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.modal').style.display = 'none';
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// Search and filter event listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

categoryFilter.addEventListener('change', handleFilterChange);
brandFilter.addEventListener('change', handleFilterChange);
priceMin.addEventListener('change', handleFilterChange);
priceMax.addEventListener('change', handleFilterChange);
sortBy.addEventListener('change', handleFilterChange);

clearFiltersBtn.addEventListener('click', clearFilters);
gridViewBtn.addEventListener('click', () => setView('grid'));
listViewBtn.addEventListener('click', () => setView('list'));

// Form submissions
loginForm.addEventListener('submit', handleLogin);
registerForm.addEventListener('submit', handleRegister);

// Functions
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/users/auth`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            currentUser = data;
            localStorage.setItem('userInfo', JSON.stringify(data));
            loginModal.style.display = 'none';
            updateUI();
            loadCart();
            alert('Login successful!');
        } else {
            alert(data.message || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            currentUser = data;
            localStorage.setItem('userInfo', JSON.stringify(data));
            registerModal.style.display = 'none';
            updateUI();
            loadCart();
            alert('Registration successful!');
        } else {
            alert(data.message || 'Registration failed');
        }
    } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed. Please try again.');
    }
}

function updateUI() {
    const myOrdersBtn = document.getElementById('my-orders-btn');
    
    if (currentUser) {
        loginBtn.textContent = 'Logout';
        registerBtn.style.display = 'none';
        if (myOrdersBtn) myOrdersBtn.style.display = 'block';
    } else {
        loginBtn.textContent = 'Login';
        registerBtn.style.display = 'block';
        if (myOrdersBtn) myOrdersBtn.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('userInfo');
    updateUI();
    alert('Logged out successfully!');
}

// Product functions
async function loadProducts() {
    try {
        const queryParams = new URLSearchParams();
        
        Object.keys(currentFilters).forEach(key => {
            if (currentFilters[key]) {
                if (key === 'sortBy' && currentFilters.sortOrder === 'desc') {
                    queryParams.append('sortOrder', 'desc');
                }
                queryParams.append(key, currentFilters[key]);
            }
        });

        const response = await fetch(`${API_BASE_URL}/products?${queryParams}`);
        const data = await response.json();
        
        currentProducts = data.products || data;
        displayProducts(currentProducts);
        
        if (data.total !== undefined) {
            productsCount.textContent = `Showing ${currentProducts.length} of ${data.total} products`;
            displayPagination(data.page, data.pages);
        } else {
            productsCount.textContent = `${currentProducts.length} products found`;
        }
    } catch (error) {
        console.error('Error loading products:', error);
        productList.innerHTML = '<p>Error loading products. Please try again later.</p>';
    }
}

function displayProducts(products) {
    if (products.length === 0) {
        const categoryText = currentCategoryPage ? ` in ${currentCategoryPage}` : '';
        productList.innerHTML = `<div class="empty-products"><p>No products found${categoryText} matching your criteria.</p></div>`;
        return;
    }

    const viewClass = currentView === 'grid' ? 'product-grid' : 'product-list';
    productList.className = viewClass;

    productList.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetail('${product._id}')">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/280x220?text=No+Image'">
            <div class="product-info">
                <div class="category">${product.category}</div>
                <h3>${product.name}</h3>
                ${product.brand ? `<div class="brand">Brand: ${product.brand}</div>` : ''}
                <div class="description">${product.description.substring(0, 100)}${product.description.length > 100 ? '...' : ''}</div>
                <div class="price">$${product.price.toFixed(2)}</div>
                ${product.countInStock > 0 ? 
                    `<div class="stock in-stock">In Stock (${product.countInStock})</div>` : 
                    `<div class="stock out-of-stock">Out of Stock</div>`
                }
                <div class="product-actions" onclick="event.stopPropagation()">
                    <button class="btn-primary" ${product.countInStock === 0 ? 'disabled' : ''} onclick="addToCart('${product._id}', 1)">
                        ${product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                    <button class="btn-secondary" onclick="showProductDetail('${product._id}')">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

async function showProductDetail(productId) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${productId}`);
        const product = await response.json();
        
        document.getElementById('product-detail').innerHTML = `
            <div class="product-detail">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'">
                <div class="product-detail-info">
                    <h2>${product.name}</h2>
                    <div class="category">Category: ${product.category}</div>
                    <div class="brand">Brand: ${product.brand}</div>
                    <div class="price">$${product.price.toFixed(2)}</div>
                    <div class="description">${product.description}</div>
                    <div class="stock ${product.countInStock > 0 ? 'in-stock' : 'out-of-stock'}">
                        ${product.countInStock > 0 ? `In Stock (${product.countInStock} available)` : 'Out of Stock'}
                    </div>
                    ${product.countInStock > 0 ? `
                        <div class="product-detail-actions">
                            <div class="qty-selector">
                                <label for="detail-qty">Quantity:</label>
                                <input type="number" id="detail-qty" value="1" min="1" max="${product.countInStock}">
                            </div>
                            <button class="btn-primary" onclick="addToCartFromDetail('${product._id}')">
                                Add to Cart
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        productModal.style.display = 'block';
    } catch (error) {
        console.error('Error loading product details:', error);
        alert('Error loading product details.');
    }
}

// Filter and search functions
function handleSearch() {
    currentFilters.keyword = searchInput.value;
    currentFilters.pageNumber = 1;
    loadProducts();
}

function handleFilterChange() {
    currentFilters.category = categoryFilter.value;
    currentFilters.brand = brandFilter.value;
    currentFilters.minPrice = priceMin.value;
    currentFilters.maxPrice = priceMax.value;
    
    const sortValue = sortBy.value;
    if (sortValue === 'price-desc') {
        currentFilters.sortBy = 'price';
        currentFilters.sortOrder = 'desc';
    } else {
        currentFilters.sortBy = sortValue;
        currentFilters.sortOrder = sortValue === 'price' ? 'asc' : 'desc';
    }
    
    currentFilters.pageNumber = 1;
    loadProducts();
}

function clearFilters() {
    searchInput.value = '';
    categoryFilter.value = '';
    brandFilter.value = '';
    priceMin.value = '';
    priceMax.value = '';
    sortBy.value = 'createdAt';
    
    currentFilters = {
        keyword: '',
        category: '',
        brand: '',
        minPrice: '',
        maxPrice: '',
        sortBy: 'createdAt',
        sortOrder: 'desc',
        pageNumber: 1
    };
    
    loadProducts();
}

function setView(view) {
    currentView = view;
    gridViewBtn.classList.toggle('active', view === 'grid');
    listViewBtn.classList.toggle('active', view === 'list');
    displayProducts(currentProducts);
}

function displayPagination(currentPage, totalPages) {
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">Previous</button>`;
    
    // Page numbers
    for (let i = Math.max(1, currentPage - 2); i <= Math.min(totalPages, currentPage + 2); i++) {
        paginationHTML += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }
    
    // Next button
    paginationHTML += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Next</button>`;
    
    pagination.innerHTML = paginationHTML;
}

function changePage(page) {
    currentFilters.pageNumber = page;
    loadProducts();
}

// Cart functions
async function loadCart() {
    if (!currentUser) {
        currentCart = { cartItems: [], totalPrice: 0, totalItems: 0 };
        updateCartUI();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/cart`, {
            headers: {
                'Authorization': `Bearer ${currentUser.token}`,
            },
        });
        
        if (response.ok) {
            currentCart = await response.json();
        } else {
            currentCart = { cartItems: [], totalPrice: 0, totalItems: 0 };
        }
        
        updateCartUI();
    } catch (error) {
        console.error('Error loading cart:', error);
        currentCart = { cartItems: [], totalPrice: 0, totalItems: 0 };
        updateCartUI();
    }
}

async function addToCart(productId, qty = 1) {
    if (!currentUser) {
        alert('Please login to add items to cart.');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/cart/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentUser.token}`,
            },
            body: JSON.stringify({ productId, qty }),
        });
        
        if (response.ok) {
            currentCart = await response.json();
            updateCartUI();
            alert('Item added to cart!');
        } else {
            const error = await response.json();
            alert(error.message || 'Failed to add item to cart.');
        }
    } catch (error) {
        console.error('Error adding to cart:', error);
        alert('Failed to add item to cart.');
    }
}

function addToCartFromDetail(productId) {
    const qty = parseInt(document.getElementById('detail-qty').value);
    addToCart(productId, qty);
    productModal.style.display = 'none';
}

function updateCartUI() {
    cartCount.textContent = currentCart.totalItems || 0;
    
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (currentCart.cartItems && currentCart.cartItems.length > 0) {
        cartItems.innerHTML = currentCart.cartItems.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateCartItemQty('${item.product}', ${item.qty - 1})">-</button>
                    <input type="number" class="qty-input" value="${item.qty}" min="1" max="${item.countInStock}" 
                           onchange="updateCartItemQty('${item.product}', this.value)">
                    <button class="qty-btn" onclick="updateCartItemQty('${item.product}', ${item.qty + 1})">+</button>
                    <button class="remove-btn" onclick="removeFromCart('${item.product}')">Remove</button>
                </div>
            </div>
        `).join('');
    } else {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
    }
    
    cartTotal.textContent = (currentCart.totalPrice || 0).toFixed(2);
}

async function updateCartItemQty(productId, qty) {
    if (qty < 1) {
        removeFromCart(productId);
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/cart/update`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${currentUser.token}`,
            },
            body: JSON.stringify({ productId, qty: parseInt(qty) }),
        });
        
        if (response.ok) {
            currentCart = await response.json();
            updateCartUI();
        } else {
            const error = await response.json();
            alert(error.message || 'Failed to update cart.');
        }
    } catch (error) {
        console.error('Error updating cart:', error);
        alert('Failed to update cart.');
    }
}

async function removeFromCart(productId) {
    try {
        const response = await fetch(`${API_BASE_URL}/cart/remove/${productId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${currentUser.token}`,
            },
        });
        
        if (response.ok) {
            currentCart = await response.json();
            updateCartUI();
        } else {
            const error = await response.json();
            alert(error.message || 'Failed to remove item from cart.');
        }
    } catch (error) {
        console.error('Error removing from cart:', error);
        alert('Failed to remove item from cart.');
    }
}

async function clearCart() {
    if (!confirm('Are you sure you want to clear your cart?')) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/cart/clear`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${currentUser.token}`,
            },
        });
        
        if (response.ok) {
            currentCart = { cartItems: [], totalPrice: 0, totalItems: 0 };
            updateCartUI();
            alert('Cart cleared!');
        } else {
            const error = await response.json();
            alert(error.message || 'Failed to clear cart.');
        }
    } catch (error) {
        console.error('Error clearing cart:', error);
        alert('Failed to clear cart.');
    }
}

// Load categories and brands for filters
async function loadFilters() {
    try {
        const [categoriesResponse, brandsResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/products/categories`),
            fetch(`${API_BASE_URL}/products/brands`)
        ]);
        
        const categories = await categoriesResponse.json();
        const brands = await brandsResponse.json();
        
        // Populate category filter
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
        
        // Populate brand filter
        brands.forEach(brand => {
            const option = document.createElement('option');
            option.value = brand;
            option.textContent = brand;
            brandFilter.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading filters:', error);
    }
}

// Cart modal event listeners
document.getElementById('clear-cart-btn').addEventListener('click', clearCart);
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (currentCart.cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Check if user is logged in
    if (!currentUser) {
        alert('Please login to proceed with checkout');
        loginModal.style.display = 'block';
        cartModal.style.display = 'none';
        return;
    }
    
    // Store cart data for payment page
    localStorage.setItem('checkoutCart', JSON.stringify(currentCart));
    
    // Redirect to payment page
    window.location.href = 'payment.html';
});

// Category page state
let currentCategoryPage = null;

// Category shortcuts functionality
function initCategoryShortcuts() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            categoryItems.forEach(cat => cat.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Get category from data attribute
            const category = item.getAttribute('data-category');
            const categoryName = item.querySelector('span').textContent;
            
            if (category === '') {
                // "For You" - show home page
                showHomePage();
            } else {
                // Navigate to category page
                showCategoryPage(category, categoryName);
            }
        });
    });
    
    // Set "For You" as active by default
    const forYouItem = document.querySelector('.category-item[data-category=""]');
    if (forYouItem) {
        forYouItem.classList.add('active');
    }
}

// Show home page with all products
function showHomePage() {
    currentCategoryPage = null;
    
    // Reset filters
    currentFilters = {
        keyword: '',
        category: '',
        brand: '',
        minPrice: '',
        maxPrice: '',
        sortBy: 'createdAt',
        sortOrder: 'desc',
        pageNumber: 1
    };
    
    // Reset UI
    searchInput.value = '';
    categoryFilter.value = '';
    brandFilter.value = '';
    priceMin.value = '';
    priceMax.value = '';
    sortBy.value = 'createdAt';
    
    // Update page title and header
    updatePageHeader('Our Products', 'Discover amazing products at great prices');
    
    // Show filters section
    document.querySelector('.filters-section').style.display = 'block';
    
    loadProducts();
}

// Show category-specific page
function showCategoryPage(category, categoryName) {
    currentCategoryPage = category;
    
    // Set category filter
    currentFilters.category = category;
    currentFilters.pageNumber = 1;
    categoryFilter.value = category;
    
    // Update page title and header
    updatePageHeader(`${categoryName} Collection`, `Explore our wide range of ${categoryName.toLowerCase()} products`);
    
    // Show category-specific search placeholder
    searchInput.placeholder = `Search ${categoryName.toLowerCase()}...`;
    
    // Show filters section
    document.querySelector('.filters-section').style.display = 'block';
    
    // Load category products
    loadProducts();
    
    // Scroll to products section
    document.querySelector('.products-section').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Update page header dynamically
function updatePageHeader(title, description) {
    const productsHeader = document.querySelector('.products-header h2');
    const heroTitle = document.querySelector('.hero h1');
    const heroDescription = document.querySelector('.hero p');
    
    if (productsHeader) productsHeader.textContent = title;
    if (heroTitle) heroTitle.textContent = title;
    if (heroDescription) heroDescription.textContent = description;
}

// Initialize
function init() {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        currentUser = JSON.parse(userInfo);
        updateUI();
        loadCart();
    }
    loadProducts();
    loadFilters();
    initCategoryShortcuts();
}

// Start the app
init();

document.addEventListener('DOMContentLoaded', () => {
    // Modal elements
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const closeBtns = document.querySelectorAll('.close-btn');

    // Form elements
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // --- Modal Control ---
    loginBtn.addEventListener('click', () => loginModal.style.display = 'block');
    registerBtn.addEventListener('click', () => registerModal.style.display = 'block');

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        });
    });

    window.addEventListener('click', (event) => {
        if (event.target == loginModal) {
            loginModal.style.display = 'none';
        }
        if (event.target == registerModal) {
            registerModal.style.display = 'none';
        }
    });

    // --- Form Submission ---
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;

        try {
            const res = await fetch('http://localhost:5000/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                alert('Registration successful!');
                localStorage.setItem('userInfo', JSON.stringify(data));
                registerModal.style.display = 'none';
                // Optionally, update UI to show user is logged in
            } else {
                alert(data.message || 'Something went wrong');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Could not connect to server.');
        }
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            const res = await fetch('http://localhost:5000/api/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                alert('Login successful!');
                localStorage.setItem('userInfo', JSON.stringify(data));
                loginModal.style.display = 'none';
                // Optionally, update UI to show user is logged in
            } else {
                alert(data.message || 'Invalid credentials');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Could not connect to server.');
        }
    });
});
