// DOM Elements
let loginForm, tableSelection, menuContainer, tablesContainer, currentTableDisplay, menuCategories, orderItems, orderTotal, placeOrderBtn;

// Initialize DOM elements after page load
function initializeDOMElements() {
    loginForm = document.getElementById('login-form');
    tableSelection = document.getElementById('table-selection');
    menuContainer = document.getElementById('menu-container');
    tablesContainer = document.getElementById('tables-container');
    currentTableDisplay = document.getElementById('current-table');
    menuCategories = document.querySelector('.menu-categories');
    orderItems = document.getElementById('order-items');
    orderTotal = document.getElementById('order-total');
    placeOrderBtn = document.getElementById('place-order-btn');
}

// Additional DOM elements
let orderConfirmation, confirmationItems, confirmationTotal, closeBtn, payNowBtn;

// Initialize additional DOM elements
function initializeAdditionalDOMElements() {
    orderConfirmation = document.getElementById('order-confirmation');
    confirmationItems = document.getElementById('confirmation-items');
    confirmationTotal = document.getElementById('confirmation-total');
    closeBtn = document.querySelector('.close-btn');
    payNowBtn = document.getElementById('pay-now-btn');
    
    // New modern menu elements
    const searchToggle = document.getElementById('search-toggle');
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('menu-search');
    const searchClear = document.getElementById('search-clear');
    const floatingCartBtn = document.getElementById('floating-cart-btn');
    const viewOrderBtn = document.getElementById('view-order-btn');
    const closeSummary = document.querySelector('.close-summary');
    
    // Add direct login button listener as backup
    const loginButton = document.querySelector('#login-form button[type="submit"]');
    if (loginButton) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogin(e);
        });
    }
    
    // Search functionality
    if (searchToggle) {
        searchToggle.addEventListener('click', () => {
            searchContainer.classList.toggle('hidden');
            if (!searchContainer.classList.contains('hidden')) {
                searchInput.focus();
            }
        });
    }
    
    if (searchClear) {
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            renderMenu();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterMenu(e.target.value);
        });
    }
    
    // Floating cart button
    if (floatingCartBtn) {
        floatingCartBtn.addEventListener('click', () => {
            document.getElementById('order-summary').classList.add('active');
        });
    }
    
    if (viewOrderBtn) {
        viewOrderBtn.addEventListener('click', showOrderSummary);
    }
    
    if (closeSummary) {
        closeSummary.addEventListener('click', () => {
            document.getElementById('order-summary').classList.remove('active');
        });
    }
    
    // Place order button in summary
    const placeOrderBtnSummary = document.getElementById('place-order-btn-summary');
    if (placeOrderBtnSummary) {
        placeOrderBtnSummary.addEventListener('click', showOrderConfirmation);
    }
}

// Filter menu based on search
function filterMenu(searchTerm) {
    const term = searchTerm.toLowerCase();
    
    Object.entries(menuData).forEach(([category, items]) => {
        const filteredItems = items.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(term) || 
                                 (item.description && item.description.toLowerCase().includes(term));
            const matchesCategory = currentCategory === 'all' || 
                                  (currentCategory === 'veg' && item.type === 'veg') ||
                                  (currentCategory === 'non-veg' && item.type === 'non-veg');
            
            return matchesSearch && matchesCategory;
        });
        
        // Update category visibility
        const categoryElement = document.getElementById(category.toLowerCase().replace(/\s+/g, '-'));
        if (categoryElement) {
            if (filteredItems.length === 0 && term) {
                categoryElement.style.display = 'none';
            } else {
                categoryElement.style.display = 'block';
            }
        }
    });
}

// State
let currentTable = null;
let currentCategory = 'all';
let order = [];
let currentPage = 1;
const itemsPerPage = 6; // Number of items to show per page

