// API URL
const ORDERS_API = 'https://mm-store-backend.onrender.com/api/orders/user';

// Check if user is logged in and update header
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

// Fetch and display user orders
async function loadOrders() {
    const user = checkUserAuth();
    
    // If user is not logged in
    if (!user) {
        displayNotLoggedIn();
        return;
    }
    
    try {
        const response = await fetch(`${ORDERS_API}?user_id=${user.id}`);
        const orders = await response.json();
        
        console.log('Orders received:', orders);
        
        displayOrders(orders);
        
    } catch (error) {
        console.error('Error loading orders:', error);
        alert('Failed to load orders!');
    }
}

// Display when user is not logged in
function displayNotLoggedIn() {
    const ordersList = document.getElementById('ordersList');
    ordersList.innerHTML = `
        <div class="no-orders">
            <h3>Please login to view your orders</h3>
            <a href="login.html">Login Now</a>
        </div>
    `;
}

// Display orders
function displayOrders(orders) {
    const ordersList = document.getElementById('ordersList');
    
    // If no orders
    if (!orders || orders.length === 0) {
        ordersList.innerHTML = `
            <div class="no-orders">
                <h3>You haven't placed any orders yet</h3>
                <p>Start shopping to see your orders here!</p>
                <a href="index.html">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    // Build orders HTML
    let ordersHTML = '';
    
    orders.forEach(order => {
        // Determine status class
        let statusClass = 'pending';
        if (order.status === 'Processing') statusClass = 'processing';
        if (order.status === 'Completed') statusClass = 'completed';
        
        // Build order items HTML
        let itemsHTML = '';
        if (order.items && order.items.length > 0) {
            order.items.forEach(item => {
                itemsHTML += `
                    <div class="order-item">
                        <div class="order-item-info">
                            <div class="order-item-image">
                                <img src="${item.product_image || 'https://via.placeholder.com/50'}" alt="${item.product_name}">
                            </div>
                            <div class="order-item-details">
                                <h4>${item.product_name}</h4>
                                <p>Quantity: ${item.quantity}</p>
                            </div>
                        </div>
                        <div class="order-item-price">$${item.product_price.toFixed(2)}</div>
                    </div>
                `;
            });
        }
        
        ordersHTML += `
            <div class="order-card">
                <div class="order-header">
                    <div class="order-info">
                        <h3>Order #${order.id}</h3>
                        <p>Placed on: ${order.created_at}</p>
                    </div>
                    <span class="order-status ${statusClass}">${order.status}</span>
                </div>
                <div class="order-items">
                    ${itemsHTML}
                </div>
                <div class="order-total">
                    <h3>Total: <span>$${order.total_price.toFixed(2)}</span></h3>
                </div>
            </div>
        `;
    });
    
    ordersList.innerHTML = ordersHTML;
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Orders page loaded!');
    loadOrders();
});