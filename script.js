const products = [
    { id: 1,  name: "Wireless Bluetooth Headphones",   price: 49.99,  image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",  rating: 4.5, category: "Electronics", description: "Premium over-ear headphones with active noise cancellation and 30-hour battery life." },
    { id: 2,  name: "Smart Fitness Watch",              price: 89.99,  image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",  rating: 4.3, category: "Electronics", description: "Track your workouts, heart rate, and sleep with this water-resistant smartwatch." },
    { id: 3,  name: "Portable Phone Charger 20000mAh", price: 29.99,  image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRQ9iHFTyw8zuvO71ah_AuvnA6GAYk6c6TbCbnemWU24F5J6rN5RiFi7ydCzWOCAm_xmJfu-g48n3xEpzH4vZjl-I4l76uaw022ZY4xfuHlujXAZMAw-HXre8Do9i-km6D1ARAlkzw&usqp=CAc",  rating: 4.6, category: "Electronics", description: "High-capacity power bank with dual USB ports and fast charging support." },
    { id: 4,  name: "Mechanical Gaming Keyboard",      price: 79.99,  image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",  rating: 4.7, category: "Electronics", description: "RGB backlit mechanical keyboard with blue switches for tactile feedback." },
    { id: 5,  name: "Wireless Gaming Mouse",           price: 39.99,  image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",  rating: 4.4, category: "Electronics", description: "Ergonomic wireless mouse with 16000 DPI and customizable RGB lighting." },
    { id: 6,  name: "4K Webcam with Microphone",       price: 59.99,  image: "https://images.unsplash.com/photo-1596742578443-7682ef5251cd?w=400&h=300&fit=crop",  rating: 4.2, category: "Electronics", description: "Crystal clear 4K webcam with built-in noise-reducing microphone." },
    { id: 7,  name: "Stainless Steel Water Bottle",    price: 19.99,  image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",  rating: 4.8, category: "Home",         description: "Insulated 32oz water bottle keeps drinks cold for 24 hours or hot for 12." },
    { id: 8,  name: "Yoga Mat Non-Slip",                price: 24.99,  image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTX85xK2u2MRnJ5Qrwsj02XJt9pgRccvLaUTm2NBx61ThSdZI5SQ_DxijqiC-TQwU8WSsVNAkTGKOet7Ear0J5EcSKWTFNX9wdDtT6pSvxPFJ5mjnDxK7ZRL-3OC8TEjg&usqp=CAc",  rating: 4.5, category: "Fitness",      description: "Extra thick 6mm yoga mat with carrying strap for all skill levels." },
    { id: 9,  name: "Adjustable Dumbbell Set",         price: 129.99, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",  rating: 4.6, category: "Fitness",      description: "Space-saving adjustable dumbbells from 5 to 52.5 lbs." },
    { id: 10, name: "Running Shoes Lightweight",        price: 69.99,  image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",  rating: 4.4, category: "Fashion",      description: "Breathable mesh running shoes with cushioned sole for maximum comfort." },
    { id: 11, name: "Leather Laptop Backpack",          price: 54.99,  image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",  rating: 4.3, category: "Fashion",      description: "Stylish water-resistant backpack fits up to 15.6-inch laptops." },
    { id: 12, name: "Cotton Crew Neck T-Shirt",         price: 14.99,  image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",  rating: 4.1, category: "Fashion",      description: "Soft 100% cotton tee available in multiple colors and sizes." },
    { id: 13, name: "Denim Jacket Classic",             price: 44.99,  image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&h=300&fit=crop",  rating: 4.5, category: "Fashion",      description: "Timeless denim jacket with a comfortable regular fit." },
    { id: 14, name: "Ceramic Coffee Mug Set",           price: 22.99,  image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop",  rating: 4.7, category: "Home",         description: "Set of 4 elegant 12oz ceramic mugs, microwave and dishwasher safe." },
    { id: 15, name: "LED Desk Lamp with USB",           price: 34.99,  image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",  rating: 4.4, category: "Home",         description: "Dimmable LED lamp with wireless charging pad and USB port." },
    { id: 16, name: "Air Purifier for Home",            price: 99.99,  image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop",  rating: 4.6, category: "Home",         description: "HEPA air purifier for rooms up to 500 sq ft with quiet operation." },
    { id: 17, name: "Stainless Steel Cookware Set",     price: 149.99, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",  rating: 4.8, category: "Home",         description: "10-piece professional-grade cookware set with glass lids." },
    { id: 18, name: "Wireless Earbuds Pro",             price: 59.99,  image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop",  rating: 4.3, category: "Electronics", description: "True wireless earbuds with deep bass and 24-hour total battery life." },
    { id: 19, name: "Tablet Stand Adjustable",          price: 18.99,  image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",  rating: 4.5, category: "Electronics", description: "Aluminum foldable stand compatible with all tablets and phones." },
    { id: 20, name: "Resistance Bands Set",             price: 16.99,  image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=300&fit=crop",  rating: 4.4, category: "Fitness",      description: "Set of 5 resistance bands with handles, ankle straps, and door anchor." },
    { id: 21, name: "Foam Roller for Muscles",          price: 21.99,  image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop",  rating: 4.6, category: "Fitness",      description: "High-density foam roller for deep tissue massage and recovery." },
    { id: 22, name: "Polarized Sunglasses",             price: 32.99,  image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",  rating: 4.2, category: "Fashion",      description: "UV400 protection sunglasses with lightweight frame." },
    { id: 23, name: "Canvas Sneakers Classic",          price: 39.99,  image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=300&fit=crop",  rating: 4.3, category: "Fashion",      description: "Iconic low-top canvas sneakers in versatile white." },
    { id: 24, name: "Scented Candle Set",               price: 27.99,  image: "https://pasticheak.in/cdn/shop/files/scentedcandlegiftset_b7eabcf2-4bbf-47f4-a4a7-75d2b91afe0a_2048x.jpg?v=1712148315",  rating: 4.7, category: "Home",         description: "Set of 3 soy candles with relaxing lavender, vanilla, and sandalwood scents." },
    { id: 25, name: "Robot Vacuum Cleaner",             price: 199.99, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",  rating: 4.5, category: "Home",         description: "Smart robot vacuum with app control and automatic charging dock." },
    { id: 26, name: "Bluetooth Speaker Portable",       price: 42.99,  image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",  rating: 4.4, category: "Electronics", description: "Waterproof portable speaker with 360-degree sound and 12-hour playtime." },
    { id: 27, name: "Digital Kitchen Scale",            price: 15.99,  image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSmh0d5FBIP8yd-TtLjhfzeFQmbjLEdmVBrUfZ2KAnpJqL_UwT7_vDtLqXqGAzGzuDo6EicpI4USyGnjLSIWX635R43u1wdovr1xR9D0UiobChEBu6bHOKGOVqTpfSobwKarNTafWXSoEE&usqp=CAc",  rating: 4.6, category: "Home",         description: "Precise digital scale with LCD display and tare function." }
];

/* ============================================================
   CART  –  localStorage with safe in-memory fallback
   ============================================================ */
let cart = [];
function loadCart() {
    try {
        const raw = localStorage.getItem('amazonCart');
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                cart = parsed.map(item => ({
                    id:          Number(item.id),
                    name:        String(item.name || ''),
                    price:       parseFloat(item.price) || 0,
                    quantity:    parseInt(item.quantity) || 1,
                    image:       String(item.image || ''),
                    rating:      Number(item.rating) || 0,
                    category:    String(item.category || ''),
                    description: String(item.description || '')
                }));
            }
        }
    } catch (e) { cart = []; }
}
function saveCart() {
    try { localStorage.setItem('amazonCart', JSON.stringify(cart)); } catch (e) {}
    updateCartCount();
}
loadCart();

/* ============================================================
   HELPERS
   ============================================================ */
function updateCartCount() {
    const total = cart.reduce((s, i) => s + i.quantity, 0);
    document.querySelectorAll('#cartCount').forEach(el => el.textContent = total);
}
function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}
function formatPrice(n) {
    return '$' + parseFloat(n).toFixed(2);
}
function generateStars(rating) {
    const full  = Math.floor(rating);
    const half  = (rating % 1) >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    let h = '';
    for (let i = 0; i < full;  i++) h += '<i class="fas fa-star"></i>';
    if (half)                        h += '<i class="fas fa-star-half-alt"></i>';
    for (let i = 0; i < empty; i++) h += '<i class="far fa-star"></i>';
    return h;
}
function getPage() {
    const parts = window.location.pathname.split('/');
    return parts[parts.length - 1] || 'index.html';
}

/* ============================================================
   PRODUCTS  (index.html)
   ============================================================ */
function renderProducts(list = products) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    if (list.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#565959;">No products found.</p>';
        return;
    }
    grid.innerHTML = list.map(p => `
        <div class="product-card">
            <div class="product-image">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/400x300?text=No+Image'">
            </div>
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-price">${formatPrice(p.price)}</div>
                <div class="product-rating">${generateStars(p.rating)} <span>(${p.rating})</span></div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${p.id})">Add to Cart</button>
                    <button class="btn-view"     onclick="viewProduct(${p.id})"><i class="fas fa-eye"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}
function searchProducts() {
    const q = (document.getElementById('searchInput') || {value:''}).value.toLowerCase();
    renderProducts(products.filter(p =>
        p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ));
}

/* ============================================================
   CART OPERATIONS
   ============================================================ */
function addToCart(productId) {
    const product  = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id:          product.id,
            name:        product.name,
            price:       parseFloat(product.price),
            quantity:    1,
            image:       product.image,
            rating:      product.rating,
            category:    product.category,
            description: product.description
        });
    }
    saveCart();
    showToast(`${product.name} added to cart!`);
}
function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    renderCart();
    showToast('Item removed from cart');
}
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) { removeFromCart(productId); return; }
    saveCart();
    renderCart();
}
function renderCart() {
    const container   = document.getElementById('cartItems');
    const subtotalEl  = document.getElementById('subtotal');
    const totalEl      = document.getElementById('totalPrice');
    const itemCountEl = document.getElementById('itemCount');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Browse our products and add items to your cart.</p>
                <a href="index.html" class="btn-primary" style="margin-top:16px;">Start Shopping</a>
            </div>`;
        if (subtotalEl)  subtotalEl.textContent  = '$0.00';
        if (totalEl)     totalEl.textContent     = '$0.00';
        if (itemCountEl) itemCountEl.textContent = '0';
        return;
    }
    container.innerHTML = cart.map(item => {
        const lineTotal = parseFloat(item.price) * parseInt(item.quantity);
        return `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/120x120?text=X'">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.price)} each &nbsp;|&nbsp; <strong>${formatPrice(lineTotal)}</strong></div>
                <div class="cart-item-actions">
                    <button class="qty-btn"    onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>Qty: ${item.quantity}</span>
                    <button class="qty-btn"    onclick="updateQuantity(${item.id},  1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Delete</button>
                </div>
            </div>
        </div>`;
    }).join('');
    const subtotal  = cart.reduce((s, i) => s + parseFloat(i.price) * parseInt(i.quantity), 0);
    const itemCount = cart.reduce((s, i) => s + parseInt(i.quantity), 0);
    if (subtotalEl)  subtotalEl.textContent  = formatPrice(subtotal);
    if (totalEl)     totalEl.textContent     = formatPrice(subtotal);
    if (itemCountEl) itemCountEl.textContent = itemCount;
}
function proceedToCheckout() {
    if (cart.length === 0) { showToast('Your cart is empty!'); return; }
    window.location.href = 'checkout.html';
}

/* ============================================================
   PRODUCT DETAILS
   ============================================================ */
function viewProduct(productId) {
    try { localStorage.setItem('selectedProduct', productId); } catch (e) {}
    window.location.href = `product.html?id=${productId}`;
}
function renderProductDetails() {
    const container = document.getElementById('productDetails');
    if (!container) return;
    let productId = parseInt(new URLSearchParams(window.location.search).get('id'));
    if (isNaN(productId)) {
        try { productId = parseInt(localStorage.getItem('selectedProduct')); } catch (e) {}
    }
    const product = products.find(p => p.id === productId);
    if (!product) {
        container.innerHTML = `
            <div style="text-align:center;padding:60px 20px;background:#fff;border-radius:8px;box-shadow:var(--shadow);">
                <i class="fas fa-exclamation-circle" style="font-size:3rem;color:#c7511f;margin-bottom:16px;"></i>
                <h2>Product not found</h2>
                <p style="color:var(--text-secondary);margin:12px 0 24px;">The product you're looking for doesn't exist.</p>
                <a href="index.html" class="btn-primary"><i class="fas fa-arrow-left"></i> Back to Shop</a>
            </div>`;
        return;
    }
    container.innerHTML = `
        <div class="product-details-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/400x300?text=No+Image'">
        </div>
        <div class="product-details-info">
            <h1>${product.name}</h1>
            <div class="rating">${generateStars(product.rating)} <span>(${product.rating} out of 5)</span></div>
            <div class="price">${formatPrice(product.price)}</div>
            <p class="description">${product.description}</p>
            <p><strong>Category:</strong> ${product.category}</p>
            <div style="margin-top:24px;">
                <button class="btn-primary" onclick="addToCart(${product.id})" style="margin-right:12px;">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn-view" onclick="window.location.href='index.html'">
                    <i class="fas fa-arrow-left"></i> Back to Shop
                </button>
            </div>
        </div>`;
}

/* ============================================================
   CHECKOUT
   ============================================================ */
function renderCheckout() {
    const itemsEl    = document.getElementById('checkoutItems');
    const subtotalEl = document.getElementById('checkoutSubtotal');
    const totalEl    = document.getElementById('checkoutTotal');
    const countEl    = document.getElementById('checkoutItemCount');
    if (!itemsEl) return;
    if (cart.length === 0) {
        itemsEl.innerHTML = `<p style="color:var(--text-secondary);text-align:center;padding:20px 0;">
            Your cart is empty. <a href="index.html" style="color:var(--primary);">Shop now</a>
        </p>`;
        if (subtotalEl) subtotalEl.textContent = '$0.00';
        if (totalEl)    totalEl.textContent    = '$0.00';
        if (countEl)    countEl.textContent    = '0';
        return;
    }
    itemsEl.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/50?text=X'">
            <div class="checkout-item-info">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-qty">Qty: ${item.quantity}</div>
            </div>
            <div class="checkout-item-price">${formatPrice(parseFloat(item.price) * parseInt(item.quantity))}</div>
        </div>
    `).join('');
    const subtotal = cart.reduce((s, i) => s + parseFloat(i.price) * parseInt(i.quantity), 0);
    const count    = cart.reduce((s, i) => s + parseInt(i.quantity), 0);
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (totalEl)    totalEl.textContent    = formatPrice(subtotal);
    if (countEl)    countEl.textContent    = count;
}

/* ============================================================
   TEAM
   ============================================================ */
const teamMembers = [
    { name: "Khaled Mohamed", role: "Front-end Developer|Lead", bio: "Responsible for building responsive user interfaces.", image: "images/khaledM.jpeg" },
    { name: "Amr Khaled", role: "System Admin|Co-lead", bio: "Ensuring high performance and smooth user experience.", image: "images/Amr.jpeg" },
    { name: "Hazem Allam", role: "UI/UX", bio: "Creating intuitive and beautiful user experiences.", image: "images/HazemA.jpeg" },
    { name: "Hamza Osama", role: "JS Developer", bio: "Developed dynamic features and handled interactions.", image: "images/HamzaO.jpeg" },
    { name: "saad Elnager", role: "Responsive Design Specialist", bio: "Developed dynamic features and handled interactions.", image: "images/saad.jpeg" }
];
function renderTeam() {
    const grid = document.getElementById('teamGrid');
    if (!grid) return;
    grid.innerHTML = teamMembers.map(member => `
        <div class="team-card">
            <div class="team-avatar">
                <img src="${member.image}" alt="${member.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';" style="width:100px;height:100px;border-radius:50%;object-fit:cover;border:3px solid var(--primary);">
                <i class="fas fa-user-circle" style="display:none;font-size:5rem;color:var(--border);"></i>
            </div>
            <h3>${member.name}</h3>
            <p class="team-role">${member.role}</p>
            <p class="team-bio">${member.bio}</p>
        </div>
    `).join('');
}

/* ============================================================
   AUTH  (login.html) - Real Logic Added
   ============================================================ */
function toggleAuthMode() {
    document.getElementById('signInForm')?.classList.toggle('hidden');
    document.getElementById('signUpForm')?.classList.toggle('hidden');
}

// Logic to authenticate user
function handleSignIn(e) {
    e.preventDefault();
    const email = document.getElementById('signinEmail').value;
    const pass  = document.getElementById('signinPassword').value;

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('amazonUsers') || '[]');
    
    // Find matching user
    const user = users.find(u => u.email === email && u.password === pass);

    if (user) {
        showToast(`Welcome back, ${user.name}!`);
        localStorage.setItem('currentUser', JSON.stringify(user));
        setTimeout(() => window.location.href = 'index.html', 1500);
    } else {
        showToast('Invalid email or password. Please try again.');
    }
    return false;
}

// Logic to register user
function handleSignUp(e) {
    e.preventDefault();
    const name    = document.getElementById('signupName').value;
    const email   = document.getElementById('signupEmail').value;
    const pass    = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;

    if (pass !== confirm) { 
        showToast('Passwords do not match!'); 
        return false; 
    }

    const users = JSON.parse(localStorage.getItem('amazonUsers') || '[]');

    // Check if user already exists
    if (users.some(u => u.email === email)) {
        showToast('An account with this email already exists.');
        return false;
    }

    // Save new user
    users.push({ name, email, password: pass });
    localStorage.setItem('amazonUsers', JSON.stringify(users));

    showToast('Account created successfully! You can now sign in.');
    toggleAuthMode();
    return false;
}

/* ============================================================
   CONTACT
   ============================================================ */
function handleContactSubmit(e) {
    e.preventDefault();
    const name    = document.getElementById('contactName').value;
    const email   = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    if (name && email && message) {
        showToast('Message sent successfully! (Demo)');
        e.target.reset();
    }
    return false;
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function toggleMobileMenu() {
    document.querySelector('.nav-links')?.classList.toggle('active');
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    switch (getPage()) {
        case 'index.html':
        case '':
            renderProducts();
            document.getElementById('searchInput')?.addEventListener('keypress', e => {
                if (e.key === 'Enter') searchProducts();
            });
            break;
        case 'cart.html':
            renderCart();
            break;
        case 'checkout.html':
            renderCheckout();
            break;
        case 'product.html':
            renderProductDetails();
            break;
        case 'team.html':
            renderTeam();
            break;
    }
});