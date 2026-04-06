// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Display cart items
function displayCart() {
    const cart = getCart();
    const cartItemsDiv = document.getElementById('cart-items');
    const totalItemsSpan = document.getElementById('total-items');
    const totalPriceSpan = document.getElementById('total-price');

    // If cart is empty
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        totalItemsSpan.textContent = '0';
        totalPriceSpan.textContent = '$0.00';
        return;
    }

    // Calculate totals
    let totalItems = cart.length;
    let totalPrice = 0;

    // Build cart HTML
    let cartHTML = '';

    cart.forEach((item, index) => {
        totalPrice += item.price;

        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h3>${item.name}</h3>
                        <p>$${item.price.toFixed(2)}</p>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    // Update the page
    cartItemsDiv.innerHTML = cartHTML;
    totalItemsSpan.textContent = totalItems;
    totalPriceSpan.textContent = '$' + totalPrice.toFixed(2);
}

// Remove item from cart
function removeFromCart(index) {
    let cart = getCart();
    
    // Remove item at index
    cart.splice(index, 1);
    
    // Save updated cart
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Refresh display
    displayCart();
    
    // Show confirmation
    alert('Item removed from cart');
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Display cart on page load
    displayCart();

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', function() {
        const cart = getCart();
        
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        // Check if user is logged in
        const user = localStorage.getItem('user');
        if (!user) {
            alert('Please login to proceed to checkout!');
            window.location.href = 'login.html';
            return;
        }

        // Redirect to checkout page
        window.location.href = 'checkout.html';
    });
});

console.log('Cart page loaded!');