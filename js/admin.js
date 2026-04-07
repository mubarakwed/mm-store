// API URLs
const API_BASE = 'https://mm-store-backend.onrender.com/api';
const PRODUCTS_API = `${API_BASE}/products`;
const ADD_PRODUCT_API = `${API_BASE}/products/add`;
const UPDATE_PRODUCT_API = `${API_BASE}/products/update`;
const DELETE_PRODUCT_API = `${API_BASE}/products/delete`;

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
    } else {
        authLink.innerHTML = '<a href="login.html">Login</a>';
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

// Fetch and display all products
async function loadProducts() {
    try {
        const response = await fetch(PRODUCTS_API);
        const products = await response.json();
        
        displayProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
        alert('Failed to load products!');
    }
}

// Display products in admin panel
function displayProducts(products) {
    const productsList = document.getElementById('adminProductsList');
    
    if (products.length === 0) {
        productsList.innerHTML = '<p style="text-align: center; color: #666;">No products found.</p>';
        return;
    }
    
    let html = '';
    
    products.forEach(product => {
        html += `
            <div class="admin-product-item" id="product-${product.id}">
                <div class="admin-product-info">
                    <div class="admin-product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="admin-product-details">
                        <h4>${product.name}</h4>
                        <p>$${product.price.toFixed(2)}</p>
                    </div>
                </div>
                <div class="admin-product-actions">
                    <button class="admin-edit-btn" onclick="editProduct(${product.id}, '${product.name}', ${product.price}, '${product.image}')">Edit</button>
                    <button class="admin-delete-btn" onclick="deleteProduct(${product.id}, '${product.name}')">Delete</button>
                </div>
            </div>
        `;
    });
    
    productsList.innerHTML = html;
}

// Add new product
const addProductForm = document.getElementById('addProductForm');

addProductForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value;
    
    const productData = {
        name: name,
        price: price,
        image: image
    };
    
    try {
        const response = await fetch(ADD_PRODUCT_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Product added successfully!');
            addProductForm.reset();
            loadProducts(); // Reload products list
        } else {
            alert('Failed to add product: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to add product!');
    }
});

// Edit product
function editProduct(id, name, price, image) {
    const productItem = document.getElementById(`product-${id}`);
    
    productItem.innerHTML = `
        <div class="edit-form">
            <div class="form-group">
                <label>Product Name</label>
                <input type="text" id="edit-name-${id}" value="${name}">
            </div>
            <div class="form-group">
                <label>Price ($)</label>
                <input type="number" id="edit-price-${id}" step="0.01" value="${price}">
            </div>
            <div class="form-group">
                <label>Image URL</label>
                <input type="text" id="edit-image-${id}" value="${image}">
            </div>
            <div class="edit-form-buttons">
                <button class="save-btn" onclick="saveProduct(${id})">Save</button>
                <button class="cancel-btn" onclick="loadProducts()">Cancel</button>
            </div>
        </div>
    `;
}

// Save edited product
async function saveProduct(id) {
    const name = document.getElementById(`edit-name-${id}`).value;
    const price = parseFloat(document.getElementById(`edit-price-${id}`).value);
    const image = document.getElementById(`edit-image-${id}`).value;
    
    const productData = {
        id: id,
        name: name,
        price: price,
        image: image
    };
    
    try {
        const response = await fetch(UPDATE_PRODUCT_API, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Product updated successfully!');
            loadProducts(); // Reload products list
        } else {
            alert('Failed to update product: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to update product!');
    }
}

// Delete product
async function deleteProduct(id, name) {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${DELETE_PRODUCT_API}?id=${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Product deleted successfully!');
            loadProducts(); // Reload products list
        } else {
            alert('Failed to delete product: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to delete product!');
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin panel loaded!');
    
    checkUserAuth();
    loadProducts();
});