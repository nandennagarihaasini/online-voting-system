// ==========================================================================
// VILLAGE MART - CORE APPLICATION ENGINE
// ==========================================================================

// 1. PRODUCT DATABASE
const PRODUCTS = [
    {
        id: "p1",
        name: "Vijaya Pure Ghee",
        teluguName: "విజయ్ స్వచ్ఛమైన నెయ్యి",
        category: "Edible Oils",
        mrp: 360,
        price: 325,
        weight: "500ml",
        rating: 4.8,
        reviews: 245,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1589733901241-5e3a2283096a?w=500&q=80",
        description: "Experience the rich aroma and authentic granular texture of Vijaya Pure Ghee. Crafted traditionally from premium dairy cream, perfect for hot rice, traditional sweets, and festive cooking."
    },
    {
        id: "p2",
        name: "Freedom Groundnut Oil",
        teluguName: "ఫ్రీడమ్ వేరుశనగ నూనె",
        category: "Edible Oils",
        mrp: 210,
        price: 185,
        weight: "1L",
        rating: 4.5,
        reviews: 188,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
        description: "Freedom Double Refined Groundnut Oil offers the pure aroma of freshly roasted groundnuts. Extremely high smoke point, ideal for deep frying and traditional Telugu curries."
    },
    {
        id: "p3",
        name: "Aashirvaad Superior MP Atta",
        teluguName: "ఆశీర్వాద్ గోధుమ పిండి",
        category: "Flours",
        mrp: 299,
        price: 265,
        weight: "5kg",
        rating: 4.7,
        reviews: 512,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80",
        description: "Aashirvaad Whole Wheat Atta is made from select premium golden grains harvested from MP fields. Stone-ground to lock in nutrition and dietary fiber, guaranteeing soft rotis that stay fresh for hours."
    },
    {
        id: "p4",
        name: "Toor Dal (Premium Quality)",
        teluguName: "కందిపప్పు (ప్రీమియం)",
        category: "Pulses",
        mrp: 195,
        price: 168,
        weight: "1kg",
        rating: 4.6,
        reviews: 94,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80",
        description: "Unpolished, organically processed Toor Dal. Handpicked and packed hygienically. Cooks evenly and delivers a rich traditional aroma for your daily Pappu and Sambar."
    },
    {
        id: "p5",
        name: "Moong Dal (Yellow Split)",
        teluguName: "పెసరపప్పు",
        category: "Pulses",
        mrp: 170,
        price: 142,
        weight: "1kg",
        rating: 4.4,
        reviews: 78,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80",
        description: "Naturally grown split Moong Dal. Nutrient-rich and extremely easy to digest. Ideal for Kichdi, traditional Andhra Pongal, and high-protein dals."
    },
    {
        id: "p6",
        name: "Premium Whole Cashews",
        teluguName: "జీడిపప్పు (బద్దలు లేనివి)",
        category: "Dry Fruits",
        mrp: 580,
        price: 499,
        weight: "500g",
        rating: 4.8,
        reviews: 156,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&q=80",
        description: "Premium large-sized, crunchy whole Cashews. Packed with nutritious healthy fats, minerals, and vitamins. Ideal for direct snacking or enriching traditional payasams."
    },
    {
        id: "p7",
        name: "Premium California Almonds",
        teluguName: "బాదం పప్పు",
        category: "Dry Fruits",
        mrp: 490,
        price: 410,
        weight: "500g",
        rating: 4.7,
        reviews: 210,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&q=80",
        description: "Grade-A California Almonds loaded with antioxidants and Vitamin E. Perfect for daily consumption. Soak overnight for a healthy start to your day."
    },
    {
        id: "p8",
        name: "Organic Block Jaggery",
        teluguName: "బెల్లం దిమ్మ",
        category: "Beverages & Sugar",
        mrp: 90,
        price: 68,
        weight: "1kg",
        rating: 4.5,
        reviews: 115,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=500&q=80",
        description: "Pure, chemical-free organic Jaggery made from clean sugarcane juice extract. A healthy mineral-rich substitute for white sugar. Enhances the flavor of sweets and teas."
    },
    {
        id: "p9",
        name: "Refined White Sugar",
        teluguName: "తెల్ల పంచదార",
        category: "Beverages & Sugar",
        mrp: 60,
        price: 48,
        weight: "1kg",
        rating: 4.2,
        reviews: 320,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1581798459219-318e76aecc7b?w=500&q=80",
        description: "Premium grade double refined sulfur-free white sugar. Fine crystalline texture that dissolves instantly. Hygienically processed for daily beverages."
    },
    {
        id: "p10",
        name: "Harpic Power Plus Toilet Cleaner",
        teluguName: "హార్పిక్ టాయిలెట్ క్లీనర్",
        category: "Cleaning",
        mrp: 235,
        price: 199,
        weight: "1L",
        rating: 4.6,
        reviews: 450,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
        description: "Harpic Power Plus is a highly active disinfectant toilet cleaner that kills 99.9% of germs. Removes tough yellow stains, scale deposits, and leaves a fresh clean fragrance."
    },
    {
        id: "p11",
        name: "Lizol Disinfectant Floor Cleaner",
        teluguName: "లైజాల్ ఫ్లోర్ క్లీనర్",
        category: "Cleaning",
        mrp: 220,
        price: 189,
        weight: "1L",
        rating: 4.5,
        reviews: 380,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
        description: "Lizol Disinfectant Liquid Floor Cleaner eliminates 99.9% of viruses and bacteria. Safe for all floor types including marble, wood, and tiles. Refreshing pine fragrance."
    },
    {
        id: "p12",
        name: "Vim Lemon Dishwash Liquid",
        teluguName: "విమ్ డిష్‌వాష్ లిక్విడ్",
        category: "Cleaning",
        mrp: 125,
        price: 99,
        weight: "500ml",
        rating: 4.7,
        reviews: 640,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
        description: "With the power of 100 lemons, Vim Dishwash Liquid cuts grease instantly. Soft on hands and leaves stainless steel and glassware sparkling clean with no residue."
    },
    // EXTRA PREMIUM PRODUCTS FOR COMPLETENESS
    {
        id: "p13",
        name: "India Gate Basmati Rice (Super)",
        teluguName: "ఇండియా గేట్ బాస్మతి బియ్యం",
        category: "Rice & Grains",
        mrp: 650,
        price: 549,
        weight: "5kg",
        rating: 4.8,
        reviews: 310,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80",
        description: "Aged for 2 years, India Gate Super Basmati Rice grains expand to double their size when cooked. Exquisite aroma and fluffy, non-sticky texture, ideal for authentic biryanis."
    },
    {
        id: "p14",
        name: "Organic Ragi (Finger Millet)",
        teluguName: "రాగులు (తృణధాన్యాలు)",
        category: "Millets",
        mrp: 95,
        price: 75,
        weight: "1kg",
        rating: 4.5,
        reviews: 82,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80",
        description: "Unadulterated and gluten-free whole finger millets (Ragi). Packed with calcium and dietary fiber. Highly recommended for baby food, ragi malt, and weight loss diets."
    },
    {
        id: "p15",
        name: "Everest Tikhalal Chilli Powder",
        teluguName: "కారం పొడి",
        category: "Spices",
        mrp: 110,
        price: 94,
        weight: "200g",
        rating: 4.6,
        reviews: 145,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80",
        description: "Everest Tikhalal is a fine-ground red chilli powder that provides an intensely spicy flavor along with a rich, dark red color to curries and pickles."
    },
    {
        id: "p16",
        name: "Tata Salt Lite (Low Sodium)",
        teluguName: "టాటా ఉప్పు (తక్కువ సోడియం)",
        category: "Salt",
        mrp: 50,
        price: 42,
        weight: "1kg",
        rating: 4.4,
        reviews: 195,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1581798459219-318e76aecc7b?w=500&q=80",
        description: "Tata Salt Lite contains 15% less sodium than regular iodized salt, helping you manage blood pressure and cardiovascular health while keeping foods delicious."
    },
    {
        id: "p17",
        name: "Mysore Sandal Soap Premium",
        teluguName: "మైసూర్ శాండల్ సబ్బు",
        category: "Personal Care",
        mrp: 85,
        price: 72,
        weight: "125g",
        rating: 4.8,
        reviews: 290,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
        description: "The only soap in the world made with 100% pure natural sandalwood oil. Nourishes skin, improves complexion, and offers an enchanting, long-lasting scent."
    },
    {
        id: "p18",
        name: "Surf Excel Easy Wash Detergent",
        teluguName: "సర్‌ఫ్ ఎక్సెల్ ఈజీ వాష్",
        category: "Laundry",
        mrp: 180,
        price: 155,
        weight: "1kg",
        rating: 4.6,
        reviews: 420,
        isBestseller: true,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
        description: "Surf Excel Easy Wash breaks down tough stains like mud, grease, and ink instantly in bucket washes, keeping clothes looking bright and smelling fresh."
    },
    {
        id: "p19",
        name: "Ujala Supreme Fabric Whitener",
        teluguName: "ఉజాలా నీలి రంగు ద్రవం",
        category: "Fabric Whiteners",
        mrp: 70,
        price: 58,
        weight: "250ml",
        rating: 4.4,
        reviews: 155,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
        description: "Ujala Supreme liquid whitener brightens white garments with just four drops. Dissolves easily in water, leaving fabrics crystal white with no blue patches."
    },
    {
        id: "p20",
        name: "Comfort Morning Fresh Conditioner",
        teluguName: "కంఫర్ట్ ఫ్యాబ్రిక్ కండిషనర్",
        category: "Fabric Conditioners",
        mrp: 260,
        price: 220,
        weight: "860ml",
        rating: 4.7,
        reviews: 320,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
        description: "Comfort Fabric Conditioner coat individual fibers to prevent damage, leaving shirts and bedsheets soft, static-free, and fragrant for up to 14 days."
    },
    {
        id: "p21",
        name: "Premium Phool Incense Sticks",
        teluguName: "పూల్ అగరబత్తి",
        category: "Household Essentials",
        mrp: 150,
        price: 135,
        weight: "40 sticks",
        rating: 4.6,
        reviews: 118,
        isBestseller: false,
        image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=500&q=80",
        description: "Handcrafted from recycled temple flowers and natural essential oils. 100% charcoal-free, therapeutic aroma. Cleanses negative energy, perfect for daily prayers."
    }
];

