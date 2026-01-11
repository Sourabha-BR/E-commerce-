// Payment page JavaScript
const API_BASE_URL = 'http://localhost:5000/api';
let selectedPaymentMethod = null;
let orderData = null;

// Initialize payment page
document.addEventListener('DOMContentLoaded', function() {
    loadOrderData();
    setupPaymentOptions();
    setupCardForm();
    setupPayButton();
});

// Load order data from localStorage or redirect if no cart
function loadOrderData() {
    const cartData = localStorage.getItem('checkoutCart');
    if (!cartData) {
        alert('No items in cart. Redirecting to home page.');
        window.location.href = 'index.html';
        return;
    }
    
    orderData = JSON.parse(cartData);
    displayOrderSummary();
}

// Display order summary
function displayOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    
    // Display order items
    orderItemsContainer.innerHTML = orderData.cartItems.map(item => `
        <div class="order-item">
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-details">Qty: ${item.qty} × ₹${item.price}</div>
            </div>
            <div class="item-price">₹${(item.price * item.qty).toFixed(2)}</div>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = orderData.totalPrice;
    const shipping = subtotal > 500 ? 0 : 50; // Free shipping over ₹500
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + shipping + tax;
    
    // Update display
    subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
    shippingElement.textContent = shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`;
    taxElement.textContent = `₹${tax.toFixed(2)}`;
    totalElement.textContent = `₹${total.toFixed(2)}`;
    
    // Store final total for payment
    orderData.finalTotal = total;
    orderData.shipping = shipping;
    orderData.tax = tax;
}

// Setup payment option selection
function setupPaymentOptions() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    const cardForm = document.getElementById('card-form');
    const payButton = document.getElementById('pay-button');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all options
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            option.classList.add('selected');
            
            // Get selected payment method
            selectedPaymentMethod = option.dataset.method;
            
            // Show/hide card form based on selection
            if (selectedPaymentMethod === 'creditcard' || selectedPaymentMethod === 'debitcard') {
                cardForm.classList.add('active');
            } else {
                cardForm.classList.remove('active');
            }
            
            // Update pay button
            updatePayButton();
        });
    });
}

// Setup card form validation
function setupCardForm() {
    const cardNumberInput = document.getElementById('card-number');
    const expiryDateInput = document.getElementById('expiry-date');
    const cvvInput = document.getElementById('cvv');
    
    // Format card number
    cardNumberInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
    
    // Format expiry date
    expiryDateInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });
    
    // CVV validation
    cvvInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });
}

// Update pay button based on selection
function updatePayButton() {
    const payButton = document.getElementById('pay-button');
    
    if (!selectedPaymentMethod) {
        payButton.disabled = true;
        payButton.textContent = 'Select Payment Method';
        return;
    }
    
    // Check if card form is required and filled
    if (selectedPaymentMethod === 'creditcard' || selectedPaymentMethod === 'debitcard') {
        const cardNumber = document.getElementById('card-number').value;
        const expiryDate = document.getElementById('expiry-date').value;
        const cvv = document.getElementById('cvv').value;
        const cardholderName = document.getElementById('cardholder-name').value;
        
        if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
            payButton.disabled = true;
            payButton.textContent = 'Fill Card Details';
            return;
        }
    }
    
    payButton.disabled = false;
    payButton.textContent = `Pay ₹${orderData.finalTotal.toFixed(2)}`;
}

// Setup pay button
function setupPayButton() {
    const payButton = document.getElementById('pay-button');
    
    payButton.addEventListener('click', processPayment);
    
    // Listen for card form changes
    const cardInputs = document.querySelectorAll('#card-form input');
    cardInputs.forEach(input => {
        input.addEventListener('input', updatePayButton);
    });
}

// Process payment
async function processPayment() {
    if (!selectedPaymentMethod) {
        alert('Please select a payment method');
        return;
    }
    
    const loadingDiv = document.getElementById('loading');
    const payButton = document.getElementById('pay-button');
    
    // Show loading
    loadingDiv.classList.add('active');
    payButton.disabled = true;
    
    try {
        // Simulate payment processing
        await simulatePaymentProcessing();
        
        // Create order in backend
        const orderResult = await createOrder();
        
        if (orderResult.success) {
            // Clear cart
            localStorage.removeItem('checkoutCart');
            localStorage.removeItem('cart');
            
            // Redirect to success page
            window.location.href = `payment-success.html?orderId=${orderResult.orderId}`;
        } else {
            throw new Error(orderResult.message || 'Payment failed');
        }
        
    } catch (error) {
        console.error('Payment error:', error);
        alert('Payment failed: ' + error.message);
        loadingDiv.classList.remove('active');
        payButton.disabled = false;
    }
}

// Simulate payment processing (replace with actual payment gateway integration)
function simulatePaymentProcessing() {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate random success/failure (90% success rate)
            if (Math.random() > 0.1) {
                resolve({ success: true, transactionId: 'TXN' + Date.now() });
            } else {
                throw new Error('Payment gateway error');
            }
        }, 2000); // 2 second delay
    });
}

// Create order in backend
async function createOrder() {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    
    const orderPayload = {
        orderItems: orderData.cartItems.map(item => ({
            name: item.name,
            qty: item.qty,
            image: item.image,
            price: item.price,
            product: item._id
        })),
        shippingAddress: {
            address: '123 Main St', // You can add address form later
            city: 'Mumbai',
            postalCode: '400001',
            country: 'India'
        },
        paymentMethod: selectedPaymentMethod,
        itemsPrice: orderData.totalPrice,
        taxPrice: orderData.tax,
        shippingPrice: orderData.shipping,
        totalPrice: orderData.finalTotal
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userInfo.token || ''}`
            },
            body: JSON.stringify(orderPayload)
        });
        
        if (response.ok) {
            const order = await response.json();
            return { success: true, orderId: order._id };
        } else {
            // If backend order creation fails, still proceed (for demo)
            return { success: true, orderId: 'ORDER' + Date.now() };
        }
    } catch (error) {
        console.error('Order creation error:', error);
        // Still proceed for demo purposes
        return { success: true, orderId: 'ORDER' + Date.now() };
    }
}

// Get payment method display name
function getPaymentMethodName(method) {
    const names = {
        'phonepe': 'PhonePe',
        'googlepay': 'Google Pay',
        'creditcard': 'Credit Card',
        'debitcard': 'Debit Card'
    };
    return names[method] || method;
}
