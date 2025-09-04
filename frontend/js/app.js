// Global variables
let products = [];
let filteredProducts = [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const uploadForm = document.getElementById('upload-form');
const contactForm = document.getElementById('contact-form');
const filterBtns = document.querySelectorAll('.filter-btn');
const fileInput = document.getElementById('design-file');
const filePreview = document.getElementById('file-preview');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadProducts();
    setupEventListeners();
    updateCartCount();
    checkAuthStatus();
    
    // Add placeholder hero image
    const heroImg = document.getElementById('hero-img');
    if (heroImg) {
        heroImg.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDUwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjhGOUZBIi8+CjxwYXRoIGQ9Ik0yNTAgMTAwSDE1MEwyMDAgMjAwSDMwMEwyNTAgMTAwWiIgZmlsbD0iI0U3NEMzQyIvPgo8dGV4dCB4PSIyNTAiIHk9IjI2MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmaWxsPSIjMkMzRTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5DdXN0b20gVC1TaGlydHM8L3RleHQ+Cjx0ZXh0IHg9IjI1MCIgeT0iMjkwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM3RjhDOEQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlByZW1pdW0gUXVhbGl0eSBEZXNpZ25zPC90ZXh0Pgo8L3N2Zz4=';
    }
}

function setupEventListeners() {
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts(btn.dataset.filter);
        });
    });

    // File upload preview
    if (fileInput) {
        fileInput.addEventListener('change', handleFilePreview);
    }

    // Upload form
    if (uploadForm) {
        uploadForm.addEventListener('submit', handleUpload);
    }

    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
}

// Product management
async function loadProducts() {
    try {
        showLoading(true);
        const response = await fetch('/api/products');
        if (response.ok) {
            products = await response.json();
            filteredProducts = [...products];
            renderProducts();
        } else {
            showToast('Failed to load products', 'error');
        }
    } catch (error) {
        console.error('Error loading products:', error);
        showToast('Error loading products', 'error');
        // Show sample products for demonstration
        loadSampleProducts();
    } finally {
        showLoading(false);
    }
}

function loadSampleProducts() {
    products = [
        {
            _id: 'sample1',
            title: 'Cool Design T-Shirt',
            description: 'Awesome design perfect for casual wear',
            price: 24.99,
            category: 'unisex',
            imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI4MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjUwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjkwIiB5PSI2MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMzAiIHJ4PSIxMCIgZmlsbD0iIzI3QUU2MCIvPgo8dGV4dCB4PSIxNDAiIHk9IjEzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VC1TaGlydDwvdGV4dD4KPHRleHQgeD0iMTQwIiB5PSIyMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzJDM0U1MCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U2FtcGxlIERlc2lnbjwvdGV4dD4KPC9zdmc+',
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['white', 'black', 'navy'],
            isActive: true
        },
        {
            _id: 'sample2',
            title: 'Vintage Style Tee',
            description: 'Classic vintage design for a retro look',
            price: 27.99,
            category: 'men',
            imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI4MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjUwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjkwIiB5PSI2MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMzAiIHJ4PSIxMCIgZmlsbD0iI0U3NEMzQyIvPgo8dGV4dCB4PSIxNDAiIHk9IjEzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VmludGFnZTwvdGV4dD4KPHRleHQgeD0iMTQwIiB5PSIyMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzJDM0U1MCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TWVuJ3MgU3R5bGU8L3RleHQ+Cjwvc3ZnPg==',
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['black', 'gray', 'navy'],
            isActive: true
        },
        {
            _id: 'sample3',
            title: 'Floral Print Shirt',
            description: 'Beautiful floral design for women',
            price: 29.99,
            category: 'women',
            imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI4MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjUwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjkwIiB5PSI2MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMzAiIHJ4PSIxMCIgZmlsbD0iI0YzOUMxMiIvPgo8dGV4dCB4PSIxNDAiIHk9IjEzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RmxvcmFsPC90ZXh0Pgo8dGV4dCB4PSIxNDAiIHk9IjIyMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjMkMzRTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Xb21lbidzIFN0eWxlPC90ZXh0Pgo8L3N2Zz4=',
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['white', 'pink', 'purple'],
            isActive: true
        }
    ];
    filteredProducts = [...products];
    renderProducts();
}

