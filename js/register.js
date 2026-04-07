// API URL
const API_URL = 'https://mm-store-backend.onrender.com/api/register';

// Get form element
const registerForm = document.getElementById('registerForm');

// Handle form submission
registerForm.addEventListener('submit', async function(e) {
    e.preventDefault(); // Prevent form from reloading page

    // Get form values
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validate passwords match
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    // Validate password length
    if (password.length < 6) {
        alert('Password must be at least 6 characters long!');
        return;
    }

    // Create request data
    const userData = {
        username: username,
        email: email,
        password: password
    };

    try {
        console.log('Sending registration request...');

        // Send POST request to backend
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        // Parse response
        const data = await response.json();

        console.log('Response:', data);

        if (data.success) {
            // Registration successful
            alert('Registration successful! Welcome ' + data.user.username + '!');
            
            // Save user to localStorage
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Redirect to homepage
            window.location.href = 'index.html';
        } else {
            // Registration failed
            alert('Registration failed: ' + data.message);
        }

    } catch (error) {
        console.error('Error:', error);
        alert('Registration failed. Please make sure the backend server is running!');
    }
});

console.log('Register page loaded!');