const CATEGORIES = [
    "All", "Spices", "Rice & Grains", "Millets", "Flours", "Pulses", "Salt", 
    "Personal Care", "Laundry", "Fabric Whiteners", "Fabric Conditioners", 
    "Edible Oils", "Beverages & Sugar", "Dry Fruits", "Cleaning", "Household Essentials"
];

// 2. APPLICATION STATE
const STATE = {
    cart: [],
    wishlist: [],
    activeCategory: "All",
    searchQuery: "",
    sortMode: "default",
    theme: "light",
    coupon: null,
    discountAmount: 0,
    address: null,
    activeOrder: null,
    trackingInterval: null
};

// 3. UI ELEMENT CACHE
const DOM = {
    body: document.body,
    desktopCategoryList: document.getElementById("desktop-category-list"),
    mobileCategoryList: document.getElementById("mobile-category-list"),
    productGrid: document.getElementById("product-grid"),
    dailyEssentialsGrid: document.getElementById("daily-essentials-grid"),
    bestsellerTrack: document.getElementById("bestseller-track"),
    
    // Search
    globalSearch: document.getElementById("global-search"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    searchSuggestions: document.getElementById("search-suggestions"),
    searchResultInfo: document.getElementById("search-result-info"),
    searchQueryText: document.getElementById("search-query-text"),
    clearSearchPill: document.getElementById("clear-search-pill"),
    sortSelect: document.getElementById("sort-select"),
    currentCategoryTitle: document.getElementById("current-category-title"),
    
    // Header & Badges
    themeToggle: document.getElementById("theme-toggle"),
    currentLocation: document.getElementById("current-location"),
    wishlistBadge: document.getElementById("wishlist-badge"),
    cartBadge: document.getElementById("cart-badge"),
    cartTotalValue: document.getElementById("cart-total-value"),
    
    // Sidebars/Drawers
    cartSidebar: document.getElementById("cart-sidebar"),
    cartOverlay: document.getElementById("cart-overlay"),
    cartTriggerBtn: document.getElementById("cart-trigger-btn"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    
    wishlistSidebar: document.getElementById("wishlist-sidebar"),
    wishlistOverlay: document.getElementById("wishlist-overlay"),
    wishlistTriggerBtn: document.getElementById("wishlist-trigger-btn"),
    closeWishlistBtn: document.getElementById("close-wishlist-btn"),
    
    mobileCategoriesPanel: document.getElementById("mobile-categories-panel"),
    mobileCategoriesOverlay: document.getElementById("mobile-categories-overlay"),
    closeMobileCategoriesBtn: document.getElementById("close-mobile-categories-btn"),
    mobilePanelCategoriesGrid: document.getElementById("mobile-panel-categories-grid"),
    
    profilePanel: document.getElementById("profile-panel"),
    profileOverlay: document.getElementById("profile-overlay"),
    closeProfileBtn: document.getElementById("close-profile-btn"),
    
    // Cart drawer content
    deliveryProgressText: document.getElementById("delivery-progress-text"),
    deliveryProgressPercent: document.getElementById("delivery-progress-percent"),
    deliveryProgressFill: document.getElementById("delivery-progress-fill"),
    emptyCartState: document.getElementById("empty-cart-state"),
    cartItems: document.getElementById("cart-items"),
    cartSummaryFooter: document.getElementById("cart-summary-footer"),
    cartShopNow: document.getElementById("cart-shop-now"),
    
    // Coupons & Billing
    couponCodeInput: document.getElementById("coupon-code"),
    applyCouponBtn: document.getElementById("apply-coupon-btn"),
    couponMessage: document.getElementById("coupon-message"),
    billSubtotal: document.getElementById("bill-subtotal"),
    billCouponDiscountRow: document.getElementById("bill-coupon-discount-row"),
    appliedCouponName: document.getElementById("applied-coupon-name"),
    billDiscount: document.getElementById("bill-discount"),
    billDelivery: document.getElementById("bill-delivery"),
    billGrandTotal: document.getElementById("bill-grand-total"),
    billSavingsBanner: document.getElementById("bill-savings-banner"),
    proceedCheckoutBtn: document.getElementById("proceed-checkout-btn"),
    
    // Wishlist items container
    wishlistItems: document.getElementById("wishlist-items"),
    emptyWishlistState: document.getElementById("empty-wishlist-state"),
    
    // Detail Modal
    productDetailModal: document.getElementById("product-detail-modal"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    productModalBody: document.getElementById("product-modal-body"),
    
    // Checkout Views
    checkoutView: document.getElementById("checkout-view"),
    checkoutBackBtn: document.getElementById("checkout-back-btn"),
    addressForm: document.getElementById("address-form"),
    saveAddressBtn: document.getElementById("save-address-btn"),
    savedAddressSummary: document.getElementById("saved-address-summary"),
    summaryName: document.getElementById("summary-name"),
    summaryPhone: document.getElementById("summary-phone"),
    summaryText: document.getElementById("summary-text"),
    editAddressBtn: document.getElementById("edit-address-btn"),
    paymentCardContainer: document.getElementById("payment-card-container"),
    paymentOptions: document.getElementById("payment-options"),
    placeOrderBtn: document.getElementById("place-order-btn"),
    
    checkoutSummaryItems: document.getElementById("checkout-summary-items"),
    checkoutSubtotal: document.getElementById("checkout-subtotal"),
    checkoutCouponDiscountRow: document.getElementById("checkout-coupon-discount-row"),
    checkoutDiscount: document.getElementById("checkout-discount"),
    checkoutDelivery: document.getElementById("checkout-delivery"),
    checkoutPayableAmount: document.getElementById("checkout-payable-amount"),
    checkoutSavingsBanner: document.getElementById("checkout-savings-banner"),
    
    // Tracking view
    trackingView: document.getElementById("tracking-view"),
    trackingOrderId: document.getElementById("tracking-order-id"),
    trackingEta: document.getElementById("tracking-eta"),
    trackingItemsList: document.getElementById("tracking-items-list"),
    trackingDeliveryAddress: document.getElementById("tracking-delivery-address"),
    trackingPaymentMethod: document.getElementById("tracking-payment-method"),
    trackingTotalAmount: document.getElementById("tracking-total-amount"),
    trackingBackHome: document.getElementById("tracking-back-home"),
    
    // Mobile layouts
    mobileFloatingCart: document.getElementById("mobile-floating-cart"),
    mobileCartItemsLbl: document.getElementById("mobile-cart-items-lbl"),
    mobileCartPriceLbl: document.getElementById("mobile-cart-price-lbl"),
    mobileCartTrigger: document.getElementById("mobile-cart-trigger"),
    
    // Mobile nav triggers
    navHome: document.getElementById("nav-home"),
    navCategoriesToggle: document.getElementById("nav-categories-toggle"),
    navCartToggle: document.getElementById("nav-cart-toggle"),
    mobileNavCartBadge: document.getElementById("mobile-nav-cart-badge"),
    navProfileToggle: document.getElementById("nav-profile-toggle"),
    profileOrdersBtn: document.getElementById("profile-orders-btn"),
    profileAddressesBtn: document.getElementById("profile-addresses-btn"),
    profileWishlistBtn: document.getElementById("profile-wishlist-btn"),
    closeProfileBtn: document.getElementById("close-profile-btn"),
    logoHome: document.getElementById("logo-home"),
    
    // Carousel navigation
    bestsellerPrev: document.getElementById("bestseller-prev"),
    bestsellerNext: document.getElementById("bestseller-next"),
    
    // Notifications
    pushNotificationContainer: document.getElementById("push-notification-container")
};

// 4. STORAGE UTIL
const Storage = {
    save(key, val) {
        localStorage.setItem(key, JSON.stringify(val));
    },
    load(key, fallback) {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
    }
};

// ==========================================================================
// CORE INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Load state from Storage
    STATE.cart = Storage.load("gfm_cart", []);
    STATE.wishlist = Storage.load("gfm_wishlist", []);
    STATE.theme = Storage.load("gfm_theme", "light");
    STATE.address = Storage.load("gfm_address", null);
    
    // Setup Theme
    applyTheme(STATE.theme);
    
    // Mock Location
    DOM.currentLocation.textContent = STATE.address ? 
        `${STATE.address.flat}, ${STATE.address.street}` : 
        "H.No 402, Gachibowli, Hyderabad";

    // Build categories elements
    buildCategories();

    // Renders
    renderCatalog();
    renderBestSellers();
    renderDailyEssentials();
    updateCartUI();
    updateWishlistUI();
    
    // Setup Listeners
    setupEventListeners();
    
    // Initial Icons Render
    lucide.createIcons();
    
    // Show a greeting notification
    setTimeout(() => {
        showPushNotification("Welcome to Guru Family Mart! 🌾", "Enjoy 10-minute delivery direct from Telangana farms. Use code WELCOME50 for ₹50 off!");
    }, 1500);
});

// ==========================================================================
// RENDERING ENGINES
// ==========================================================================

// Category lists builder
function buildCategories() {
    // 1. Desktop Sidebar Menu
    DOM.desktopCategoryList.innerHTML = CATEGORIES.map(cat => {
        const count = cat === "All" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === cat).length;
        const isActive = cat === STATE.activeCategory;
        return `
            <li>
                <button class="sidebar-item-btn ${isActive ? 'active' : ''}" data-category="${cat}">
                    <span>${cat}</span>
                    <span class="sidebar-item-count">${count}</span>
                </button>
            </li>
        `;
    }).join("");

    // 2. Mobile Horizontal Pills Scroll
    DOM.mobileCategoryList.innerHTML = CATEGORIES.map(cat => {
        const isActive = cat === STATE.activeCategory;
        return `
            <button class="category-pill ${isActive ? 'active' : ''}" data-category="${cat}">
                ${cat}
            </button>
        `;
    }).join("");

    // 3. Mobile Categories Panel Slide In Grid
    DOM.mobilePanelCategoriesGrid.innerHTML = CATEGORIES.filter(cat => cat !== "All").map(cat => {
        const icon = getCategoryIcon(cat);
        const isActive = cat === STATE.activeCategory;
        return `
            <div class="mobile-cat-item ${isActive ? 'active' : ''}" data-category="${cat}">
                <span class="mobile-cat-icon">${icon}</span>
                <span class="mobile-cat-name">${cat}</span>
            </div>
        `;
    }).join("");
}

