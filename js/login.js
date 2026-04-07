// API URL
const API_URL = 'https://mm-store-backend.onrender.com/api/login';

// Get form element
const loginForm = document.getElementById('loginForm');

// Handle form submission
loginForm.addEventListener('submit', async function(e) {
    e.preventDefault(); // Prevent form from reloading page

    // Get form values
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Validate input
    if (email === '' || password === '') {
        alert('Please fill in all fields!');
        return;
    }

    // Create request data
    const loginData = {
        email: email,
        password: password
    };

    try {
        console.log('Sending login request...');

        // Send POST request to backend
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginData)
        });

        // Parse response
        const data = await response.json();

        console.log('Response:', data);

        if (data.success) {
            // Login successful
            alert('Login successful! Welcome back ' + data.user.username + '!');
            
            // Save user to localStorage
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Redirect to homepage
            window.location.href = 'index.html';
        } else {
            // Login failed
            alert('Login failed: ' + data.message);
        }

    } catch (error) {
        console.error('Error:', error);
        alert('Login failed. Please make sure the backend server is running!');
    }
});

console.log('Login page loaded!');