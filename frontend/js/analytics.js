// Analytics tracking manager
class AnalyticsManager {
    constructor() {
        this.sessionId = this.generateSessionId();
        this.initialize();
    }

    initialize() {
        this.trackPageView();
        this.setupEventListeners();
    }

    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    setupEventListeners() {
        // Track page navigation
        window.addEventListener('hashchange', () => {
            this.trackPageView();
        });

        // Track scroll depth
        let scrollDepthTracked = false;
        window.addEventListener('scroll', () => {
            if (!scrollDepthTracked) {
                const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
                if (scrollPercent > 50) {
                    this.trackEvent('scroll', 'scroll_depth', '50_percent');
                    scrollDepthTracked = true;
                }
            }
        });

        // Track clicks on important elements
        document.addEventListener('click', (event) => {
            const target = event.target.closest('button, a');
            if (target) {
                const action = target.textContent.trim().slice(0, 50);
                this.trackEvent('click', target.tagName.toLowerCase(), action);
            }
        });

        // Track form submissions
        document.addEventListener('submit', (event) => {
            const form = event.target;
            this.trackEvent('form_submit', form.id || 'unknown_form', '');
        });

        // Track time spent on page
        this.startTime = Date.now();
        window.addEventListener('beforeunload', () => {
            const timeSpent = Date.now() - this.startTime;
            this.trackEvent('time_on_page', window.location.pathname, Math.round(timeSpent / 1000) + 's');
        });
    }

    trackPageView() {
        const data = {
            type: 'page_view',
            page: window.location.pathname + window.location.search + window.location.hash,
            referrer: document.referrer,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId,
            userAgent: navigator.userAgent,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            },
            screen: {
                width: screen.width,
                height: screen.height
            }
        };

        this.sendAnalytics(data);
    }

    trackEvent(category, action, label = '', value = null) {
        const data = {
            type: 'event',
            category: category,
            action: action,
            label: label,
            value: value,
            page: window.location.pathname,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId
        };

        this.sendAnalytics(data);
    }

    trackUserAction(action, details = {}) {
        const data = {
            type: 'user_action',
            action: action,
            details: details,
            page: window.location.pathname,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId
        };

        this.sendAnalytics(data);
    }

    trackPurchase(orderData) {
        const data = {
            type: 'purchase',
            orderId: orderData.orderId,
            totalAmount: orderData.totalAmount,
            items: orderData.items,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId
        };

        this.sendAnalytics(data);
    }

    async sendAnalytics(data) {
        // Store locally first
        this.storeLocalAnalytics(data);

        // Try to send to server
        try {
            // Note: In a real implementation, you would send this to your analytics endpoint
            // For now, we'll just log it to demonstrate the functionality
            console.log('Analytics data:', data);
            
            // You could send to your own analytics endpoint like this:
            // await fetch('/api/analytics/track', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify(data)
            // });
        } catch (error) {
            console.error('Failed to send analytics:', error);
        }
    }

    storeLocalAnalytics(data) {
        try {
            const stored = JSON.parse(localStorage.getItem('analytics_data') || '[]');
            stored.push(data);
            
            // Keep only last 100 entries to prevent storage overflow
            if (stored.length > 100) {
                stored.splice(0, stored.length - 100);
            }
            
            localStorage.setItem('analytics_data', JSON.stringify(stored));
        } catch (error) {
            console.error('Failed to store analytics locally:', error);
        }
    }

    getLocalAnalytics() {
        try {
            return JSON.parse(localStorage.getItem('analytics_data') || '[]');
        } catch (error) {
            console.error('Failed to retrieve local analytics:', error);
            return [];
        }
    }

    clearLocalAnalytics() {
        localStorage.removeItem('analytics_data');
    }

    // Get basic analytics summary
    getAnalyticsSummary() {
        const data = this.getLocalAnalytics();
        const summary = {
            totalEvents: data.length,
            pageViews: data.filter(item => item.type === 'page_view').length,
            events: data.filter(item => item.type === 'event').length,
            userActions: data.filter(item => item.type === 'user_action').length,
            sessions: [...new Set(data.map(item => item.sessionId))].length,
            topPages: this.getTopPages(data),
            topEvents: this.getTopEvents(data)
        };
        
        return summary;
    }

    getTopPages(data) {
        const pageViews = data.filter(item => item.type === 'page_view');
        const pageCounts = {};
        
        pageViews.forEach(view => {
            const page = view.page || '/';
            pageCounts[page] = (pageCounts[page] || 0) + 1;
        });
        
        return Object.entries(pageCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([page, count]) => ({ page, count }));
    }

    getTopEvents(data) {
        const events = data.filter(item => item.type === 'event');
        const eventCounts = {};
        
        events.forEach(event => {
            const key = `${event.category}:${event.action}`;
            eventCounts[key] = (eventCounts[key] || 0) + 1;
        });
        
        return Object.entries(eventCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([event, count]) => ({ event, count }));
    }

    // Track specific ecommerce events
    trackAddToCart(productId, productName, price) {
        this.trackEvent('ecommerce', 'add_to_cart', productName, price);
        this.trackUserAction('add_to_cart', {
            productId: productId,
            productName: productName,
            price: price
        });
    }

    trackRemoveFromCart(productId, productName) {
        this.trackEvent('ecommerce', 'remove_from_cart', productName);
        this.trackUserAction('remove_from_cart', {
            productId: productId,
            productName: productName
        });
    }

    trackViewProduct(productId, productName, category) {
        this.trackEvent('ecommerce', 'view_product', productName);
        this.trackUserAction('view_product', {
            productId: productId,
            productName: productName,
            category: category
        });
    }

    trackSearch(searchTerm, resultsCount) {
        this.trackEvent('search', 'search_performed', searchTerm, resultsCount);
        this.trackUserAction('search', {
            searchTerm: searchTerm,
            resultsCount: resultsCount
        });
    }

    trackDesignUpload(designTitle, category) {
        this.trackEvent('design', 'upload', designTitle);
        this.trackUserAction('design_upload', {
            designTitle: designTitle,
            category: category
        });
    }
}

// Create global analytics manager instance
const analyticsManager = new AnalyticsManager();

// Global functions for easy access
function trackEvent(category, action, label, value) {
    analyticsManager.trackEvent(category, action, label, value);
}

function trackUserAction(action, details) {
    analyticsManager.trackUserAction(action, details);
}

function trackAddToCart(productId, productName, price) {
    analyticsManager.trackAddToCart(productId, productName, price);
}

function trackViewProduct(productId, productName, category) {
    analyticsManager.trackViewProduct(productId, productName, category);
}

// Export for global access
window.analyticsManager = analyticsManager;
window.trackEvent = trackEvent;
window.trackUserAction = trackUserAction;
window.trackAddToCart = trackAddToCart;
window.trackViewProduct = trackViewProduct;