// Sample menu data with enhanced details and business logic
const menuData = {
    "Starters": [
        { id: 1, name: 'Paneer Tikka', price: 220, type: 'veg', description: 'Cottage cheese cubes marinated in spiced yogurt and grilled to perfection in tandoor', popular: true, margin: 65, prepTime: 15 },
        { id: 2, name: 'Chicken Tikka', price: 280, type: 'non-veg', description: 'Succulent chicken pieces marinated in yogurt and spices, cooked in tandoor', popular: true, margin: 70, prepTime: 18 },
        { id: 3, name: 'Veg Spring Roll', price: 180, type: 'veg', description: 'Crispy rolls stuffed with mixed vegetables and served with sweet chili sauce', margin: 55, prepTime: 12 },
        { id: 4, name: 'Chicken Lollipop', price: 320, type: 'non-veg', description: 'Spicy, crispy chicken wings tossed in a tangy sauce', popular: true, margin: 75, prepTime: 20 },
        { id: 5, name: 'Gobi 65', price: 190, type: 'veg', description: 'Crispy fried cauliflower florets tossed in a spicy, tangy sauce', margin: 60, prepTime: 15 }
    ],
    "Main Course": [
        { id: 6, name: 'Butter Paneer', price: 280, type: 'veg', description: 'Soft paneer cubes in a rich, creamy tomato-based gravy with butter', popular: true, margin: 70, prepTime: 20 },
        { id: 7, name: 'Butter Chicken', price: 350, type: 'non-veg', description: 'Tender chicken pieces in a creamy tomato and butter sauce', popular: true, margin: 85, prepTime: 25 },
        { id: 8, name: 'Dal Makhani', price: 220, type: 'veg', description: 'Black lentils slow-cooked with butter and cream, a rich and creamy delicacy', margin: 65, prepTime: 30 },
        { id: 9, name: 'Chicken Biryani', price: 300, type: 'non-veg', description: 'Fragrant basmati rice cooked with tender chicken and aromatic spices', popular: true, margin: 80, prepTime: 25 },
        { id: 10, name: 'Veg Biryani', price: 250, type: 'veg', description: 'Aromatic basmati rice cooked with mixed vegetables and fragrant spices', margin: 70, prepTime: 20 }
    ],
    "Breads": [
        { id: 11, name: 'Butter Naan', price: 50, type: 'veg', description: 'Classic leavened bread baked in tandoor, brushed with butter', popular: true, margin: 30, prepTime: 8 },
        { id: 12, name: 'Garlic Naan', price: 60, type: 'veg', description: 'Leavened bread topped with garlic and coriander, baked in tandoor', popular: true, margin: 35, prepTime: 8 },
        { id: 13, name: 'Butter Roti', price: 30, type: 'veg', description: 'Whole wheat flatbread cooked on tawa, brushed with butter', margin: 20, prepTime: 6 },
        { id: 14, name: 'Tandoori Roti', price: 40, type: 'veg', description: 'Whole wheat bread baked in clay oven, crispy outside and soft inside', margin: 25, prepTime: 7 },
        { id: 15, name: 'Lachha Paratha', price: 70, type: 'veg', description: 'Flaky, multi-layered whole wheat bread cooked with ghee', margin: 40, prepTime: 10 }
    ],
    "Rice & Noodles": [
        { id: 16, name: 'Veg Fried Rice', price: 200, type: 'veg', description: 'Steamed rice stir-fried with fresh vegetables and soy sauce', margin: 60, prepTime: 15 },
        { id: 17, name: 'Chicken Fried Rice', price: 250, type: 'non-veg', description: 'Fragrant rice stir-fried with chicken and vegetables in soy sauce', margin: 75, prepTime: 18 },
        { id: 18, name: 'Veg Hakka Noodles', price: 180, type: 'veg', description: 'Stir-fried noodles with crunchy vegetables in a savory sauce', margin: 55, prepTime: 12 },
        { id: 19, name: 'Chicken Noodles', price: 230, type: 'non-veg', description: 'Stir-fried noodles with tender chicken and vegetables', popular: true, margin: 68, prepTime: 15 },
        { id: 20, name: 'Jeera Rice', price: 150, type: 'veg', description: 'Fragrant basmati rice tempered with cumin seeds and ghee', margin: 45, prepTime: 10 }
    ],
    "Desserts": [
        { id: 21, name: 'Gulab Jamun', price: 120, type: 'veg', description: 'Soft, melt-in-mouth milk dumplings soaked in sugar syrup', popular: true, margin: 40, prepTime: 5 },
        { id: 22, name: 'Ice Cream', price: 100, type: 'veg', description: 'Creamy vanilla ice cream (choice of flavors available)', margin: 35, prepTime: 2 },
        { id: 23, name: 'Gajar Halwa', price: 150, type: 'veg', description: 'Traditional carrot pudding made with milk, nuts and ghee', margin: 50, prepTime: 8 },
        { id: 24, name: 'Brownie with Ice Cream', price: 180, type: 'veg', description: 'Warm chocolate brownie served with vanilla ice cream', popular: true, margin: 60, prepTime: 6 },
        { id: 25, name: 'Rasmalai', price: 140, type: 'veg', description: 'Soft cheese dumplings in sweetened, thickened milk', margin: 45, prepTime: 5 }
    ],
    "Beverages": [
        { id: 26, name: 'Masala Chai', price: 50, type: 'veg', description: 'Traditional Indian tea with aromatic spices and milk', margin: 25, prepTime: 5 },
        { id: 27, name: 'Cold Coffee', price: 120, type: 'veg', description: 'Chilled coffee with milk, sugar and ice cream topping', popular: true, margin: 50, prepTime: 8 },
        { id: 28, name: 'Fresh Lime Soda', price: 80, type: 'veg', description: 'Sparkling soda with fresh lime juice, sugar and a pinch of salt', margin: 35, prepTime: 3 },
        { id: 29, name: 'Mojito (Virgin)', price: 150, type: 'veg', description: 'Refreshing mocktail with lime, mint, sugar and soda', margin: 60, prepTime: 6 },
        { id: 30, name: 'Lassi', price: 100, type: 'veg', description: 'Traditional yogurt-based drink, available in sweet or salty', margin: 40, prepTime: 4 }
    ]
};

// Business analytics data
const businessData = {
    totalOrders: 12567,
    revenue: 2847500,
    avgOrderValue: 226.5,
    customerSatisfaction: 4.8,
    topSellingItems: [7, 9, 6, 1, 21], // IDs of top selling items
    peakHours: ['12:00-14:00', '19:00-21:00'],
    customerRetention: 73
};

// Upselling and cross-selling recommendations
function getUpsellSuggestions(currentOrder) {
    const suggestions = [];
    const orderedCategories = new Set();
    
    // Get categories of items in current order
    currentOrder.forEach(item => {
        for (const category in menuData) {
            if (menuData[category].find(menuItem => menuItem.id === item.id)) {
                orderedCategories.add(category);
                break;
            }
        }
    });
    
    // Suggest items from complementary categories
    if (orderedCategories.has('Main Course') && !orderedCategories.has('Breads')) {
        suggestions.push({
            type: 'cross-sell',
            items: menuData.Breads.filter(item => item.popular).slice(0, 2),
            message: 'Complete your meal with our fresh breads!'
        });
    }
    
    if (orderedCategories.has('Main Course') && !orderedCategories.has('Beverages')) {
        suggestions.push({
            type: 'cross-sell',
            items: menuData.Beverages.filter(item => item.popular).slice(0, 2),
            message: 'Quench your thirst with our refreshing beverages!'
        });
    }
    
    if (orderedCategories.has('Starters') && !orderedCategories.has('Main Course')) {
        suggestions.push({
            type: 'upsell',
            items: menuData['Main Course'].filter(item => item.popular).slice(0, 3),
            message: 'Add a delicious main course to complete your dining experience!'
        });
    }
    
    // Suggest desserts if not ordered and meal is substantial
    if ((orderedCategories.has('Main Course') || orderedCategories.has('Starters')) && !orderedCategories.has('Desserts')) {
        suggestions.push({
            type: 'cross-sell',
            items: menuData.Desserts.filter(item => item.popular).slice(0, 2),
            message: 'Save room for our delightful desserts!'
        });
    }
    
    return suggestions;
}

// Category icons for menu navigation
const categoryIcons = {
    'Starters': '🍢',
    'Main Course': '🍛',
    'Breads': '🫓',
    'Rice & Noodles': '🍚',
    'Desserts': '🍨',
    'Beverages': '🥤'
};

