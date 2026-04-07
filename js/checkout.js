// API URL
const CREATE_ORDER_API = 'https://mm-store-backend.onrender.com/api/orders/create';
// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Check if user is logged in
function checkUserAuth() {
    const user = localStorage.getItem('user');
    const authLink = document.getElementById('authLink');
    
    if (user) {
        const userData = JSON.parse(user);
        authLink.innerHTML = `
            <span style="color: white; margin-right: 1rem;">👤 ${userData.username}</span>
            <a href="#" onclick="logout()" style="color: #e74c3c;">Logout</a>
        `;
        return userData;
    } else {
        authLink.innerHTML = '<a href="login.html">Login</a>';
        return null;
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        alert('You have been logged out successfully!');
        window.location.href = 'index.html';
    }
}

// Display checkout items
function displayCheckoutItems() {
    const cart = getCart();
    const checkoutItemsDiv = document.getElementById('checkoutItems');
    const checkoutTotalSpan = document.getElementById('checkoutTotal');

    // If cart is empty, redirect to cart page
    if (cart.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'cart.html';
        return;
    }

    let totalPrice = 0;
    let itemsHTML = '';

    cart.forEach(item => {
        totalPrice += item.price;

        itemsHTML += `
            <div class="checkout-item">
                <div class="checkout-item-info">
                    <div class="checkout-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="checkout-item-details">
                        <h4>${item.name}</h4>
                        <p>Qty: 1</p>
                    </div>
                </div>
                <div class="checkout-item-price">$${item.price.toFixed(2)}</div>
            </div>
        `;
    });

    checkoutItemsDiv.innerHTML = itemsHTML;
    checkoutTotalSpan.textContent = '$' + totalPrice.toFixed(2);
}

// Format card number with spaces
document.getElementById('cardNumber').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
});

// Format expiry date
document.getElementById('expiryDate').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    e.target.value = value;
});

// Only allow numbers in CVV
document.getElementById('cvv').addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '');
});

// Handle payment form submission
const paymentForm = document.getElementById('paymentForm');

paymentForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Check if user is logged in
    const user = checkUserAuth();
    if (!user) {
        alert('Please login to complete your order!');
        window.location.href = 'login.html';
        return;
    }

    // Get form values
    const cardName = document.getElementById('cardName').value;
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;

    // Validate card number (simple validation)
    if (cardNumber.length !== 16) {
        alert('Please enter a valid 16-digit card number!');
        return;
    }

    // Validate expiry date
    if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
        alert('Please enter expiry date in MM/YY format!');
        return;
    }

    // Validate CVV
    if (cvv.length !== 3) {
        alert('Please enter a valid 3-digit CVV!');
        return;
    }

    // Simulate payment processing
    const paymentBtn = document.querySelector('.payment-btn');
    paymentBtn.textContent = 'Processing Payment...';
    paymentBtn.disabled = true;

    // Simulate payment delay (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Check if test card was used
    if (cardNumber === '4242424242424242') {
        // Payment successful - create order
        await createOrder(user.id);
    } else {
        alert('Payment declined! Please use test card: 4242 4242 4242 4242');
        paymentBtn.textContent = 'Complete Payment';
        paymentBtn.disabled = false;
    }
});

// Create order after successful payment
async function createOrder(userId) {
    const cart = getCart();

    // Prepare order items
    const orderItems = cart.map(item => ({
        product_id: item.id,
        product_name: item.name,
        product_price: item.price,
        product_image: item.image,
        quantity: 1
    }));

    // Create order data
    const orderData = {
        user_id: userId,
        items: orderItems
    };

    try {
        const response = await fetch(CREATE_ORDER_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });

        const data = await response.json();

        if (data.success) {
            // Clear cart
            localStorage.removeItem('cart');

            // Show success message
            alert('🎉 Payment Successful!\n\nYour order has been placed successfully!\nOrder confirmation has been sent to your email.');

            // Redirect to orders page
            window.location.href = 'orders.html';
        } else {
            alert('Order creation failed: ' + data.message);
            const paymentBtn = document.querySelector('.payment-btn');
            paymentBtn.textContent = 'Complete Payment';
            paymentBtn.disabled = false;
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to create order. Please try again!');
        const paymentBtn = document.querySelector('.payment-btn');
        paymentBtn.textContent = 'Complete Payment';
        paymentBtn.disabled = false;
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Checkout page loaded!');
    
    checkUserAuth();
    displayCheckoutItems();
});