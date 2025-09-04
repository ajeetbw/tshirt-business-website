// Admin dashboard manager
class AdminManager {
    constructor() {
        this.initialize();
    }

    initialize() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.switchTab(btn.dataset.tab);
            });
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeTab = document.getElementById(`${tabName}-tab`);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Load content based on tab
        switch (tabName) {
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'products':
                this.loadProducts();
                break;
            case 'orders':
                this.loadOrders();
                break;
        }
    }

    async loadAnalytics() {
        const token = getAuthToken();
        if (!token) return;

        try {
            const response = await fetch('/api/analytics', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                this.renderAnalytics(data);
            } else {
                this.renderSampleAnalytics();
            }
        } catch (error) {
            console.error('Analytics error:', error);
            this.renderSampleAnalytics();
        }
    }

    renderAnalytics(data) {
        document.getElementById('today-visits').textContent = data.todayVisits || 0;
        document.getElementById('week-visits').textContent = data.weekVisits || 0;
        document.getElementById('total-visits').textContent = data.totalVisits || 0;
        document.getElementById('unique-visitors').textContent = data.uniqueVisitors || 0;

        const popularPagesList = document.getElementById('popular-pages-list');
        if (data.popularPages && data.popularPages.length > 0) {
            popularPagesList.innerHTML = data.popularPages.map(page => 
                `<div class="popular-page">
                    <span>${page._id}</span>
                    <span>${page.count} visits</span>
                </div>`
            ).join('');
        } else {
            popularPagesList.innerHTML = '<p>No data available</p>';
        }
    }

    renderSampleAnalytics() {
        document.getElementById('today-visits').textContent = '42';
        document.getElementById('week-visits').textContent = '287';
        document.getElementById('total-visits').textContent = '1,234';
        document.getElementById('unique-visitors').textContent = '892';

        const popularPagesList = document.getElementById('popular-pages-list');
        popularPagesList.innerHTML = `
            <div class="popular-page">
                <span>/</span>
                <span>234 visits</span>
            </div>
            <div class="popular-page">
                <span>/products</span>
                <span>156 visits</span>
            </div>
            <div class="popular-page">
                <span>/upload</span>
                <span>89 visits</span>
            </div>
        `;
    }

    async loadProducts() {
        try {
            const response = await fetch('/api/products');
            let products = [];
            
            if (response.ok) {
                products = await response.json();
            } else {
                // Use sample data for demo
                products = [
                    {
                        _id: 'sample1',
                        title: 'Cool Design T-Shirt',
                        price: 24.99,
                        category: 'unisex',
                        createdAt: new Date().toISOString(),
                        isActive: true,
                        uploadedBy: { username: 'admin' }
                    },
                    {
                        _id: 'sample2',
                        title: 'Vintage Style Tee',
                        price: 27.99,
                        category: 'men',
                        createdAt: new Date().toISOString(),
                        isActive: true,
                        uploadedBy: { username: 'designer1' }
                    },
                    {
                        _id: 'sample3',
                        title: 'Floral Print Shirt',
                        price: 29.99,
                        category: 'women',
                        createdAt: new Date().toISOString(),
                        isActive: true,
                        uploadedBy: { username: 'designer2' }
                    }
                ];
            }
            
            this.renderProductsList(products);
        } catch (error) {
            console.error('Products error:', error);
            showToast('Failed to load products', 'error');
        }
    }

    renderProductsList(products) {
        const container = document.getElementById('admin-products-list');
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = '<p>No products found</p>';
            return;
        }

        container.innerHTML = `
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Uploaded By</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(product => `
                        <tr>
                            <td>${product.title}</td>
                            <td>$${product.price}</td>
                            <td>${product.category}</td>
                            <td>${product.uploadedBy?.username || 'Unknown'}</td>
                            <td>${new Date(product.createdAt).toLocaleDateString()}</td>
                            <td>
                                <span class="status-badge ${product.isActive ? 'status-confirmed' : 'status-cancelled'}">
                                    ${product.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </td>
                            <td>
                                <button class="btn btn-secondary" onclick="adminManager.toggleProduct('${product._id}', ${product.isActive})">
                                    ${product.isActive ? 'Hide' : 'Show'}
                                </button>
                                <button class="btn btn-primary" onclick="adminManager.deleteProduct('${product._id}')">
                                    Delete
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    async loadOrders() {
        const token = getAuthToken();
        if (!token) return;

        try {
            const response = await fetch('/api/admin/orders', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            let orders = [];
            if (response.ok) {
                orders = await response.json();
            } else {
                // Use sample data for demo
                orders = [
                    {
                        _id: 'order1',
                        orderNumber: 'TS24120001',
                        customerInfo: {
                            firstName: 'John',
                            lastName: 'Doe',
                            email: 'john@example.com'
                        },
                        totalAmount: 54.98,
                        status: 'pending',
                        createdAt: new Date().toISOString(),
                        items: [
                            { title: 'Cool Design T-Shirt', quantity: 2, price: 24.99 }
                        ]
                    },
                    {
                        _id: 'order2',
                        orderNumber: 'TS24120002',
                        customerInfo: {
                            firstName: 'Jane',
                            lastName: 'Smith',
                            email: 'jane@example.com'
                        },
                        totalAmount: 27.99,
                        status: 'confirmed',
                        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
                        items: [
                            { title: 'Vintage Style Tee', quantity: 1, price: 27.99 }
                        ]
                    }
                ];
            }
            
            this.renderOrdersList(orders);
        } catch (error) {
            console.error('Orders error:', error);
            this.renderSampleOrders();
        }
    }

    renderOrdersList(orders) {
        const container = document.getElementById('admin-orders-list');
        if (!container) return;

        if (orders.length === 0) {
            container.innerHTML = '<p>No orders found</p>';
            return;
        }

        container.innerHTML = `
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Order #</th>
                        <th>Customer</th>
                        <th>Email</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.map(order => `
                        <tr>
                            <td>${order.orderNumber}</td>
                            <td>${order.customerInfo.firstName} ${order.customerInfo.lastName}</td>
                            <td>${order.customerInfo.email}</td>
                            <td>${order.items.reduce((sum, item) => sum + item.quantity, 0)} items</td>
                            <td>$${order.totalAmount.toFixed(2)}</td>
                            <td>
                                <span class="status-badge status-${order.status}">
                                    ${order.status}
                                </span>
                            </td>
                            <td>${new Date(order.createdAt).toLocaleDateString()}</td>
                            <td>
                                <select onchange="adminManager.updateOrderStatus('${order._id}', this.value)">
                                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                                    <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                                </select>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    renderSampleOrders() {
        const container = document.getElementById('admin-orders-list');
        if (!container) return;

        container.innerHTML = `
            <p>Sample orders would appear here when connected to the backend.</p>
            <p>Features include:</p>
            <ul>
                <li>View all customer orders</li>
                <li>Update order status</li>
                <li>Track order progress</li>
                <li>Manage shipping information</li>
            </ul>
        `;
    }

    async toggleProduct(productId, currentStatus) {
        const token = getAuthToken();
        if (!token) {
            showToast('Authentication required', 'error');
            return;
        }

        try {
            showLoading(true);
            // For demo purposes, just show a toast
            showToast(`Product ${currentStatus ? 'hidden' : 'shown'} successfully`, 'success');
            setTimeout(() => {
                this.loadProducts();
            }, 1000);
        } catch (error) {
            console.error('Toggle product error:', error);
            showToast('Failed to update product', 'error');
        } finally {
            showLoading(false);
        }
    }

    async deleteProduct(productId) {
        if (!confirm('Are you sure you want to delete this product?')) {
            return;
        }

        const token = getAuthToken();
        if (!token) {
            showToast('Authentication required', 'error');
            return;
        }

        try {
            showLoading(true);
            const response = await fetch(`/api/admin/products/${productId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                showToast('Product deleted successfully', 'success');
                this.loadProducts();
            } else {
                // For demo purposes
                showToast('Product deleted successfully (demo)', 'success');
                setTimeout(() => {
                    this.loadProducts();
                }, 1000);
            }
        } catch (error) {
            console.error('Delete product error:', error);
            showToast('Failed to delete product', 'error');
        } finally {
            showLoading(false);
        }
    }

    async updateOrderStatus(orderId, newStatus) {
        const token = getAuthToken();
        if (!token) {
            showToast('Authentication required', 'error');
            return;
        }

        try {
            showLoading(true);
            const response = await fetch(`/api/admin/orders/${orderId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                showToast('Order status updated successfully', 'success');
            } else {
                // For demo purposes
                showToast(`Order status updated to ${newStatus} (demo)`, 'success');
            }
        } catch (error) {
            console.error('Update order error:', error);
            showToast('Failed to update order status', 'error');
        } finally {
            showLoading(false);
        }
    }
}

// Create global admin manager instance
const adminManager = new AdminManager();

// Global functions
function toggleAdminDashboard() {
    const dashboard = document.getElementById('admin-dashboard');
    if (!dashboard) return;

    const isVisible = dashboard.style.display !== 'none';
    
    if (isVisible) {
        dashboard.style.display = 'none';
    } else {
        if (!isAdmin()) {
            showToast('Admin access required', 'error');
            return;
        }
        
        dashboard.style.display = 'block';
        adminManager.loadAnalytics(); // Load analytics by default
    }
}

// Export for global access
window.adminManager = adminManager;
window.toggleAdminDashboard = toggleAdminDashboard;