// Add family combo function
function addFamilyCombo() {
    const familyCombo = {
        id: 999,
        name: 'Family Combo Deal',
        price: 1499,
        type: 'combo',
        description: '4 Main Course + 2 Breads + 4 Beverages',
        quantity: 1
    };
    
    // Check if combo already in order
    const existingCombo = order.find(item => item.id === 999);
    if (!existingCombo) {
        order.push(familyCombo);
        updateOrderSummary();
        updateMenuItems();
        updateOrderCount();
        
        // Show success message
        showNotification('Family Combo added to your order! 🎉');
    } else {
        showNotification('Family Combo already in your order!');
    }
}

// Set up all event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...'); // Debug log
    
    // Login form submission
    if (loginForm) {
        console.log('Login form found, adding submit listener'); // Debug log
        loginForm.addEventListener('submit', handleLogin);
    } else {
        console.error('Login form not found!'); // Debug log
    }
    
    // Also try to add listener directly as backup
    const loginFormElement = document.getElementById('login-form');
    if (loginFormElement) {
        console.log('Adding backup login listener'); // Debug log
        loginFormElement.addEventListener('submit', handleLogin);
    }
    
    // Category tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', handleCategoryChange);
    });
    
    // Place order button
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', showOrderConfirmation);
    }
    
    // Close modal when clicking the close button
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.classList.add('hidden');
            });
        });
    });

    // Close success message
    const closeSuccessBtn = document.getElementById('close-success');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            document.querySelector('.payment-success').classList.add('hidden');
            orderConfirmation.classList.add('hidden');
        });
    }

    // Pay now button
    if (payNowBtn) {
        payNowBtn.addEventListener('click', processPayment);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === orderConfirmation) {
            orderConfirmation.classList.add('hidden');
        }
    });
    
    console.log('Event listeners setup complete'); // Debug log
}

// Simple login function - guaranteed to work
function login() {
    console.log('Login function called');
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    console.log('Username:', username);
    console.log('Password:', password);
    
    if (username && password) {
        console.log('Login successful - switching pages');
        
        // Hide login page
        document.getElementById('login-container').style.display = 'none';
        
        // Show table selection
        document.getElementById('table-selection').style.display = 'block';
        
        // Generate tables
        generateTables();
        
        console.log('Page transition complete');
    } else {
        alert('Please enter username and password');
    }
}

// Make login function global
window.login = login;

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    console.log('Login attempt:', { username, password }); // Debug log
    
    // In a real app, you would validate credentials with a backend
    if (username && password) {
        console.log('Login successful, showing table selection'); // Debug log
        
        // Hide login container
        const loginContainer = document.getElementById('login-container');
        if (loginContainer) {
            loginContainer.classList.add('hidden');
        }
        
        // Show table selection
        if (tableSelection) {
            tableSelection.classList.remove('hidden');
            console.log('Table selection should be visible now'); // Debug log
        } else {
            console.error('tableSelection element not found'); // Debug log
        }
    } else {
        console.log('Please enter username and password'); // Debug log
    }
}

// Generate table buttons
function generateTables(count) {
    tablesContainer.innerHTML = '';
    
    // Generate 20 tables (1-20)
    for (let i = 1; i <= count; i++) {
        const tableBtn = document.createElement('button');
        tableBtn.className = 'table-btn';
        tableBtn.textContent = `Table ${i}`;
        tableBtn.dataset.table = i;
        
        // Randomly mark some tables as occupied (for demo)
        if (Math.random() > 0.7) {
            tableBtn.classList.add('occupied');
            tableBtn.textContent += ' (Occupied)';
            tableBtn.disabled = true;
        } else {
            tableBtn.addEventListener('click', handleTableSelect);
        }
        
        tablesContainer.appendChild(tableBtn);
    }
}

// Handle table selection
function handleTableSelect(e) {
    console.log('Table clicked:', e.target.dataset.table); // Debug log
    
    currentTable = e.target.dataset.table;
    
    // Update table display
    if (currentTableDisplay) {
        currentTableDisplay.textContent = currentTable;
    }
    
    // Hide table selection and show menu
    if (tableSelection) {
        tableSelection.classList.add('hidden');
    }
    
    if (menuContainer) {
        menuContainer.classList.remove('hidden');
    }
    
    console.log('Switching to menu for table:', currentTable); // Debug log
    
    // Render the menu
    renderMenu();
}

// Handle category change
function handleCategoryChange(e) {
    if (!e.target.classList.contains('tab-btn')) return;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Update current category and re-render menu
    currentCategory = e.target.dataset.category;
    currentPage = 1; // Reset to first page when changing categories
    renderMenu();
    
    // Scroll to top of menu
    const menuContainer = document.querySelector('.menu-categories');
    if (menuContainer) {
        menuContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Render the menu based on selected category with pagination
function renderMenu() {
    if (!menuCategories) {
        console.error('Menu categories container not found');
        return;
    }
    
    menuCategories.innerHTML = '';
    
    // Process each category
    Object.entries(menuData).forEach(([category, items]) => {
        // Filter items based on selected category
        const filteredItems = items.filter(item => {
            if (currentCategory === 'all') return true;
            if (currentCategory === 'veg') return item.type === 'veg';
            if (currentCategory === 'non-veg') return item.type === 'non-veg';
            return true;
        });
        
        // Skip if no items in this category match the filter
        if (filteredItems.length === 0) return;
        
        // Create category section
        const categoryElement = document.createElement('section');
        categoryElement.className = 'menu-category';
        const categoryId = category.toLowerCase().replace(/\s+/g, '-');
        categoryElement.id = categoryId;
        
        // Calculate pagination
        const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const paginatedItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);
        
        categoryElement.innerHTML = `
            <div class="category-header">
                <div class="category-icon">${categoryIcons[category] || '🍽️'}</div>
                <h3>${category} <span class="item-count">(${filteredItems.length} items)</span></h3>
            </div>
            <div class="menu-items" id="${categoryId}-items">
                <!-- Items will be added here -->
            </div>
            ${filteredItems.length > itemsPerPage ? `
            <div class="pagination">
                <button class="pagination-btn ${currentPage === 1 ? 'disabled' : ''}" id="prev-page">
                    <i class="fas fa-chevron-left"></i> Previous
                </button>
                <span class="page-info">Page ${currentPage} of ${totalPages}</span>
                <button class="pagination-btn ${currentPage > totalPages ? 'disabled' : ''}" id="next-page">
                    Next <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            ` : ''}
        `;
        
        menuCategories.appendChild(categoryElement);
        
        // Add items to the category
        const itemsContainer = document.getElementById(`${categoryId}-items`);
        paginatedItems.forEach(item => {
            const itemElement = createMenuItemElement(item);
            itemsContainer.appendChild(itemElement);
        });
    });
    
    // Add pagination event listeners
    setupPaginationListeners();
    
    // Setup quantity controls
    setupQuantityControls();
    
    // Update order summary
    updateOrderSummary();
}

// Setup quantity controls for menu items
function setupQuantityControls() {
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const itemId = parseInt(this.dataset.id);
            const isIncrease = this.classList.contains('plus');
            updateItemQuantity(itemId, isIncrease);
        });
    });
}

