// Shopping cart manager
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.initialize();
    }

    initialize() {
        this.setupEventListeners();
        this.updateCartDisplay();
    }

    setupEventListeners() {
        // Cart button
        const cartBtn = document.getElementById('cart-btn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                this.showCart();
            });
        }

        // Checkout form
        const checkoutForm = document.getElementById('checkout-form');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', this.handleCheckout.bind(this));
        }
    }

    loadCart() {
        const cartData = localStorage.getItem('shopping_cart');
        return cartData ? JSON.parse(cartData) : [];
    }

    saveCart() {
        localStorage.setItem('shopping_cart', JSON.stringify(this.cart));
        this.updateCartDisplay();
    }

    addToCart(productId) {
        const product = this.findProduct(productId);
        if (!product) {
            showToast('Product not found', 'error');
            return;
        }

        // Get selected options
        const sizeSelect = document.getElementById(`size-${productId}`);
        const colorSelect = document.getElementById(`color-${productId}`);
        
        const size = sizeSelect ? sizeSelect.value : 'M';
        const color = colorSelect ? colorSelect.value : 'white';

        // Check if item already exists in cart
        const existingItem = this.cart.find(item => 
            item.productId === productId && 
            item.size === size && 
            item.color === color
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                productId: productId,
                title: product.title,
                price: product.price,
                imageUrl: product.imageUrl,
                size: size,
                color: color,
                quantity: 1
            });
        }

        this.saveCart();
        showToast(`${product.title} added to cart!`, 'success');
    }

    removeFromCart(productId, size, color) {
        this.cart = this.cart.filter(item => 
            !(item.productId === productId && item.size === size && item.color === color)
        );
        this.saveCart();
        this.renderCartItems();
    }

    updateQuantity(productId, size, color, newQuantity) {
        const item = this.cart.find(item => 
            item.productId === productId && 
            item.size === size && 
            item.color === color
        );

        if (item) {
            if (newQuantity <= 0) {
                this.removeFromCart(productId, size, color);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.renderCartItems();
            }
        }
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.renderCartItems();
        showToast('Cart cleared', 'info');
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartItemCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.textContent = this.getCartItemCount();
        }
    }

    showCart() {
        this.renderCartItems();
        showModal('cart-modal');
    }

    renderCartItems() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');

        if (!cartItemsContainer || !cartTotal) return;

        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            cartTotal.textContent = '0.00';
            return;
        }

        cartItemsContainer.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <img src="${item.imageUrl}" alt="${item.title}"
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iNSIgZmlsbD0iI0U3NEMzQyIvPgo8dGV4dCB4PSI0MCIgeT0iNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI4IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGVlPC90ZXh0Pgo8L3N2Zz4='">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-details">Size: ${item.size}, Color: ${item.color}</div>
                    <div class="cart-item-price">$${item.price}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.productId}', '${item.size}', '${item.color}', ${item.quantity - 1})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.productId}', '${item.size}', '${item.color}', ${item.quantity + 1})">+</button>
                    <button class="remove-btn" onclick="cartManager.removeFromCart('${item.productId}', '${item.size}', '${item.color}')">Remove</button>
                </div>
            </div>
        `).join('');

        cartTotal.textContent = this.getCartTotal().toFixed(2);
    }

    showCheckout() {
        if (this.cart.length === 0) {
            showToast('Your cart is empty', 'warning');
            return;
        }

        this.renderCheckoutItems();
        hideModal('cart-modal');
        showModal('checkout-modal');
    }

    renderCheckoutItems() {
        const checkoutItems = document.getElementById('checkout-items');
        const checkoutTotal = document.getElementById('checkout-total');

        if (!checkoutItems || !checkoutTotal) return;

        checkoutItems.innerHTML = this.cart.map(item => `
            <div class="checkout-item">
                <span>${item.title} (${item.size}, ${item.color}) x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');

        checkoutTotal.textContent = this.getCartTotal().toFixed(2);
    }

    async handleCheckout(event) {
        event.preventDefault();

        if (this.cart.length === 0) {
            showToast('Your cart is empty', 'warning');
            return;
        }

        const formData = new FormData(event.target);
        const orderData = {
            items: this.cart.map(item => ({
                product: item.productId,
                title: item.title,
                price: item.price,
                quantity: item.quantity,
                size: item.size,
                color: item.color,
                imageUrl: item.imageUrl
            })),
            customerInfo: {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: {
                    street: formData.get('street'),
                    city: formData.get('city'),
                    state: formData.get('state'),
                    zipCode: formData.get('zipCode'),
                    country: formData.get('country')
                }
            },
            totalAmount: this.getCartTotal()
        };

        try {
            showLoading(true);
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });

            const data = await response.json();

            if (response.ok) {
                showToast('Order placed successfully! Check your email for confirmation.', 'success');
                this.clearCart();
                hideModal('checkout-modal');
                
                // Show order confirmation
                this.showOrderConfirmation(data.order);
            } else {
                showToast(data.message || 'Failed to place order', 'error');
            }
        } catch (error) {
            console.error('Checkout error:', error);
            showToast('Failed to place order. Please try again.', 'error');
        } finally {
            showLoading(false);
        }
    }

    showOrderConfirmation(order) {
        const confirmationHtml = `
            <div class="order-confirmation">
                <h3>Order Confirmed!</h3>
                <p><strong>Order Number:</strong> ${order.orderNumber || 'Will be sent via email'}</p>
                <p><strong>Total:</strong> $${order.totalAmount.toFixed(2)}</p>
                <p>Thank you for your order! You will receive an email confirmation shortly.</p>
            </div>
        `;
        
        showToast('Order placed successfully!', 'success');
    }

    findProduct(productId) {
        // Try to find from loaded products first
        if (window.products) {
            return window.products.find(p => p._id === productId);
        }
        
        // Fallback to sample products for demo
        const sampleProducts = [
            {
                _id: 'sample1',
                title: 'Cool Design T-Shirt',
                price: 24.99,
                imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI4MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjUwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjkwIiB5PSI2MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMzAiIHJ4PSIxMCIgZmlsbD0iIzI3QUU2MCIvPgo8dGV4dCB4PSIxNDAiIHk9IjEzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VC1TaGlydDwvdGV4dD4KPC9zdmc+'
            },
            {
                _id: 'sample2',
                title: 'Vintage Style Tee',
                price: 27.99,
                imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI4MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjUwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjkwIiB5PSI2MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMzAiIHJ4PSIxMCIgZmlsbD0iI0U3NEMzQyIvPgo8dGV4dCB4PSIxNDAiIHk9IjEzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VmludGFnZTwvdGV4dD4KPC9zdmc+'
            },
            {
                _id: 'sample3',
                title: 'Floral Print Shirt',
                price: 29.99,
                imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI4MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjUwIiBmaWxsPSIjRjhGOUZBIi8+CjxyZWN0IHg9IjkwIiB5PSI2MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMzAiIHJ4PSIxMCIgZmlsbD0iI0YzOUMxMiIvPgo8dGV4dCB4PSIxNDAiIHk9IjEzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RmxvcmFsPC90ZXh0Pgo8L3N2Zz4='
            }
        ];
        
        return sampleProducts.find(p => p._id === productId);
    }
}

// Create global cart manager instance
const cartManager = new CartManager();

// Global functions
function clearCart() {
    cartManager.clearCart();
}

function showCheckout() {
    cartManager.showCheckout();
}

function updateCartCount() {
    cartManager.updateCartDisplay();
}

// Export for global access
window.cartManager = cartManager;
window.clearCart = clearCart;
window.showCheckout = showCheckout;
window.updateCartCount = updateCartCount;
