// Authentication manager
class AuthManager {
    constructor() {
        this.initialize();
    }

    initialize() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', this.handleLogin.bind(this));
        }

        // Register form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', this.handleRegister.bind(this));
        }

        // Modal switches
        const showRegister = document.getElementById('show-register');
        if (showRegister) {
            showRegister.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchToRegister();
            });
        }

        const showLogin = document.getElementById('show-login');
        if (showLogin) {
            showLogin.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchToLogin();
            });
        }
    }

    async handleLogin(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const loginData = {
            email: formData.get('email'),
            password: formData.get('password')
        };

        try {
            showLoading(true);
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(loginData)
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                showToast('Login successful!', 'success');
                hideModal('login-modal');
                checkAuthStatus();
                
                // Redirect admin to dashboard
                if (data.user.isAdmin) {
                    setTimeout(() => {
                        toggleAdminDashboard();
                    }, 1000);
                }
            } else {
                showToast(data.message || 'Login failed', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            showToast('Login failed. Please try again.', 'error');
        } finally {
            showLoading(false);
        }
    }

    async handleRegister(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const registerData = {
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password')
        };

        // Basic validation
        if (registerData.password.length < 6) {
            showToast('Password must be at least 6 characters long', 'error');
            return;
        }

        try {
            showLoading(true);
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(registerData)
            });

            const data = await response.json();

            if (response.ok) {
                showToast('Registration successful! Please login.', 'success');
                this.switchToLogin();
                document.getElementById('register-form').reset();
            } else {
                showToast(data.message || 'Registration failed', 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            showToast('Registration failed. Please try again.', 'error');
        } finally {
            showLoading(false);
        }
    }

    switchToRegister() {
        hideModal('login-modal');
        showModal('register-modal');
    }

    switchToLogin() {
        hideModal('register-modal');
        showModal('login-modal');
    }

    logout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        showToast('Logged out successfully', 'success');
        checkAuthStatus();
        
        // Hide admin dashboard if open
        const adminDashboard = document.getElementById('admin-dashboard');
        if (adminDashboard && adminDashboard.style.display !== 'none') {
            adminDashboard.style.display = 'none';
        }
    }

    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }

    isAuthenticated() {
        const token = localStorage.getItem('authToken');
        if (!token) return false;
        
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp * 1000 > Date.now();
        } catch {
            return false;
        }
    }

    isAdmin() {
        const user = this.getCurrentUser();
        return user && user.isAdmin;
    }
}

// Create global auth manager instance
const authManager = new AuthManager();

// Global functions
function logout() {
    authManager.logout();
}

function getCurrentUser() {
    return authManager.getCurrentUser();
}

function isAuthenticated() {
    return authManager.isAuthenticated();
}

function isAdmin() {
    return authManager.isAdmin();
}

// Export for global access
window.authManager = authManager;
window.logout = logout;
window.getCurrentUser = getCurrentUser;
window.isAuthenticated = isAuthenticated;
window.isAdmin = isAdmin;