// Setup pagination listeners
function setupPaginationListeners() {
    document.querySelectorAll('.pagination-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('disabled')) return;
            
            if (this.id === 'prev-page') {
                currentPage--;
            } else if (this.id === 'next-page') {
                currentPage++;
            }
            
            renderMenu();
        });
    });
}

// Set up pagination event listeners
function setupPagination() {
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderMenu();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const categoryItems = Object.values(menuData).flat();
            const totalPages = Math.ceil(categoryItems.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderMenu();
            }
        });
    }
}

// Set up event listeners for promotional banners
function setupPromotionalEvents() {
    // Promo banner click handler
    const promoBtn = document.querySelector('.promo-btn');
    if (promoBtn) {
        promoBtn.addEventListener('click', () => {
            // Add family combo to order
            const familyCombo = {
                id: 999,
                name: 'Family Combo Deal',
                price: 1499,
                type: 'combo',
                description: '4 Main Course + 2 Breads + 4 Beverages',
                quantity: 1
            };
            
            // Check if combo already in order
            const existingCombo = order.find(item => item.id === 999);
            if (!existingCombo) {
                order.push(familyCombo);
                updateOrderSummary();
                updateMenuItems();
                updateOrderCount();
                
                // Show success message
                showNotification('Family Combo added to your order! 🎉');
            } else {
                showNotification('Family Combo already in your order!');
            }
        });
    }
    
    // Special offers click handlers
    document.querySelectorAll('.offer-card').forEach(card => {
        card.addEventListener('click', () => {
            const offerTitle = card.querySelector('h3').textContent;
            showNotification(`${offerTitle} activated! Check your order for discounts. 🎁`);
        });
    });
}

// Show notification for promotions
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">🎉</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add business analytics dashboard
function showBusinessAnalytics() {
    const analyticsHTML = `
        <div class="business-analytics">
            <h3>📊 Business Performance</h3>
            <div class="business-stats">
                <div class="stat-card">
                    <div class="stat-value">${businessData.totalOrders.toLocaleString()}</div>
                    <div class="stat-label">Total Orders</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">₹${(businessData.revenue / 1000).toFixed(0)}K</div>
                    <div class="stat-label">Revenue</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">₹${businessData.avgOrderValue}</div>
                    <div class="stat-label">Avg Order Value</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${businessData.customerSatisfaction}⭐</div>
                    <div class="stat-label">Satisfaction</div>
                </div>
            </div>
            <div class="top-items">
                <h4>🔥 Best Selling Items</h4>
                <div class="top-items-list">
                    ${businessData.topSellingItems.map(itemId => {
                        const item = findMenuItemById(itemId);
                        return item ? `<span class="top-item-tag">${item.name}</span>` : '';
                    }).join('')}
                </div>
            </div>
        </div>
    `;
    
    // Insert analytics after special offers
    const specialOffers = document.querySelector('.special-offers');
    if (specialOffers) {
        specialOffers.insertAdjacentHTML('afterend', analyticsHTML);
    }
}

// Helper function to find menu item by ID
function findMenuItemById(id) {
    for (const category in menuData) {
        const item = menuData[category].find(menuItem => menuItem.id === id);
        if (item) return item;
    }
    return null;
}

// Enhanced menu item creation with modern design
function createMenuItemElement(item) {
    const itemElement = document.createElement('div');
    itemElement.className = 'menu-item-modern';
    itemElement.dataset.id = item.id;
    itemElement.dataset.category = item.type;
    
    // Add business indicators
    if (item.margin && item.margin > 70) {
        itemElement.classList.add('high-margin');
    }
    if (item.prepTime && item.prepTime <= 10) {
        itemElement.classList.add('fast-prep');
    }
    
    const quantity = getItemQuantity(item.id);
    const isPopular = item.popular ? '<span class="popular-badge">⭐ Popular</span>' : '';
    const profitIndicator = item.margin ? `<span class="profit-badge">💰 High Profit</span>` : '';
    const prepTimeDisplay = item.prepTime ? `<span class="prep-time">⏱️ ${item.prepTime} min</span>` : '';
    
    itemElement.innerHTML = `
        <div class="item-header">
            <div class="item-name">
                <span class="veg-indicator ${item.type === 'veg' ? 'veg' : 'non-veg'}"></span>
                <h3>${item.name}</h3>
                ${item.spicy ? '<span class="spicy-badge">🌶️ Spicy</span>' : ''}
            </div>
            <div class="item-badges">
                ${isPopular}
                ${profitIndicator}
            </div>
        </div>
        
        <p class="item-description">${item.description || 'Delicious dish prepared with finest ingredients.'}</p>
        
        <div class="item-meta">
            ${prepTimeDisplay}
            <div class="item-price">₹${item.price.toFixed(2)}</div>
        </div>
        
        <div class="item-actions">
            <div class="quantity-controls">
                <button class="quantity-btn minus" data-id="${item.id}" ${quantity === 0 ? 'disabled' : ''}>
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity">${quantity}</span>
                <button class="quantity-btn plus" data-id="${item.id}">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <button class="add-to-cart-btn ${quantity > 0 ? 'in-cart' : ''}" data-id="${item.id}">
                ${quantity > 0 ? '✓ In Cart' : 'Add to Cart'}
            </button>
        </div>
    `;
    
    return itemElement;
}