// Map categories to emojis for icons
function getCategoryIcon(category) {
    const icons = {
        "Spices": "🌶️",
        "Rice & Grains": "🌾",
        "Millets": "🌾",
        "Flours": "🍞",
        "Pulses": "🍲",
        "Salt": "🧂",
        "Personal Care": "🧴",
        "Laundry": "🧼",
        "Fabric Whiteners": "💧",
        "Fabric Conditioners": "🌸",
        "Edible Oils": "🧴",
        "Beverages & Sugar": "☕",
        "Dry Fruits": "🌰",
        "Cleaning": "🧹",
        "Household Essentials": "🏡"
    };
    return icons[category] || "📦";
}

// Master Render Catalog Products
function renderCatalog() {
    let filtered = [...PRODUCTS];

    // Filter by Category
    if (STATE.activeCategory !== "All") {
        filtered = filtered.filter(p => p.category === STATE.activeCategory);
    }

    // Filter by Search Query
    if (STATE.searchQuery.trim() !== "") {
        const q = STATE.searchQuery.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(q) || 
            p.teluguName.toLowerCase().includes(q) || 
            p.category.toLowerCase().includes(q)
        );
        
        DOM.searchResultInfo.classList.remove("hide");
        DOM.searchQueryText.textContent = STATE.searchQuery;
    } else {
        DOM.searchResultInfo.classList.add("hide");
    }

    // Sort Products
    if (STATE.sortMode === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (STATE.sortMode === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (STATE.sortMode === "discount") {
        filtered.sort((a, b) => (b.mrp - b.price) - (a.mrp - a.price));
    } else if (STATE.sortMode === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // Render title
    DOM.currentCategoryTitle.textContent = STATE.searchQuery ? "Search Results" : `${STATE.activeCategory} Products`;
    
    // Fallback if empty
    if (filtered.length === 0) {
        DOM.productGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-icon"><i data-lucide="package-search"></i></div>
                <h4>No products found</h4>
                <p>We couldn't find matches for "${STATE.searchQuery}". Try different spelling or keywords.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    DOM.productGrid.innerHTML = filtered.map(prod => renderProductCardHTML(prod)).join("");
    lucide.createIcons();
}

// Render BestSellers Horizontal slider
function renderBestSellers() {
    const bestsellers = PRODUCTS.filter(p => p.isBestseller);
    DOM.bestsellerTrack.innerHTML = bestsellers.map(prod => renderProductCardHTML(prod)).join("");
}

// Render Daily Essentials Grid
function renderDailyEssentials() {
    // Select cleaning, laundry, and personal care products
    const essentials = PRODUCTS.filter(p => ["Cleaning", "Personal Care", "Laundry"].includes(p.category)).slice(0, 4);
    DOM.dailyEssentialsGrid.innerHTML = essentials.map(prod => renderProductCardHTML(prod)).join("");
}

// Reusable Product Card HTML Template generator
function renderProductCardHTML(prod) {
    const cartItem = STATE.cart.find(item => item.productId === prod.id);
    const inCart = !!cartItem;
    const qty = inCart ? cartItem.quantity : 0;
    const inWishlist = STATE.wishlist.includes(prod.id);
    
    const savings = prod.mrp - prod.price;
    const discountPercent = Math.round((savings / prod.mrp) * 100);

    return `
        <article class="product-card" id="card-${prod.id}">
            ${prod.isBestseller ? `<span class="bestseller-badge">Bestseller</span>` : ""}
            <button class="wishlist-heart-btn ${inWishlist ? 'active' : ''}" data-id="${prod.id}" aria-label="Add to Wishlist">
                <i data-lucide="heart"></i>
            </button>
            <div class="product-image-container" data-id="${prod.id}">
                <img src="${prod.image}" alt="${prod.name}" class="product-img" loading="lazy">
            </div>
            <div class="product-rating-row">
                <span class="star-rating"><i data-lucide="star"></i></span>
                <span class="rating-value">${prod.rating}</span>
                <span class="rating-count">(${prod.reviews})</span>
            </div>
            <h4 class="product-name-eng" data-id="${prod.id}">${prod.name}</h4>
            <div class="product-name-tel">${prod.teluguName}</div>
            <div class="product-weight">${prod.weight}</div>
            <div class="product-card-footer">
                <div class="price-details">
                    <span class="selling-price">₹${prod.price}</span>
                    <span class="mrp-price">₹${prod.mrp}</span>
                    ${savings > 0 ? `<span class="savings-tag">Save ₹${savings} (${discountPercent}% OFF)</span>` : ""}
                </div>
                <div class="qty-control-wrapper">
                    <button class="btn-add-to-cart ${inCart ? 'hide' : ''}" data-id="${prod.id}">ADD</button>
                    <div class="qty-editor ${inCart ? '' : 'hide'}" id="qty-ctrl-${prod.id}">
                        <button class="qty-btn dec" data-id="${prod.id}"><i data-lucide="minus"></i></button>
                        <span class="qty-value" id="qty-val-${prod.id}">${qty}</span>
                        <button class="qty-btn inc" data-id="${prod.id}"><i data-lucide="plus"></i></button>
                    </div>
                </div>
            </div>
        </article>
    `;
}

// ==========================================================================
// EVENT LISTENERS & DELEGATIONS
// ==========================================================================
function setupEventListeners() {
    // 1. Theme Toggle Click
    DOM.themeToggle.addEventListener("click", () => {
        const newTheme = STATE.theme === "light" ? "dark" : "light";
        applyTheme(newTheme);
    });

    // 2. Navigation & Layout Toggles
    DOM.cartTriggerBtn.addEventListener("click", () => toggleCart(true));
    DOM.closeCartBtn.addEventListener("click", () => toggleCart(false));
    DOM.cartOverlay.addEventListener("click", () => toggleCart(false));
    DOM.cartShopNow.addEventListener("click", () => toggleCart(false));

    DOM.wishlistTriggerBtn.addEventListener("click", () => toggleWishlist(true));
    DOM.closeWishlistBtn.addEventListener("click", () => toggleWishlist(false));
    DOM.wishlistOverlay.addEventListener("click", () => toggleWishlist(false));

    DOM.navHome.addEventListener("click", () => {
        resetFilters();
        toggleCart(false);
        toggleWishlist(false);
        toggleCategoriesPanel(false);
        toggleProfilePanel(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    
    DOM.logoHome.addEventListener("click", (e) => {
        e.preventDefault();
        resetFilters();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    DOM.navCategoriesToggle.addEventListener("click", () => {
        toggleCategoriesPanel(true);
        toggleProfilePanel(false);
    });
    DOM.closeMobileCategoriesBtn.addEventListener("click", () => toggleCategoriesPanel(false));
    DOM.mobileCategoriesOverlay.addEventListener("click", () => toggleCategoriesPanel(false));

    DOM.navCartToggle.addEventListener("click", () => {
        toggleCart(true);
        toggleProfilePanel(false);
        toggleCategoriesPanel(false);
    });
    DOM.mobileCartTrigger.addEventListener("click", () => toggleCart(true));

    DOM.navProfileToggle.addEventListener("click", () => {
        toggleProfilePanel(true);
        toggleCategoriesPanel(false);
    });
    DOM.closeProfileBtn.addEventListener("click", () => toggleProfilePanel(false));
    DOM.profileOverlay.addEventListener("click", () => toggleProfilePanel(false));

    DOM.profileWishlistBtn.addEventListener("click", () => {
        toggleProfilePanel(false);
        toggleWishlist(true);
    });

    DOM.profileOrdersBtn.addEventListener("click", () => {
        toggleProfilePanel(false);
        if (STATE.activeOrder) {
            showTrackingPage();
        } else {
            showPushNotification("No active orders 📦", "You don't have any current deliveries in progress. Shop some farm fresh groceries first!");
        }
    });

    DOM.profileAddressesBtn.addEventListener("click", () => {
        toggleProfilePanel(false);
        showPushNotification("Manage Addresses", "Addresses can be added directly during checkout or inside the settings panel.");
    });

    // 3. Category Filter Selection (Delegation)
    document.addEventListener("click", (e) => {
        const catBtn = e.target.closest("[data-category]");
        if (catBtn) {
            const cat = catBtn.getAttribute("data-category");
            STATE.activeCategory = cat;
            STATE.searchQuery = ""; // Clear search when category picked
            DOM.globalSearch.value = "";
            DOM.clearSearchBtn.classList.add("hide");
            
            buildCategories(); // Rebuild for states
            renderCatalog();
            
            // Close mobile panels
            toggleCategoriesPanel(false);
            
            // Scroll to catalog section
            const catHeader = document.getElementById("catalog");
            const yOffset = -100; 
            const y = catHeader.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    });

    // 4. Cart Add/Remove/Modify Actions (Delegation)
    document.addEventListener("click", (e) => {
        const target = e.target;
        
        // Add button
        if (target.classList.contains("btn-add-to-cart")) {
            const id = target.getAttribute("data-id");
            addToCart(id);
        }
        
        // Increment
        if (target.closest(".qty-btn.inc")) {
            const id = target.closest(".qty-btn.inc").getAttribute("data-id");
            updateCartQuantity(id, 1);
        }
        
        // Decrement
        if (target.closest(".qty-btn.dec")) {
            const id = target.closest(".qty-btn.dec").getAttribute("data-id");
            updateCartQuantity(id, -1);
        }
        
        // Wishlist heart button
        if (target.closest(".wishlist-heart-btn")) {
            e.stopPropagation();
            const id = target.closest(".wishlist-heart-btn").getAttribute("data-id");
            toggleWishlistState(id);
        }

        // Product image / detail title click (open modal)
        if (target.closest(".product-image-container") || target.classList.contains("product-name-eng")) {
            const id = target.closest("[data-id]").getAttribute("data-id");
            openProductDetails(id);
        }
    });

    // 5. Search Bar Actions
    DOM.globalSearch.addEventListener("input", (e) => {
        const val = e.target.value;
        STATE.searchQuery = val;
        
        if (val.trim().length > 0) {
            DOM.clearSearchBtn.classList.remove("hide");
            showSearchSuggestions(val);
        } else {
            DOM.clearSearchBtn.classList.add("hide");
            DOM.searchSuggestions.classList.add("hide");
            renderCatalog();
        }
    });

    DOM.clearSearchBtn.addEventListener("click", () => {
        DOM.globalSearch.value = "";
        STATE.searchQuery = "";
        DOM.clearSearchBtn.classList.add("hide");
        DOM.searchSuggestions.classList.add("hide");
        renderCatalog();
    });

    DOM.clearSearchPill.addEventListener("click", () => {
        DOM.globalSearch.value = "";
        STATE.searchQuery = "";
        DOM.clearSearchBtn.classList.add("hide");
        renderCatalog();
    });

    // Close suggestions if click outside
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".header-search")) {
            DOM.searchSuggestions.classList.add("hide");
        }
    });

    // Suggestions Click delegation
    DOM.searchSuggestions.addEventListener("click", (e) => {
        const sugItem = e.target.closest(".suggestion-item");
        if (sugItem) {
            const name = sugItem.getAttribute("data-name");
            DOM.globalSearch.value = name;
            STATE.searchQuery = name;
            DOM.searchSuggestions.classList.add("hide");
            DOM.clearSearchBtn.classList.remove("hide");
            renderCatalog();
            
            // Scroll to grid
            document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
        }
    });

    // Sort Dropdown Change
    DOM.sortSelect.addEventListener("change", (e) => {
        STATE.sortMode = e.target.value;
        renderCatalog();
    });

    // 6. Coupon Application
    DOM.applyCouponBtn.addEventListener("click", () => {
        const code = DOM.couponCodeInput.value.trim().toUpperCase();
        applyCoupon(code);
    });

    // Checkout Panel Open
    DOM.proceedCheckoutBtn.addEventListener("click", () => {
        toggleCart(false);
        showCheckoutView();
    });

    DOM.checkoutBackBtn.addEventListener("click", () => {
        hideCheckoutView();
        toggleCart(true);
    });

    // 7. Checkout Form Address Logic
    DOM.saveAddressBtn.addEventListener("click", () => {
        const name = document.getElementById("addr-name").value.trim();
        const phone = document.getElementById("addr-phone").value.trim();
        const flat = document.getElementById("addr-flat").value.trim();
        const street = document.getElementById("addr-street").value.trim();
        const pincode = document.getElementById("addr-pincode").value.trim();
        
        // Simple manual validation check
        if (!name || !phone || !flat || !street || !pincode) {
            showPushNotification("Validation Error ⚠️", "Please fill all required address fields.");
            return;
        }

        const phoneReg = /^[6-9][0-9]{9}$/;
        if (!phoneReg.test(phone)) {
            showPushNotification("Invalid Phone 📞", "Please enter a valid 10-digit Indian phone number.");
            return;
        }

        const pinReg = /^[1-9][0-9]{5}$/;
        if (!pinReg.test(pincode)) {
            showPushNotification("Invalid Pincode 📍", "Please enter a valid 6-digit Indian PIN code.");
            return;
        }

        // Save address
        STATE.address = { name, phone, flat, street, pincode };
        Storage.save("gfm_address", STATE.address);
        DOM.currentLocation.textContent = `${flat}, ${street}`;

        // Hide form, show summary card
        DOM.summaryName.textContent = name;
        DOM.summaryPhone.textContent = phone;
        DOM.summaryText.textContent = `${flat}, ${street}, PIN: ${pincode}`;
        DOM.addressForm.classList.add("hide");
        DOM.savedAddressSummary.classList.remove("hide");

        // Unlock Step 2: Payment
        DOM.paymentCardContainer.classList.remove("disabled");
        DOM.paymentOptions.classList.remove("hide");
        
        // Unlock checkout order CTA button
        DOM.placeOrderBtn.classList.remove("disabled");
        DOM.placeOrderBtn.disabled = false;
        
        showPushNotification("Address Saved! 📍", "Select your payment method to complete the order.");
    });

    DOM.editAddressBtn.addEventListener("click", () => {
        DOM.addressForm.classList.remove("hide");
        DOM.savedAddressSummary.classList.add("hide");
        
        DOM.paymentCardContainer.classList.add("disabled");
        DOM.paymentOptions.classList.add("hide");
        DOM.placeOrderBtn.classList.add("disabled");
        DOM.placeOrderBtn.disabled = true;
    });

    // Payment choice change accordion details panels
    document.getElementsByName("payment-method").forEach(radio => {
        radio.addEventListener("change", (e) => {
            const val = e.target.value;
            // Accordion hide details
            document.getElementById("upi-details").classList.add("hide");
            document.getElementById("card-details").classList.add("hide");
            document.getElementById("cod-details").classList.add("hide");

            if (val === "UPI") {
                document.getElementById("upi-details").classList.remove("hide");
            } else if (val === "Card") {
                document.getElementById("card-details").classList.remove("hide");
            } else if (val === "COD") {
                document.getElementById("cod-details").classList.remove("hide");
            }
        });
    });

    // Place Order CTA Click
    DOM.placeOrderBtn.addEventListener("click", () => {
        placeOrder();
    });

    // Tracking screen back home
    DOM.trackingBackHome.addEventListener("click", () => {
        DOM.trackingView.classList.add("hide");
        resetFilters();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Details modal close triggers
    DOM.closeModalBtn.addEventListener("click", () => {
        DOM.productDetailModal.classList.remove("active");
    });
    DOM.productDetailModal.addEventListener("click", (e) => {
        if (e.target === DOM.productDetailModal) {
            DOM.productDetailModal.classList.remove("active");
        }
    });

    // Carousel buttons
    DOM.bestsellerNext.addEventListener("click", () => {
        DOM.carouselViewport.scrollBy({ left: 236, behavior: "smooth" });
    });
    DOM.bestsellerPrev.addEventListener("click", () => {
        DOM.carouselViewport.scrollBy({ left: -236, behavior: "smooth" });
    });
    DOM.carouselViewport = document.querySelector(".carousel-viewport");
}

// ==========================================================================
// STATE ACTIONS & LOGIC
// ==========================================================================

// Search autocomplete generator
function showSearchSuggestions(q) {
    const val = q.toLowerCase();
    const matches = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(val) || 
        p.teluguName.toLowerCase().includes(val)
    ).slice(0, 5);

    if (matches.length === 0) {
        DOM.searchSuggestions.classList.add("hide");
        return;
    }

    DOM.searchSuggestions.innerHTML = matches.map(match => `
        <div class="suggestion-item" data-name="${match.name}">
            <img src="${match.image}" alt="${match.name}" class="suggestion-img">
            <div class="suggestion-info">
                <span class="suggestion-name">${match.name}</span>
                <span class="suggestion-telugu">${match.teluguName}</span>
            </div>
        </div>
    `).join("");

    DOM.searchSuggestions.classList.remove("hide");
}

// Add Item to Cart
function addToCart(id) {
    const itemIndex = STATE.cart.findIndex(item => item.productId === id);
    
    if (itemIndex > -1) {
        STATE.cart[itemIndex].quantity += 1;
    } else {
        STATE.cart.push({ productId: id, quantity: 1 });
    }

    Storage.save("gfm_cart", STATE.cart);
    updateCartUI();
    
    // Toggle active state in buttons
    const addBtn = document.querySelector(`#card-${id} .btn-add-to-cart`);
    const qtyCtrl = document.getElementById(`qty-ctrl-${id}`);
    const qtyVal = document.getElementById(`qty-val-${id}`);
    
    if (addBtn && qtyCtrl && qtyVal) {
        addBtn.classList.add("hide");
        qtyCtrl.classList.remove("hide");
        qtyVal.textContent = 1;
    }

    // Double check details modal add buttons if they match
    const modalAddBtn = document.querySelector(`.modal-card .btn-add-to-cart`);
    const modalQtyCtrl = document.querySelector(`.modal-card .qty-editor`);
    const modalQtyVal = document.querySelector(`.modal-card .qty-value`);
    if (modalAddBtn && modalAddBtn.getAttribute("data-id") === id) {
        modalAddBtn.classList.add("hide");
        modalQtyCtrl.classList.remove("hide");
        modalQtyVal.textContent = 1;
    }

    const p = PRODUCTS.find(prod => prod.id === id);
    showPushNotification("Added to Cart 🛒", `${p.name} (${p.weight}) added successfully.`);
}

// Increment / Decrement quantity
function updateCartQuantity(id, delta) {
    const itemIndex = STATE.cart.findIndex(item => item.productId === id);
    if (itemIndex === -1) return;

    STATE.cart[itemIndex].quantity += delta;
    const newQty = STATE.cart[itemIndex].quantity;

    if (newQty <= 0) {
        STATE.cart.splice(itemIndex, 1);
        
        // Return button state
        const addBtn = document.querySelector(`#card-${id} .btn-add-to-cart`);
        const qtyCtrl = document.getElementById(`qty-ctrl-${id}`);
        if (addBtn && qtyCtrl) {
            addBtn.classList.remove("hide");
            qtyCtrl.classList.add("hide");
        }
        
        const modalAddBtn = document.querySelector(`.modal-card .btn-add-to-cart`);
        const modalQtyCtrl = document.querySelector(`.modal-card .qty-editor`);
        if (modalAddBtn && modalAddBtn.getAttribute("data-id") === id) {
            modalAddBtn.classList.remove("hide");
            modalQtyCtrl.classList.add("hide");
        }
    } else {
        const qtyVal = document.getElementById(`qty-val-${id}`);
        if (qtyVal) qtyVal.textContent = newQty;
        
        const modalQtyVal = document.querySelector(`.modal-card .qty-value`);
        if (modalQtyVal && modalQtyVal.closest("[data-id]").getAttribute("data-id") === id) {
            modalQtyVal.textContent = newQty;
        }
    }

    Storage.save("gfm_cart", STATE.cart);
    updateCartUI();
}

// Apply Coupon Discount code
function applyCoupon(code) {
    const subtotal = calculateCartSubtotal();
    
    if (subtotal === 0) {
        showCouponMessage("Add items to cart first", "error");
        return;
    }

    if (code === "VILLAGE10") {
        STATE.coupon = "VILLAGE10";
        STATE.discountAmount = Math.round(subtotal * 0.10);
        showCouponMessage("Promo Code applied! 10% Discount applied.", "success");
    } else if (code === "WELCOME50") {
        if (subtotal >= 350) {
            STATE.coupon = "WELCOME50";
            STATE.discountAmount = 50;
            showCouponMessage("Welcome Discount Applied! Flat ₹50 off.", "success");
        } else {
            showCouponMessage("Code WELCOME50 needs minimum subtotal of ₹350.", "error");
            STATE.coupon = null;
            STATE.discountAmount = 0;
        }
    } else if (code === "FREESHIP") {
        if (subtotal >= 300) {
            STATE.coupon = "FREESHIP";
            STATE.discountAmount = 0; // Handled dynamically in shipping charge calculations
            showCouponMessage("Free shipping unlocked on your order!", "success");
        } else {
            showCouponMessage("Code FREESHIP needs minimum subtotal of ₹300.", "error");
            STATE.coupon = null;
            STATE.discountAmount = 0;
        }
    } else {
        showCouponMessage("Invalid Coupon Code. Try VILLAGE10", "error");
        STATE.coupon = null;
        STATE.discountAmount = 0;
    }

    updateCartUI();
}

function showCouponMessage(msg, type) {
    DOM.couponMessage.textContent = msg;
    DOM.couponMessage.className = `coupon-message ${type}`;
}

// Calculate total shopping cart prices
function calculateCartSubtotal() {
    return STATE.cart.reduce((sum, item) => {
        const p = PRODUCTS.find(prod => prod.id === item.productId);
        return sum + (p ? p.price * item.quantity : 0);
    }, 0);
}

function calculateCartSavings() {
    return STATE.cart.reduce((sum, item) => {
        const p = PRODUCTS.find(prod => prod.id === item.productId);
        return sum + (p ? (p.mrp - p.price) * item.quantity : 0);
    }, 0);
}

// Core Cart Redraw Engine
function updateCartUI() {
    const count = STATE.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = calculateCartSubtotal();
    const savings = calculateCartSavings();

    // Badges Update
    DOM.cartBadge.textContent = count;
    DOM.mobileNavCartBadge.textContent = count;
    DOM.cartBadge.className = count > 0 ? "badge active" : "badge";
    DOM.mobileNavCartBadge.className = count > 0 ? "badge active" : "badge";
    
    // Bottom Nav Cart Counter Value
    DOM.cartTotalValue.textContent = `₹${subtotal.toFixed(2)}`;

    // Drawers panels items
    DOM.cartCount.textContent = count;

    // Mobile floating action pill update
    if (count > 0 && DOM.checkoutView.classList.contains("hide") && DOM.trackingView.classList.contains("hide")) {
        DOM.mobileFloatingCart.classList.remove("hide");
        DOM.mobileCartItemsLbl.textContent = `${count} Item${count > 1 ? 's' : ''}`;
        DOM.mobileCartPriceLbl.textContent = `₹${subtotal.toFixed(2)}`;
    } else {
        DOM.mobileFloatingCart.classList.add("hide");
    }

    if (count === 0) {
        DOM.emptyCartState.classList.remove("hide");
        DOM.cartItems.classList.add("hide");
        DOM.cartSummaryFooter.classList.add("hide");
        return;
    }

    DOM.emptyCartState.classList.add("hide");
    DOM.cartItems.classList.remove("hide");
    DOM.cartSummaryFooter.classList.remove("hide");

    // Free delivery progress tracking
    const freeDeliveryThreshold = 499;
    const progressPercent = Math.min((subtotal / freeDeliveryThreshold) * 100, 100);
    DOM.deliveryProgressFill.style.width = `${progressPercent}%`;
    
    if (subtotal >= freeDeliveryThreshold) {
        DOM.deliveryProgressText.innerHTML = `🌟 Unlocked <strong>Free Delivery!</strong>`;
        DOM.deliveryProgressPercent.textContent = `₹${subtotal}/₹499`;
    } else {
        const remaining = freeDeliveryThreshold - subtotal;
        DOM.deliveryProgressText.innerHTML = `Add <strong>₹${remaining}</strong> more for free delivery`;
        DOM.deliveryProgressPercent.textContent = `₹${subtotal}/₹499`;
    }

    // Populate drawer items
    DOM.cartItems.innerHTML = STATE.cart.map(item => {
        const prod = PRODUCTS.find(p => p.id === item.productId);
        if (!prod) return "";
        return `
            <div class="cart-item">
                <img src="${prod.image}" alt="${prod.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${prod.name}</h4>
                    <div class="cart-item-telugu">${prod.teluguName}</div>
                    <span class="cart-item-weight">${prod.weight}</span>
                    <div class="cart-item-pricing">
                        <span class="cart-item-price">₹${prod.price}</span>
                        <span class="cart-item-mrp">₹${prod.mrp}</span>
                    </div>
                </div>
                <!-- Increment Decrement counters -->
                <div class="qty-control-wrapper" style="width: 70px; height: 30px;">
                    <div class="qty-editor">
                        <button class="qty-btn dec" data-id="${prod.id}"><i data-lucide="minus"></i></button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn inc" data-id="${prod.id}"><i data-lucide="plus"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Calculate Delivery charges
    let deliveryCharge = 40;
    if (subtotal >= freeDeliveryThreshold || STATE.coupon === "FREESHIP") {
        deliveryCharge = 0;
    }

    // Final total sums
    const totalSavings = savings + STATE.discountAmount;
    const grandTotal = subtotal - STATE.discountAmount + deliveryCharge;

    DOM.billSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
    DOM.billDelivery.textContent = deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge.toFixed(2)}`;
    DOM.billGrandTotal.textContent = `₹${grandTotal.toFixed(2)}`;

    // Show discount row if applied
    if (STATE.discountAmount > 0) {
        DOM.billCouponDiscountRow.classList.remove("hide");
        DOM.appliedCouponName.textContent = STATE.coupon;
        DOM.billDiscount.textContent = `-₹${STATE.discountAmount.toFixed(2)}`;
    } else {
        DOM.billCouponDiscountRow.classList.add("hide");
    }

    // Savings banner
    DOM.billSavingsBanner.innerHTML = `🎉 You saved ₹${totalSavings.toFixed(2)} on this order!`;
    
    // Setup checkout summary card elements
    updateCheckoutSummaryUI(subtotal, STATE.discountAmount, deliveryCharge, grandTotal, totalSavings);
    
    lucide.createIcons();
}

// Sync checkout numbers
function updateCheckoutSummaryUI(subtotal, discount, delivery, grandTotal, savings) {
    DOM.checkoutSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
    DOM.checkoutDelivery.textContent = delivery === 0 ? "FREE" : `₹${delivery.toFixed(2)}`;
    DOM.checkoutPayableAmount.textContent = `₹${grandTotal.toFixed(2)}`;
    DOM.placeOrderBtn.querySelector("span").textContent = `Place Order (Pay ₹${grandTotal.toFixed(2)})`;
    DOM.checkoutSavingsBanner.textContent = `Total savings on this order: ₹${savings.toFixed(2)}`;

    if (discount > 0) {
        DOM.checkoutCouponDiscountRow.classList.remove("hide");
        DOM.checkoutDiscount.textContent = `-₹${discount.toFixed(2)}`;
    } else {
        DOM.checkoutCouponDiscountRow.classList.add("hide");
    }

    // Sync item previews
    DOM.checkoutSummaryItems.innerHTML = STATE.cart.map(item => {
        const prod = PRODUCTS.find(p => p.id === item.productId);
        if (!prod) return "";
        return `
            <div class="summary-item-row">
                <span class="sum-item-name">${prod.name} x ${item.quantity}</span>
                <strong class="sum-item-price">₹${(prod.price * item.quantity).toFixed(2)}</strong>
            </div>
        `;
    }).join("");
}

// Wishlist actions
function toggleWishlistState(id) {
    const idx = STATE.wishlist.indexOf(id);
    if (idx > -1) {
        STATE.wishlist.splice(idx, 1);
        showPushNotification("Removed from Wishlist ❤️", `Item removed from saved list.`);
    } else {
        STATE.wishlist.push(id);
        showPushNotification("Added to Wishlist ❤️", `Saved to your wishlist drawer.`);
    }

    Storage.save("gfm_wishlist", STATE.wishlist);
    updateWishlistUI();
    
    // Toggle active state class in card heart buttons
    document.querySelectorAll(`.wishlist-heart-btn[data-id="${id}"]`).forEach(btn => {
        btn.classList.toggle("active");
    });
}

function updateWishlistUI() {
    const count = STATE.wishlist.length;
    DOM.wishlistBadge.textContent = count;
    DOM.wishlistBadge.className = count > 0 ? "badge active" : "badge";
    DOM.wishlistCount.textContent = count;

    if (count === 0) {
        DOM.emptyWishlistState.classList.remove("hide");
        DOM.wishlistItems.classList.add("hide");
        return;
    }

    DOM.emptyWishlistState.classList.add("hide");
    DOM.wishlistItems.classList.remove("hide");

    DOM.wishlistItems.innerHTML = STATE.wishlist.map(id => {
        const prod = PRODUCTS.find(p => p.id === id);
        if (!prod) return "";
        const cartItem = STATE.cart.find(item => item.productId === id);
        const inCart = !!cartItem;
        return `
            <div class="cart-item" data-id="${prod.id}">
                <img src="${prod.image}" alt="${prod.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${prod.name}</h4>
                    <div class="cart-item-telugu">${prod.teluguName}</div>
                    <span class="cart-item-weight">${prod.weight}</span>
                    <div class="cart-item-pricing" style="margin-bottom: 6px;">
                        <span class="cart-item-price">₹${prod.price}</span>
                        <span class="cart-item-mrp">₹${prod.mrp}</span>
                    </div>
                    <button class="btn-add-to-cart ${inCart ? 'hide' : ''}" data-id="${prod.id}" style="width: 100px; height: 28px; font-size: 0.75rem;">Add to Cart</button>
                    <span class="discount-text ${inCart ? '' : 'hide'}" style="font-size: 0.75rem; font-weight: 700;">✓ In Cart</span>
                </div>
                <button class="icon-btn text-red" onclick="toggleWishlistState('${prod.id}')" style="width: 32px; height: 32px; border-radius: 50%; padding: 0;">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
    }).join("");
    lucide.createIcons();
}

// Open Detail view modal
function openProductDetails(id) {
    const prod = PRODUCTS.find(p => p.id === id);
    if (!prod) return;

    const cartItem = STATE.cart.find(item => item.productId === prod.id);
    const inCart = !!cartItem;
    const qty = inCart ? cartItem.quantity : 0;
    const savings = prod.mrp - prod.price;
    const discountPercent = Math.round((savings / prod.mrp) * 100);

    // Get related products (same category, excluding self)
    const related = PRODUCTS.filter(p => p.category === prod.category && p.id !== prod.id).slice(0, 3);

    DOM.productModalBody.innerHTML = `
        <div class="product-detail-layout" data-id="${prod.id}">
            <div class="product-detail-gallery">
                <img src="${prod.image}" alt="${prod.name}" class="detail-img">
            </div>
            <div class="product-detail-info">
                <span class="detail-badge">${prod.category}</span>
                <h2 class="detail-title-eng">${prod.name}</h2>
                <div class="detail-title-tel">${prod.teluguName}</div>
                <div class="detail-weight">Pack Size: ${prod.weight}</div>
                <p class="detail-desc">${prod.description}</p>
                
                <div class="detail-pricing-row">
                    <span class="detail-mrp">MRP: ₹${prod.mrp}</span>
                    <span class="detail-selling">₹${prod.price}</span>
                    ${savings > 0 ? `<span class="detail-savings">Save ₹${savings} (${discountPercent}% OFF)</span>` : ""}
                </div>

                <div class="qty-control-wrapper" style="width: 140px; height: 42px; margin-bottom: 20px;">
                    <button class="btn-add-to-cart ${inCart ? 'hide' : ''}" data-id="${prod.id}" style="font-size: 1rem; border-radius: var(--radius-md);">Add to Cart</button>
                    <div class="qty-editor ${inCart ? '' : 'hide'}" style="border-radius: var(--radius-md);">
                        <button class="qty-btn dec" data-id="${prod.id}" style="font-size: 1.4rem;"><i data-lucide="minus"></i></button>
                        <span class="qty-value" style="font-size: 1.1rem;">${qty}</span>
                        <button class="qty-btn inc" data-id="${prod.id}" style="font-size: 1.4rem;"><i data-lucide="plus"></i></button>
                    </div>
                </div>

                ${related.length > 0 ? `
                    <h5 class="related-title">Related Products</h5>
                    <div class="related-grid">
                        ${related.map(rel => `
                            <div class="related-item-card" onclick="openProductDetails('${rel.id}')">
                                <img src="${rel.image}" alt="${rel.name}" class="related-item-img">
                                <div class="related-item-name">${rel.name}</div>
                            </div>
                        `).join("")}
                    </div>
                ` : ""}
            </div>
        </div>
    `;

    DOM.productDetailModal.classList.add("active");
    lucide.createIcons();
}

// Reset Filters to All
function resetFilters() {
    STATE.activeCategory = "All";
    STATE.searchQuery = "";
    DOM.globalSearch.value = "";
    DOM.clearSearchBtn.classList.add("hide");
    buildCategories();
    renderCatalog();
}

// Apply App Color Theme
function applyTheme(theme) {
    STATE.theme = theme;
    DOM.body.setAttribute("data-theme", theme);
    Storage.save("gfm_theme", theme);

    // Swap icons visibility
    const moon = DOM.themeToggle.querySelector(".theme-icon-dark");
    const sun = DOM.themeToggle.querySelector(".theme-icon-light");
    
    if (theme === "dark") {
        moon.classList.add("hide");
        sun.classList.remove("hide");
    } else {
        moon.classList.remove("hide");
        sun.classList.add("hide");
    }
}

// Sidebars layout togglers
function toggleCart(show) {
    DOM.cartSidebar.classList.toggle("active", show);
    if (!show && DOM.mobileFloatingCart.classList.contains("hide") && STATE.cart.length > 0 && DOM.checkoutView.classList.contains("hide")) {
        DOM.mobileFloatingCart.classList.remove("hide");
    } else if (show) {
        DOM.mobileFloatingCart.classList.add("hide");
    }
}

function toggleWishlist(show) {
    DOM.wishlistSidebar.classList.toggle("active", show);
}

function toggleCategoriesPanel(show) {
    DOM.mobileCategoriesPanel.classList.toggle("active", show);
}

function toggleProfilePanel(show) {
    DOM.profilePanel.classList.toggle("active", show);
}

// Show/Hide checkout fullscreen viewport panels
function showCheckoutView() {
    DOM.checkoutView.classList.remove("hide");
    DOM.mobileFloatingCart.classList.add("hide");
    
    // Auto-populate address form if saved previously
    if (STATE.address) {
        document.getElementById("addr-name").value = STATE.address.name;
        document.getElementById("addr-phone").value = STATE.address.phone;
        document.getElementById("addr-flat").value = STATE.address.flat;
        document.getElementById("addr-street").value = STATE.address.street;
        document.getElementById("addr-pincode").value = STATE.address.pincode;
        
        // Directly display saved address summary to avoid filling details again
        DOM.summaryName.textContent = STATE.address.name;
        DOM.summaryPhone.textContent = STATE.address.phone;
        DOM.summaryText.textContent = `${STATE.address.flat}, ${STATE.address.street}, PIN: ${STATE.address.pincode}`;
        DOM.addressForm.classList.add("hide");
        DOM.savedAddressSummary.classList.remove("hide");

        DOM.paymentCardContainer.classList.remove("disabled");
        DOM.paymentOptions.classList.remove("hide");
        DOM.placeOrderBtn.classList.remove("disabled");
        DOM.placeOrderBtn.disabled = false;
    } else {
        DOM.addressForm.classList.remove("hide");
        DOM.savedAddressSummary.classList.add("hide");
        
        DOM.paymentCardContainer.classList.add("disabled");
        DOM.paymentOptions.classList.add("hide");
        DOM.placeOrderBtn.classList.add("disabled");
        DOM.placeOrderBtn.disabled = true;
    }
    window.scrollTo({ top: 0 });
}

function hideCheckoutView() {
    DOM.checkoutView.classList.add("hide");
    if (STATE.cart.length > 0) {
        DOM.mobileFloatingCart.classList.remove("hide");
    }
}

// ==========================================================================
// TRANSACTIONS & LIVE TRACKING ORDER ENGINES
// ==========================================================================

function placeOrder() {
    if (STATE.cart.length === 0) return;
    
    const methodChecked = document.querySelector('input[name="payment-method"]:checked');
    const paymentMethod = methodChecked ? methodChecked.value : "UPI";

    const orderId = `GFM-${Math.floor(10000 + Math.random() * 90000)}-${Math.floor(100 + Math.random() * 900)}`;
    const subtotal = calculateCartSubtotal();
    let deliveryCharge = subtotal >= 499 || STATE.coupon === "FREESHIP" ? 0 : 40;
    const finalAmount = subtotal - STATE.discountAmount + deliveryCharge;

    // Cache current order status inside STATE
    STATE.activeOrder = {
        orderId: orderId,
        paymentMethod: paymentMethod,
        totalAmount: finalAmount,
        address: `${STATE.address.flat}, ${STATE.address.street}`,
        items: [...STATE.cart],
        eta: 12
    };

    // Render Order Tracking page static labels
    DOM.trackingOrderId.textContent = orderId;
    DOM.trackingEta.textContent = "12 Minutes";
    DOM.trackingDeliveryAddress.textContent = `${STATE.address.flat}, ${STATE.address.street}`;
    DOM.trackingPaymentMethod.textContent = paymentMethod;
    DOM.trackingTotalAmount.textContent = `₹${finalAmount.toFixed(2)}`;

    // Build tracking summary list
    DOM.trackingItemsList.innerHTML = STATE.cart.map(item => {
        const prod = PRODUCTS.find(p => p.id === item.productId);
        if (!prod) return "";
        return `
            <div class="track-item-row">
                <span class="item-name">${prod.name} <span class="qty-lbl">x${item.quantity}</span></span>
                <strong class="item-price">₹${(prod.price * item.quantity).toFixed(2)}</strong>
            </div>
        `;
    }).join("");

    // Clear coupon and cart states
    STATE.cart = [];
    STATE.coupon = null;
    STATE.discountAmount = 0;
    Storage.save("gfm_cart", STATE.cart);

    // Reset local variables
    updateCartUI();
    renderCatalog();
    
    // Close checkout, show tracking screen
    DOM.checkoutView.classList.add("hide");
    showTrackingPage();

    // Trigger order tracking lifecycle timers
    startLiveOrderTracking();
}

function showTrackingPage() {
    DOM.trackingView.classList.remove("hide");
    window.scrollTo({ top: 0 });
    
    // Set initial node states
    resetStepperNodes();
}

function resetStepperNodes() {
    const placed = document.getElementById("step-placed");
    const packed = document.getElementById("step-packed");
    const delivery = document.getElementById("step-delivery");
    const delivered = document.getElementById("step-delivered");
    
    placed.className = "step-node completed";
    packed.className = "step-node active";
    delivery.className = "step-node";
    delivered.className = "step-node";
    
    document.getElementById("time-placed").textContent = getCurrentTimeString(0);
    document.getElementById("time-packed").textContent = "In progress...";
    document.getElementById("time-delivery").textContent = "Pending";
    document.getElementById("time-delivered-final").textContent = "Pending";
}

// Live Simulated Stepper flow
function startLiveOrderTracking() {
    if (STATE.trackingInterval) {
        clearTimeout(STATE.trackingInterval);
    }

    const placed = document.getElementById("step-placed");
    const packed = document.getElementById("step-packed");
    const delivery = document.getElementById("step-delivery");
    const delivered = document.getElementById("step-delivered");
    
    // STEP 2 DONE: Packed (Happens in 6 seconds)
    STATE.trackingInterval = setTimeout(() => {
        packed.className = "step-node completed";
        delivery.className = "step-node active";
        
        document.getElementById("time-packed").textContent = getCurrentTimeString(1);
        document.getElementById("time-delivery").textContent = "In progress...";
        DOM.trackingEta.textContent = "8 Minutes";
        
        showPushNotification("Order Packed! 📦", "Your fresh items are packed hygienically. Delivery rider is picking it up now.");
        
        // STEP 3 DONE: Out for Delivery (Happens in 12 seconds)
        STATE.trackingInterval = setTimeout(() => {
            delivery.className = "step-node completed";
            delivered.className = "step-node active";
            
            document.getElementById("time-delivery").textContent = getCurrentTimeString(3);
            document.getElementById("time-delivered-final").textContent = "Arriving now";
            DOM.trackingEta.textContent = "3 Minutes";
            
            showPushNotification("Rider Out for Delivery 🛵", "Rider Ramu is on his way with your order in an insulated carry bag.");
            
            // STEP 4 DONE: Delivered (Happens in 18 seconds)
            STATE.trackingInterval = setTimeout(() => {
                delivered.className = "step-node completed";
                delivered.classList.remove("active");
                
                document.getElementById("time-delivered-final").textContent = getCurrentTimeString(5);
                DOM.trackingEta.textContent = "Delivered!";
                
                showPushNotification("Order Delivered! 🏡", "Rider Ramu has reached your address. Thank you for buying from Guru Family Mart!");
            }, 6000);
            
        }, 6000);
        
    }, 6000);
}

// Fetch relative HH:MM mock times
function getCurrentTimeString(minutesOffset) {
    const d = new Date();
    d.setMinutes(d.getMinutes() + minutesOffset);
    let hrs = d.getHours();
    let mins = d.getMinutes();
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = hrs % 12;
    hrs = hrs ? hrs : 12; // hour '0' should be '12'
    mins = mins < 10 ? '0'+mins : mins;
    return `${hrs}:${mins} ${ampm}`;
}

// ==========================================================================
// TOAST NOTIFICATIONS ENGINE
// ==========================================================================
function showPushNotification(title, desc) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="bell-ring"></i>
        </div>
        <div class="toast-body">
            <span class="toast-title">${title}</span>
            <span class="toast-desc">${desc}</span>
        </div>
    `;

    DOM.pushNotificationContainer.appendChild(toast);
    lucide.createIcons();

    // Trigger auto exit after 4 seconds
    setTimeout(() => {
        toast.classList.add("removing");
        toast.addEventListener("animationend", () => {
            toast.remove();
        });
    }, 4500);
}
