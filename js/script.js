// API URL
const API_URL = 'https://mm-store-backend.onrender.com/api/products';

// Check if user is logged in and update header
function checkUserAuth() {
    const user = localStorage.getItem('user');
    const authLink = document.getElementById('authLink');
    
    if (user) {
        // User is logged in
        const userData = JSON.parse(user);
        authLink.innerHTML = `
            <span style="color: white; margin-right: 1rem;">👤 ${userData.username}</span>
            <a href="#" onclick="logout()" style="color: #e74c3c;">Logout</a>
        `;
    } else {
        // User is not logged in
        authLink.innerHTML = '<a href="login.html">Login</a>';
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        alert('You have been logged out successfully!');
        window.location.reload();
    }
}

// Function to fetch products from backend
async function fetchProducts() {
    try {
        console.log('Fetching products from API...');
        
        const response = await fetch(API_URL);
        const products = await response.json();
        
        console.log('Products received:', products);
        
        // Display products on the page
        displayProducts(products);
        
    } catch (error) {
        console.error('Error fetching products:', error);
        alert('Failed to load products. Make sure the backend server is running!');
    }
}

// Function to display products on the page
function displayProducts(products) {
    const productGrid = document.querySelector('.product-grid');
    
    // Clear existing products
    productGrid.innerHTML = '';
    
    // Create product cards for each product
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}')">Add to Cart</button>
        `;
        
        productGrid.appendChild(productCard);
    });
    
    console.log('Products displayed successfully!');
}

// Function to add item to cart
function addToCart(id, name, price, image) {
    // Get existing cart from localStorage
    let cart = localStorage.getItem('cart');
    cart = cart ? JSON.parse(cart) : [];
    
    // Create product object
    const product = {
        id: id,
        name: name,
        price: price,
        image: image
    };
    
    // Add to cart array
    cart.push(product);
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show confirmation
    alert(`${name} has been added to your cart!\n\nTotal items in cart: ${cart.length}`);
    
    // Log to console
    console.log('Cart contents:', cart);
    
    // Find the button that was clicked and change it temporarily
    const buttons = document.querySelectorAll('.product-card button');
    buttons.forEach(button => {
        if (button.textContent === 'Add to Cart') {
            const productCard = button.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            
            if (productName === name) {
                button.textContent = "Added ✓";
                button.style.backgroundColor = "#27ae60";
                
                setTimeout(() => {
                    button.textContent = "Add to Cart";
                    button.style.backgroundColor = "#3498db";
                }, 2000);
            }
        }
    });
}

// Shop Now button functionality
function setupShopNowButton() {
    const shopNowButton = document.querySelector('.hero button');
    
    if (shopNowButton) {
        shopNowButton.addEventListener('click', function() {
            const productsSection = document.querySelector('.products');
            productsSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('MM Store is ready!');
    
    // Check user authentication
    checkUserAuth();
    
    // Fetch products from backend
    fetchProducts();
    
    // Setup other functionality
    setupShopNowButton();
});