// Set up event listeners for quantity controls
function setupQuantityControls() {
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const itemId = parseInt(this.dataset.id);
            const isIncrease = this.classList.contains('plus');
            updateItemQuantity(itemId, isIncrease);
        });
    });
}

// Add to order
function addToOrder(itemId) {
    // Find item in menu
    let item = null;
    Object.values(menuData).forEach(categoryItems => {
        const found = categoryItems.find(i => i.id === itemId);
        if (found) item = found;
    });
    
    if (item) {
        // Check if item already in order
        const existingItem = order.find(o => o.id === itemId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            order.push({
                ...item,
                quantity: 1
            });
        }
        
        updateOrderSummary();
        updateCartCount();
    }
}

// Update order summary
function updateOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    const orderTotalElement = document.getElementById('order-total');
    let total = 0;
    
    if (order.length === 0) {
        orderItemsContainer.innerHTML = '<p class="empty-order">Your order is empty</p>';
        orderTotalElement.textContent = '0.00';
        return;
    }
    
    orderItemsContainer.innerHTML = '';
    
    order.forEach(item => {
        if (item.quantity === 0) return;
        
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <span class="order-item-name">${item.name}</span>
            <span class="order-item-quantity">x${item.quantity}</span>
            <span class="order-item-price">₹${itemTotal.toFixed(2)}</span>
        `;
        
        orderItemsContainer.appendChild(itemElement);
    });
    
    // Update total
    orderTotalElement.textContent = total.toFixed(2);
}

// Update menu items when quantity changes
function updateMenuItems() {
    document.querySelectorAll('.menu-item').forEach(itemElement => {
        const itemId = parseInt(itemElement.dataset.id);
        const quantity = getItemQuantity(itemId);
        const quantityElement = itemElement.querySelector('.quantity');
        
        if (quantityElement) {
            quantityElement.textContent = quantity;
            
            // Toggle active class based on quantity
            if (quantity > 0) {
                itemElement.classList.add('active');
            } else {
                itemElement.classList.remove('active');
            }
        }
    });
}

// Show order confirmation modal
function showOrderConfirmation() {
    if (order.length === 0) return;
    
    // Update confirmation items
    confirmationItems.innerHTML = '';
    let total = 0;
    
    order.forEach(item => {
        if (item.quantity === 0) return;
        
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <span class="order-item-name">${item.name}</span>
            <span class="order-item-quantity">x${item.quantity}</span>
            <span class="order-item-price">₹${itemTotal.toFixed(2)}</span>
        `;
        
        confirmationItems.appendChild(itemElement);
    });
    
    // Update total
    confirmationTotal.textContent = total.toFixed(2);
    
    // Update delivery time
    updateDeliveryTime();
    
    // Show the modal
    orderConfirmation.classList.remove('hidden');
    
    // Setup payment tabs
    setupPaymentTabs();
}

// Setup payment tabs functionality
function setupPaymentTabs() {
    const paymentTabBtns = document.querySelectorAll('.payment-tab-btn');
    const paymentContents = document.querySelectorAll('.payment-content');
    
    paymentTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Update active tab button
            paymentTabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            paymentContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === targetTab) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Setup QR code payment simulation
    setupQrPayment();
    
    // Setup card payment
    setupCardPayment();
    
    // Setup UPI payment
    setupUpiPayment();
}

// Setup QR code payment simulation
function setupQrPayment() {
    const qrContainer = document.querySelector('.qr-code-container');
    if (!qrContainer) return;
    
    // Simulate payment processing
    let paymentTimeout;
    
    const startPaymentSimulation = () => {
        const paymentStatus = qrContainer.querySelector('.payment-status');
        const spinner = paymentStatus.querySelector('.spinner');
        const statusText = paymentStatus.querySelector('p');
        
        // Show processing state
        paymentStatus.style.display = 'block';
        spinner.style.display = 'block';
        statusText.textContent = 'Waiting for payment...';
        
        // Simulate payment detection after 3 seconds
        paymentTimeout = setTimeout(() => {
            spinner.style.display = 'none';
            statusText.textContent = 'Payment received! ✓';
            statusText.style.color = '#4CAF50';
            
            // Show success after 1 second
            setTimeout(() => {
                showPaymentSuccess();
            }, 1000);
        }, 3000);
    };
    
    // Start simulation when QR code is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startPaymentSimulation();
            }
        });
    });
    
    observer.observe(qrContainer);
}

// Setup card payment form
function setupCardPayment() {
    const cardForm = document.querySelector('.card-payment-form');
    const payNowBtn = cardForm?.querySelector('.pay-now-btn');
    
    if (payNowBtn) {
        payNowBtn.addEventListener('click', () => {
            if (validateCardPayment()) {
                // Show processing
                payNowBtn.disabled = true;
                payNowBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                
                // Simulate payment processing
                setTimeout(() => {
                    showPaymentSuccess();
                }, 2000);
            }
        });
    }
    
    // Format card number input
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    // Format expiry date input
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
}

