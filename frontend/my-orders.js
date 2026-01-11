// My Orders JavaScript
const API_BASE_URL = 'http://localhost:5000/api';
let userOrders = [];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    checkUserAuthentication();
    loadUserOrders();
});

// Check if user is logged in
function checkUserAuthentication() {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
        alert('Please login to view your orders');
        window.location.href = 'index.html';
        return;
    }
}

// Load user's orders
async function loadUserOrders() {
    const loadingDiv = document.getElementById('loading');
    const ordersContainer = document.getElementById('orders-container');
    const emptyState = document.getElementById('empty-state');
    
    try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        
        // Try to fetch from backend
        const response = await fetch(`${API_BASE_URL}/orders/myorders`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userInfo.token}`
            }
        });
        
        if (response.ok) {
            userOrders = await response.json();
        } else {
            // Generate sample orders for demo
            userOrders = generateSampleUserOrders(userInfo);
        }
        
        // Hide loading
        loadingDiv.style.display = 'none';
        
        if (userOrders.length === 0) {
            emptyState.style.display = 'block';
        } else {
            ordersContainer.style.display = 'block';
            displayOrders();
            updateOrderStats();
        }
        
    } catch (error) {
        console.error('Error loading orders:', error);
        
        // Generate sample orders for demo
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        userOrders = generateSampleUserOrders(userInfo);
        
        loadingDiv.style.display = 'none';
        
        if (userOrders.length === 0) {
            emptyState.style.display = 'block';
        } else {
            ordersContainer.style.display = 'block';
            displayOrders();
            updateOrderStats();
        }
    }
}

// Generate sample orders for demo
function generateSampleUserOrders(userInfo) {
    const sampleOrders = [
        {
            _id: 'ORDER' + Date.now(),
            orderItems: [
                { name: 'Smartphone', qty: 1, price: 25000, image: '/images/products/phone.jpg' },
                { name: 'Phone Case', qty: 1, price: 500, image: '/images/products/case.jpg' }
            ],
            totalPrice: 25500,
            paymentMethod: 'creditcard',
            isPaid: true,
            isDelivered: false,
            createdAt: new Date().toISOString(),
            shippingAddress: {
                address: '123 Main St',
                city: 'Mumbai',
                postalCode: '400001',
                country: 'India'
            }
        },
        {
            _id: 'ORDER' + (Date.now() - 86400000),
            orderItems: [
                { name: 'Laptop', qty: 1, price: 55000, image: '/images/products/laptop.jpg' },
                { name: 'Mouse', qty: 1, price: 1500, image: '/images/products/mouse.jpg' }
            ],
            totalPrice: 56500,
            paymentMethod: 'phonepe',
            isPaid: true,
            isDelivered: true,
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            deliveredAt: new Date(Date.now() - 43200000).toISOString(),
            shippingAddress: {
                address: '456 Oak Ave',
                city: 'Mumbai',
                postalCode: '400002',
                country: 'India'
            }
        },
        {
            _id: 'ORDER' + (Date.now() - 172800000),
            orderItems: [
                { name: 'T-Shirt', qty: 2, price: 800, image: '/images/products/tshirt.jpg' },
                { name: 'Jeans', qty: 1, price: 2500, image: '/images/products/jeans.jpg' }
            ],
            totalPrice: 4100,
            paymentMethod: 'googlepay',
            isPaid: false,
            isDelivered: false,
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            shippingAddress: {
                address: '789 Pine Rd',
                city: 'Mumbai',
                postalCode: '400003',
                country: 'India'
            }
        }
    ];
    
    return sampleOrders;
}

// Display orders
function displayOrders() {
    const ordersContainer = document.getElementById('orders-container');
    
    ordersContainer.innerHTML = userOrders.map(order => {
        const status = getOrderStatus(order);
        const statusClass = `status-${status}`;
        const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Calculate delivery date
        const deliveryInfo = getDeliveryInfo(order);
        
        return `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <div class="order-id">Order #${order._id.slice(-8)}</div>
                        <div class="order-date">Placed on ${orderDate}</div>
                    </div>
                    <div class="order-status ${statusClass}">${status}</div>
                </div>
                
                <div class="order-details">
                    <div class="order-info">
                        <div class="info-item">
                            <span class="info-label">Payment Method:</span>
                            <span class="info-value">${getPaymentMethodName(order.paymentMethod)}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Total Amount:</span>
                            <span class="info-value">₹${order.totalPrice.toFixed(2)}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Items:</span>
                            <span class="info-value">${order.orderItems.length} item(s)</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Shipping Address:</span>
                            <span class="info-value">${order.shippingAddress?.city || 'Mumbai'}</span>
                        </div>
                    </div>
                    
                    <div class="delivery-info">
                        <div class="delivery-title">${deliveryInfo.title}</div>
                        <div class="delivery-date">${deliveryInfo.date}</div>
                        <div class="delivery-note">${deliveryInfo.note}</div>
                    </div>
                </div>
                
                <div class="order-items">
                    <div class="items-title">Order Items</div>
                    ${order.orderItems.map(item => `
                        <div class="item">
                            <div>
                                <div class="item-name">${item.name}</div>
                                <div class="item-qty">Quantity: ${item.qty}</div>
                            </div>
                            <div class="item-price">₹${(item.price * item.qty).toFixed(2)}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="order-total">
                    <div class="total-amount">Total: ₹${order.totalPrice.toFixed(2)}</div>
                </div>
            </div>
        `;
    }).join('');
}

// Get order status
function getOrderStatus(order) {
    if (order.isDelivered) return 'delivered';
    if (order.isPaid) return 'paid';
    return 'pending';
}

// Get payment method display name
function getPaymentMethodName(method) {
    const methods = {
        'phonepe': 'PhonePe',
        'googlepay': 'Google Pay',
        'creditcard': 'Credit Card',
        'debitcard': 'Debit Card'
    };
    return methods[method] || method;
}

// Get delivery information
function getDeliveryInfo(order) {
    if (order.isDelivered && order.deliveredAt) {
        const deliveredDate = new Date(order.deliveredAt).toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        return {
            title: '✅ Delivered',
            date: `Delivered on ${deliveredDate}`,
            note: 'Your order has been successfully delivered!'
        };
    } else if (order.isPaid) {
        // Calculate expected delivery (3-7 days from order date)
        const orderDate = new Date(order.createdAt);
        const deliveryDays = Math.floor(Math.random() * 5) + 3; // 3-7 days
        const expectedDelivery = new Date(orderDate);
        expectedDelivery.setDate(orderDate.getDate() + deliveryDays);
        
        const deliveryDateStr = expectedDelivery.toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        return {
            title: '🚚 Out for Delivery',
            date: `Expected delivery: ${deliveryDateStr}`,
            note: 'Your order is being processed and will be delivered soon!'
        };
    } else {
        return {
            title: '⏳ Payment Pending',
            date: 'Delivery will start after payment',
            note: 'Please complete your payment to process this order.'
        };
    }
}

// Update order statistics
function updateOrderStats() {
    const totalOrders = userOrders.length;
    const pendingOrders = userOrders.filter(order => !order.isPaid).length;
    const deliveredOrders = userOrders.filter(order => order.isDelivered).length;
    
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('pending-orders').textContent = pendingOrders;
    document.getElementById('delivered-orders').textContent = deliveredOrders;
}