function filterProducts(category) {
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    renderProducts();
}

function renderProducts() {
    if (!productsGrid) return;

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products"><h3>No products found</h3><p>Try a different category or check back later.</p></div>';
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.imageUrl}" alt="${product.title}" class="product-image" 
                 onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI4MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjUwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjkwIiB5PSI2MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMzAiIHJ4PSIxMCIgZmlsbD0iI0U3NEMzQyIvPgo8dGV4dCB4PSIxNDAiIHk9IjEzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGVlPC90ZXh0Pgo8L3N2Zz4='">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <div class="product-options">
                    <label for="size-${product._id}">Size:</label>
                    <select id="size-${product._id}">
                        ${product.sizes ? product.sizes.map(size => `<option value="${size}">${size}</option>`).join('') : '<option value="M">M</option>'}
                    </select>
                    <label for="color-${product._id}">Color:</label>
                    <select id="color-${product._id}">
                        ${product.colors ? product.colors.map(color => `<option value="${color}">${color.charAt(0).toUpperCase() + color.slice(1)}</option>`).join('') : '<option value="white">White</option>'}
                    </select>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart('${product._id}')">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// File handling
function handleFilePreview(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(e) {
            filePreview.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-width: 200px; max-height: 200px; border-radius: 5px;">`;
        };
        reader.readAsDataURL(file);
    } else {
        filePreview.innerHTML = '';
    }
}

// Form handlers
async function handleUpload(event) {
    event.preventDefault();
    
    const token = getAuthToken();
    if (!token) {
        showToast('Please login to upload designs', 'warning');
        showModal('login-modal');
        return;
    }

    const formData = new FormData(uploadForm);
    
    try {
        showLoading(true);
        const response = await fetch('/api/designs/upload', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        const data = await response.json();
        
        if (response.ok) {
            showToast('Design uploaded successfully!', 'success');
            uploadForm.reset();
            filePreview.innerHTML = '';
            loadProducts(); // Refresh products
        } else {
            showToast(data.message || 'Upload failed', 'error');
        }
    } catch (error) {
        console.error('Upload error:', error);
        showToast('Upload failed. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

async function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    // Simulate form submission
    showLoading(true);
    setTimeout(() => {
        showLoading(false);
        showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        contactForm.reset();
    }, 2000);
}

// Utility functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function showLoading(show) {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.display = show ? 'flex' : 'none';
    }
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Auth utilities
function getAuthToken() {
    return localStorage.getItem('authToken');
}

function checkAuthStatus() {
    const token = getAuthToken();
    const authBtn = document.getElementById('auth-btn');
    
    if (token && authBtn) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload.exp * 1000 > Date.now()) {
                authBtn.textContent = payload.isAdmin ? 'Admin' : 'Profile';
                authBtn.onclick = () => {
                    if (payload.isAdmin) {
                        toggleAdminDashboard();
                    } else {
                        showUserProfile();
                    }
                };
                return;
            }
        } catch (error) {
            console.error('Invalid token:', error);
        }
        localStorage.removeItem('authToken');
    }
    
    if (authBtn) {
        authBtn.textContent = 'Login';
        authBtn.onclick = () => showModal('login-modal');
    }
}

function showUserProfile() {
    showToast('User profile coming soon!', 'info');
}

// Initialize modal event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Close modal when clicking the X
    document.querySelectorAll('.modal .close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
});

// Export functions for global access
window.scrollToSection = scrollToSection;
window.addToCart = function(productId) {
    // This will be handled by cart.js
    if (window.cartManager) {
        window.cartManager.addToCart(productId);
    }
};