// Setup UPI payment
function setupUpiPayment() {
    const upiAppButtons = document.querySelectorAll('.upi-app-btn');
    
    upiAppButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const appName = btn.querySelector('span').textContent;
            
            // Show processing
            btn.disabled = true;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Opening ${appName}...`;
            
            // Simulate UPI app opening
            setTimeout(() => {
                showPaymentSuccess();
            }, 2000);
        });
    });
    
    // Handle UPI ID form submission
    const upiIdInput = document.getElementById('upi-id');
    if (upiIdInput) {
        upiIdInput.addEventListener('input', (e) => {
            // Basic UPI ID validation
            const value = e.target.value;
            const isValid = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(value);
            
            if (isValid || value === '') {
                e.target.style.borderColor = '#e0e0e0';
            } else {
                e.target.style.borderColor = '#f44336';
            }
        });
    }
}

// Show payment success
function showPaymentSuccess() {
    // Hide all payment methods
    document.querySelector('.payment-methods').classList.add('hidden');
    
    // Show success section
    const paymentSuccess = document.querySelector('.payment-success');
    paymentSuccess.classList.remove('hidden');
    
    // Generate order number
    const orderNumber = 'ORD' + Date.now().toString().slice(-6);
    document.getElementById('order-number').textContent = orderNumber;
    
    // Set table number
    if (currentTable) {
        document.getElementById('table-number').textContent = currentTable;
    }
    
    // Update delivery time in success section
    updateDeliveryTime();
    
    // Setup payment method selection in success section
    setupSuccessPaymentMethods();
}

// Setup payment methods in success section
function setupSuccessPaymentMethods() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    const confirmPaymentBtn = document.getElementById('confirm-payment');
    
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            // Remove active class from all methods
            paymentMethods.forEach(m => m.classList.remove('active'));
            // Add active class to clicked method
            this.classList.add('active');
            
            // Hide all payment details
            document.querySelectorAll('.payment-details').forEach(el => {
                el.classList.add('hidden');
            });
            
            // Show selected payment details if not cash
            const methodType = this.dataset.method;
            if (methodType !== 'cash') {
                document.getElementById(`${methodType}-payment`).classList.remove('hidden');
            }
        });
    });
    
    if (confirmPaymentBtn) {
        confirmPaymentBtn.addEventListener('click', function() {
            const selectedMethod = document.querySelector('.payment-method.active').dataset.method;
            
            // Validate payment details based on method
            if (selectedMethod === 'online' && !validateCardPayment()) {
                return;
            } else if (selectedMethod === 'upi' && !validateUpiPayment()) {
                return;
            }
            
            // Process the payment
            processPaymentConfirmation(selectedMethod);
        });
    }
}

// Process payment
function processPayment() {
    // Show the payment success section
    const paymentSuccess = document.querySelector('.payment-success');
    paymentSuccess.classList.remove('hidden');
    
    // Hide the payment methods section
    document.querySelector('.payment-methods').classList.add('hidden');
    
    // Generate and display order number
    const orderNumber = 'ORD' + Date.now().toString().slice(-6);
    document.getElementById('order-number').textContent = orderNumber;
    
    // Set the table number
    if (currentTable) {
        document.getElementById('table-number').textContent = currentTable;
    }
    
    // Set up payment method selection
    const paymentMethods = document.querySelectorAll('.payment-method');
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            // Remove active class from all methods
            paymentMethods.forEach(m => m.classList.remove('active'));
            // Add active class to clicked method
            this.classList.add('active');
            
            // Hide all payment details
            document.querySelectorAll('.payment-details').forEach(el => {
                el.classList.add('hidden');
            });
            
            // Show selected payment details if not cash
            const methodType = this.dataset.method;
            if (methodType !== 'cash') {
                document.getElementById(`${methodType}-payment`).classList.remove('hidden');
            }
        });
    });
    
    // Handle confirm payment button
    const confirmPaymentBtn = document.getElementById('confirm-payment');
    confirmPaymentBtn.addEventListener('click', function() {
        const selectedMethod = document.querySelector('.payment-method.active').dataset.method;
        
        // Validate payment details based on method
        if (selectedMethod === 'online' && !validateCardPayment()) {
            return;
        } else if (selectedMethod === 'upi' && !validateUpiPayment()) {
            return;
        }
        
        // Process the payment
        processPaymentConfirmation(selectedMethod);
    });
    
    // Initialize the rating system
    setupRatingSystem();
}

// Validate card payment details
function validateCardPayment() {
    const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;
    const nameOnCard = document.getElementById('name-on-card').value.trim();
    
    if (!cardNumber || cardNumber.length < 16) {
        alert('Please enter a valid card number');
        return false;
    }
    
    if (!expiry || !/\d{2}\/\d{2}/.test(expiry)) {
        alert('Please enter a valid expiry date (MM/YY)');
        return false;
    }
    
    if (!cvv || cvv.length !== 3) {
        alert('Please enter a valid CVV');
        return false;
    }
    
    if (!nameOnCard) {
        alert('Please enter the name on card');
        return false;
    }
    
    return true;
}

// Validate UPI payment details
function validateUpiPayment() {
    const upiId = document.getElementById('upi-id').value.trim();
    const upiApp = document.getElementById('upi-app').value;
    
    if (!upiId) {
        alert('Please enter your UPI ID');
        return false;
    }
    
    if (!upiApp) {
        alert('Please select a UPI app');
        return false;
    }
    
    return true;
}

// Update delivery time display
function updateDeliveryTime() {
    const deliveryTimeElements = document.querySelectorAll('#delivery-time');
    const estimatedTime = calculateDeliveryTime();
    
    deliveryTimeElements.forEach(element => {
        element.textContent = estimatedTime + ' minutes';
    });
}

// Process payment confirmation with business tracking
function processPaymentConfirmation(paymentMethod) {
    const confirmBtn = document.getElementById('confirm-payment');
    const originalText = confirmBtn.innerHTML;
    
    // Show loading state
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    
    // Simulate API call
    setTimeout(() => {
        // Track order completion for business analytics
        const orderData = {
            orderId: 'ORD' + Date.now().toString().slice(-6),
            total: order.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            items: order,
            paymentMethod: paymentMethod,
            tableNumber: currentTable,
            timestamp: new Date().toISOString()
        };
        
        trackOrderCompletion(orderData);
        
        // Hide payment options and show rating prompt
        document.querySelector('.payment-options').classList.add('hidden');
        document.querySelector('.rating-prompt').classList.remove('hidden');
        
        // Reset button
        confirmBtn.disabled = false;
        confirmBtn.innerHTML = originalText;
        
        console.log(`Payment processed via ${paymentMethod}`);
    }, 1500);
}

// Setup rating system
function setupRatingSystem() {
    const emojiOptions = document.querySelectorAll('.emoji-option');
    const stars = document.querySelectorAll('.star');
    const feedbackContainer = document.querySelector('.feedback-container');
    const socialShare = document.querySelector('.social-share');
    const thankYouMessage = document.querySelector('.thank-you-message');
    const submitFeedbackBtn = document.getElementById('submit-feedback');
    const closeSuccessBtn = document.getElementById('close-success');
    
    let currentRating = 5; // Default to 5 stars
    
    // Handle emoji selection
    emojiOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all emojis
            emojiOptions.forEach(emoji => emoji.classList.remove('active'));
            // Add active class to clicked emoji
            this.classList.add('active');
            
            // Update current rating and highlight stars
            currentRating = parseInt(this.dataset.rating);
            highlightStars(currentRating);
            
            // Show feedback form for ratings 1-4, show social share for 5
            if (currentRating < 5) {
                feedbackContainer.classList.remove('hidden');
                socialShare.classList.add('hidden');
            } else {
                feedbackContainer.classList.add('hidden');
                socialShare.classList.remove('hidden');
            }
        });
    });
    
    // Handle star rating
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            currentRating = rating;
            highlightStars(rating);
            
            // Update emoji to match the star rating
            emojiOptions.forEach(emoji => {
                emoji.classList.remove('active');
                if (parseInt(emoji.dataset.rating) === rating) {
                    emoji.classList.add('active');
                }
            });
            
            // Show feedback form for ratings 1-4, show social share for 5
            if (rating < 5) {
                feedbackContainer.classList.remove('hidden');
                socialShare.classList.add('hidden');
            } else {
                feedbackContainer.classList.add('hidden');
                socialShare.classList.remove('hidden');
            }
        });
        
        // Add hover effect
        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.dataset.rating);
            highlightStars(rating);
        });
        
        star.addEventListener('mouseout', function() {
            highlightStars(currentRating);
        });
    });
    
    // Handle feedback submission
    submitFeedbackBtn.addEventListener('click', function() {
        const customerName = document.getElementById('customer-name').value.trim();
        const customerPhone = document.getElementById('customer-phone').value.trim();
        const feedbackText = document.getElementById('feedback-text').value.trim();
        
        // In a real app, you would send this data to your server
        console.log('Feedback submitted:', {
            rating: currentRating,
            name: customerName,
            phone: customerPhone,
            feedback: feedbackText
        });
        
        // Show thank you message
        document.querySelector('.rating-prompt').classList.add('hidden');
        thankYouMessage.classList.remove('hidden');
        
        // Generate coupon code
        generateCoupon();
    });
    
    // Handle social share buttons
    document.querySelectorAll('.social-btn').forEach(btn => {
        if (btn.classList.contains('skip')) {
            btn.addEventListener('click', function() {
                // Show thank you message without sharing
                document.querySelector('.rating-prompt').classList.add('hidden');
                thankYouMessage.classList.remove('hidden');
                generateCoupon();
            });
        } else {
            btn.addEventListener('click', function() {
                // In a real app, this would share to the respective platform
                const platform = this.classList.contains('facebook') ? 'Facebook' : 'WhatsApp';
                console.log(`Sharing to ${platform}`);
                
                // Show thank you message after sharing
                document.querySelector('.rating-prompt').classList.add('hidden');
                thankYouMessage.classList.remove('hidden');
                generateCoupon();
            });
        }
    });
    
    // Handle close success message
    closeSuccessBtn.addEventListener('click', function() {
        // Reset the order and close the modal
        order = [];
        updateOrderSummary();
        orderConfirmation.classList.add('hidden');
        document.querySelector('.payment-methods').classList.remove('hidden');
        document.querySelector('.payment-success').classList.add('hidden');
        document.querySelector('.rating-prompt').classList.add('hidden');
        thankYouMessage.classList.add('hidden');
        
        // Reset form
        document.getElementById('customer-name').value = '';
        document.getElementById('customer-phone').value = '';
        document.getElementById('feedback-text').value = '';
        
        // Reset rating
        currentRating = 5;
        highlightStars(5);
        emojiOptions.forEach(emoji => {
            emoji.classList.remove('active');
            if (parseInt(emoji.dataset.rating) === 5) {
                emoji.classList.add('active');
            }
        });
    });
    
    // Helper function to highlight stars
    function highlightStars(rating) {
        stars.forEach(star => {
            if (parseInt(star.dataset.rating) <= rating) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
    
    // Generate a random coupon code
    function generateCoupon() {
        const couponCode = 'DINE' + Math.floor(1000 + Math.random() * 9000);
        document.querySelector('.coupon-code').textContent = couponCode;
        
        // Set coupon expiration (7 days from now)
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 7);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        document.querySelector('.coupon-box p').textContent = 
            `Valid until ${expiryDate.toLocaleDateString('en-US', options)}`;
    }
}

// Add loading animation while menu loads
function showLoading() {
    const loadingHTML = `
        <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>Loading Menu...</p>
        </div>
    `;
    menuCategories.innerHTML = loadingHTML;
}

// Show item details modal
function showItemDetails(item) {
    const modal = document.createElement('div');
    modal.className = 'modal item-details-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${item.name}</h2>
                <span class="close-btn">&times;</span>
            </div>
            <div class="modal-body">
                <div class="item-details">
                    <span class="veg-indicator ${item.type === 'veg' ? 'veg' : 'non-veg'}"></span>
                    <p>${item.description}</p>
                    <div class="item-price">₹${item.price.toFixed(2)}</div>
                    <div class="item-actions">
                        <button class="btn add-to-order" data-id="${item.id}">Add to Order</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.remove('hidden');
    
    // Close modal handlers
    modal.querySelector('.close-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Add to order button
    modal.querySelector('.add-to-order').addEventListener('click', () => {
        const plusBtn = document.querySelector(`.quantity-btn.plus[data-id="${item.id}"]`);
        if (plusBtn) plusBtn.click();
        document.body.removeChild(modal);
    });
}

// Enhanced order tracking and business analytics
function trackOrderCompletion(orderData) {
    // Update business analytics
    businessData.totalOrders++;
    businessData.revenue += orderData.total;
    
    // Track popular items
    orderData.items.forEach(item => {
        if (!businessData.topSellingItems.includes(item.id)) {
            businessData.topSellingItems.push(item.id);
            // Keep only top 5
            if (businessData.topSellingItems.length > 5) {
                businessData.topSellingItems.shift();
            }
        }
    });
    
    // Calculate new average order value
    businessData.avgOrderValue = businessData.revenue / businessData.totalOrders;
    
    // Save to localStorage (in real app, send to backend)
    localStorage.setItem('businessData', JSON.stringify(businessData));
    
    console.log('Order tracked:', {
        orderId: orderData.orderId,
        total: orderData.total,
        items: orderData.items.length,
        timestamp: new Date().toISOString()
    });
}

// Real-time order status updates
function updateOrderStatus(orderId, status) {
    const statusUpdates = {
        'confirmed': '👨‍🍳 Chef confirmed your order',
        'preparing': '🍳 Your order is being prepared',
        'ready': '✅ Your order is ready for pickup',
        'served': '🍽️ Your order has been served'
    };
    
    const message = statusUpdates[status];
    if (message) {
        showNotification(`Order #${orderId}: ${message}`);
    }
}

