const API_BASE_URL = 'http://localhost:8080';

// Toggle between login and register forms
function toggleForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    loginForm.classList.toggle('active');
    registerForm.classList.toggle('active');
    
    // Clear messages and forms
    clearMessages();
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();
}

// Clear all messages
function clearMessages() {
    document.getElementById('login-message').textContent = '';
    document.getElementById('login-message').className = 'message';
    document.getElementById('register-message').textContent = '';
    document.getElementById('register-message').className = 'message';
    document.getElementById('dashboard-message').textContent = '';
    document.getElementById('dashboard-message').className = 'message';
}

// Show message (success or error)
function showMessage(elementId, message, isError = false) {
    const messageEl = document.getElementById(elementId);
    messageEl.textContent = message;
    messageEl.className = 'message ' + (isError ? 'error' : 'success');
}

// Handle login
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Save token and username to localStorage
            localStorage.setItem('jwtToken', data.token);
            localStorage.setItem('username', data.username);
            
            // Show dashboard
            showDashboard(data.username, data.token);
            showMessage('dashboard-message', data.message || 'Login successful!');
        } else {
            showMessage('login-message', data.message || 'Login failed', true);
        }
    } catch (error) {
        showMessage('login-message', 'Error: Unable to connect to server. Make sure the backend is running on port 8080.', true);
        console.error('Login error:', error);
    }
});

// Handle registration
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    
    // Validate passwords match
    if (password !== confirm) {
        showMessage('register-message', 'Passwords do not match', true);
        return;
    }
    
    // Validate password strength
    if (password.length < 6) {
        showMessage('register-message', 'Password must be at least 6 characters long', true);
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Save token and username to localStorage
            localStorage.setItem('jwtToken', data.token);
            localStorage.setItem('username', data.username);
            
            // Show dashboard
            showDashboard(data.username, data.token);
            showMessage('dashboard-message', 'Registration successful! Welcome!');
        } else {
            showMessage('register-message', data.message || 'Registration failed', true);
        }
    } catch (error) {
        showMessage('register-message', 'Error: Unable to connect to server. Make sure the backend is running on port 8080.', true);
        console.error('Registration error:', error);
    }
});

// Show dashboard
function showDashboard(username, token) {
    // Hide login and register forms
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.remove('active');
    
    // Show dashboard
    document.getElementById('dashboard').classList.add('active');
    
    // Set username and token
    document.getElementById('username-display').textContent = username;
    document.getElementById('token-display').value = token;
}

// Copy token to clipboard
function copyToken() {
    const tokenDisplay = document.getElementById('token-display');
    tokenDisplay.select();
    document.execCommand('copy');
    showMessage('dashboard-message', 'Token copied to clipboard!');
    setTimeout(() => clearMessages(), 3000);
}

// Fetch protected data
async function fetchProtectedData() {
    const token = localStorage.getItem('jwtToken');
    const protectedDataEl = document.getElementById('protected-data');
    
    if (!token) {
        showMessage('dashboard-message', 'No token found. Please login again.', true);
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/protected`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        });
        
        const data = await response.json();
        
        protectedDataEl.classList.add('show');
        
        if (response.ok) {
            protectedDataEl.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
            protectedDataEl.classList.remove('error');
        } else {
            protectedDataEl.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
            protectedDataEl.classList.add('error');
        }
    } catch (error) {
        protectedDataEl.classList.add('show', 'error');
        protectedDataEl.innerHTML = `<pre>Error: Unable to fetch protected data. ${error.message}</pre>`;
    }
}

// Logout
function logout() {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('username');
    
    // Hide dashboard
    document.getElementById('dashboard').classList.remove('active');
    
    // Show login form
    document.getElementById('loginForm').classList.add('active');
    
    // Clear forms and messages
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();
    clearMessages();
    
    showMessage('login-message', 'You have been logged out successfully');
}

// Check if user is already logged in
window.addEventListener('load', () => {
    const token = localStorage.getItem('jwtToken');
    const username = localStorage.getItem('username');
    
    if (token && username) {
        showDashboard(username, token);
    }
});