// Enhanced customer insights
function generateCustomerInsights() {
    const insights = {
        peakHours: businessData.peakHours,
        avgOrderValue: businessData.avgOrderValue,
        topCategories: getTopCategories(),
        customerRetention: businessData.customerRetention,
        revenuePerDay: (businessData.revenue / 30).toFixed(0), // Assuming 30 days
        ordersPerHour: Math.round(businessData.totalOrders / 12), // Assuming 12 operating hours
    };
    
    return insights;
}

function getTopCategories() {
    const categorySales = {};
    
    businessData.topSellingItems.forEach(itemId => {
        const item = findMenuItemById(itemId);
        if (item) {
            for (const category in menuData) {
                if (menuData[category].find(menuItem => menuItem.id === itemId)) {
                    categorySales[category] = (categorySales[category] || 0) + 1;
                    break;
                }
            }
        }
    });
    
    return Object.entries(categorySales)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 3)
        .map(([category]) => category);
}

// Show business insights dashboard
function showBusinessInsights() {
    const insights = generateCustomerInsights();
    
    const insightsHTML = `
        <div class="business-insights">
            <h3>📈 Business Insights</h3>
            <div class="insights-grid">
                <div class="insight-card">
                    <div class="insight-icon">💰</div>
                    <div class="insight-data">
                        <span class="insight-value">₹${insights.revenuePerDay}</span>
                        <span class="insight-label">Daily Revenue</span>
                    </div>
                </div>
                <div class="insight-card">
                    <div class="insight-icon">📊</div>
                    <div class="insight-data">
                        <span class="insight-value">${insights.ordersPerHour}</span>
                        <span class="insight-label">Orders/Hour</span>
                    </div>
                </div>
                <div class="insight-card">
                    <div class="insight-icon">🎯</div>
                    <div class="insight-data">
                        <span class="insight-value">${insights.customerRetention}%</span>
                        <span class="insight-label">Retention Rate</span>
                    </div>
                </div>
                <div class="insight-card">
                    <div class="insight-icon">⏰</div>
                    <div class="insight-data">
                        <span class="insight-value">${insights.peakHours.join(', ')}</span>
                        <span class="insight-label">Peak Hours</span>
                    </div>
                </div>
            </div>
            <div class="top-categories">
                <h4>🏆 Top Categories</h4>
                <div class="category-list">
                    ${insights.topCategories.map((category, index) => `
                        <div class="category-item">
                            <span class="category-rank">#${index + 1}</span>
                            <span class="category-name">${category}</span>
                            <span class="category-icon">${categoryIcons[category] || '🍽️'}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    // Insert insights after analytics
    const analyticsSection = document.querySelector('.business-analytics');
    if (analyticsSection) {
        analyticsSection.insertAdjacentHTML('afterend', insightsHTML);
    }
}

// Calculate estimated delivery time based on order complexity
function calculateDeliveryTime() {
    if (order.length === 0) return '15-20';
    
    let baseTime = 15; // Base preparation time in minutes
    let additionalTime = 0;
    
    // Add time based on item count
    const totalItems = order.reduce((sum, item) => sum + item.quantity, 0);
    additionalTime += Math.min(totalItems * 2, 15); // Max 15 minutes for quantity
    
    // Add time based on item complexity (main course takes longer)
    order.forEach(item => {
        if (item.name.toLowerCase().includes('biryani') || 
            item.name.toLowerCase().includes('butter') ||
            item.name.toLowerCase().includes('main')) {
            additionalTime += 3;
        }
    });
    
    const totalTime = baseTime + additionalTime;
    return `${totalTime}-${totalTime + 5}`;
}

// Make header sticky on scroll and add hero transitions
function handleScroll() {
    const header = document.querySelector('.header');
    const menuHero = document.querySelector('.menu-hero');
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
        if (menuHero) {
            menuHero.classList.add('scrolled');
        }
    } else {
        header.classList.remove('scrolled');
        if (menuHero) {
            menuHero.classList.remove('scrolled');
        }
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Show loading state
    showLoading();
    
    // Add scroll event listener for sticky header
    window.addEventListener('scroll', handleScroll);
    
    // Initialize the app after a short delay to show loading state
    setTimeout(() => {
        init();
        
        // Add animation to menu items after they're loaded
        setTimeout(() => {
            const menuItems = document.querySelectorAll('.menu-item');
            menuItems.forEach((item, index) => {
                item.style.animationDelay = `${index * 0.05}s`;
                item.classList.add('animate-fade-in');
            });
            
            // Trigger scroll handler to set initial header state
            handleScroll();
        }, 100);
    }, 800); // Simulate loading time
});

// Initialize the application
function init() {
    // Initialize DOM elements first
    initializeDOMElements();
    initializeAdditionalDOMElements();
    
    // Generate tables (1-20)
    generateTables(20);
    
    // Set up event listeners
    setupEventListeners();
    
    // Setup promotional events
    setupPromotionalEvents();
    
    // Show business analytics (for demo purposes)
    showBusinessAnalytics();
    
    // Show business insights
    showBusinessInsights();
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
